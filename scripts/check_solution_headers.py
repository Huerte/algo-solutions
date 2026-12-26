#!/usr/bin/env python3
"""Validate the required metadata header in changed solution files."""

from __future__ import annotations

import argparse
import re
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.difficulty import normalize_difficulty  # noqa: E402
from scripts.solution_files import (  # noqa: E402
    PLACEHOLDER_AUTHOR,
    RETIRED_DIR,
    SOLUTION_FILENAME,
    is_in_community_dir,
    parse_community_path,
    relative_posix,
)

# Problem, Source, and Difficulty are always required.
# Fourth field: Note OR Topic (at least one, non-empty).
REQUIRED_FIELDS = ("Problem", "Source", "Difficulty")
THIRD_FIELD_ALTERNATIVES = ("Note", "Topic")

# Matches any supported comment prefix followed by field: value
# s? handles plural "Topics:"
HEADER_PATTERN = r"^\s*(?:#|//|--|/\*+|\*|<!--|;|%|\{{-)\s*{field}s?\s*:\s*(.*?)\s*(?:\*/|-->|-\}})?\s*$"
IGNORED_SUFFIXES = {".pyc", ".pyo", ".pyd", ".class", ".o", ".out", ".exe"}


def is_valid_commit(sha: str) -> bool:
    """Return True if sha resolves to an existing git commit."""
    if not sha or sha == "0" * 40 or not sha.strip():
        return False
    try:
        subprocess.run(
            ["git", "cat-file", "-e", f"{sha}^{{commit}}"],
            cwd=REPO_ROOT,
            check=True,
            capture_output=True,
        )
        return True
    except subprocess.CalledProcessError:
        return False


def run_diff_cmd(args: list[str]) -> list[Path] | None:
    """Execute git diff safely and return matching solution paths, or None on error."""
    try:
        result = subprocess.run(
            ["git", *args],
            cwd=REPO_ROOT,
            check=True,
            capture_output=True,
        )
        paths = (
            item.decode("utf-8", errors="surrogateescape")
            for item in result.stdout.split(b"\0")
            if item
        )
        return [REPO_ROOT / path for path in paths if path.startswith("solutions/")]
    except subprocess.CalledProcessError:
        return None


def changed_solution_files(base: str, head: str) -> list[Path]:
    """Return added, copied, modified, and renamed solution paths in a diff with fallbacks."""
    seen: set[Path] = set()

    def _dedupe(paths: list[Path]) -> list[Path]:
        unique: list[Path] = []
        for p in paths:
            if p not in seen:
                seen.add(p)
                unique.append(p)
        return unique

    # 1. When both base and head are valid commits, trust their diff (no fallback to HEAD~1).
    if is_valid_commit(base) and is_valid_commit(head):
        paths = run_diff_cmd(["diff", "--name-only", "-z", "--diff-filter=ACMR", f"{base}...{head}", "--", "solutions/"])
        if paths is not None:
            return _dedupe(paths)

        paths = run_diff_cmd(["diff", "--name-only", "-z", "--diff-filter=ACMR", f"{base}..{head}", "--", "solutions/"])
        if paths is not None:
            return _dedupe(paths)

    # 2. Fallback: HEAD~1..HEAD
    paths = run_diff_cmd(["diff", "--name-only", "-z", "--diff-filter=ACMR", "HEAD~1", "HEAD", "--", "solutions/"])
    if paths is not None:
        return _dedupe(paths)

    # 3. Final fallback: show files in HEAD commit (for initial commit / shallow clone)
    paths = run_diff_cmd(["show", "-z", "--name-only", "--diff-filter=ACMR", "--format=", "HEAD", "--", "solutions/"])
    if paths is not None:
        return _dedupe(paths)

    return []


def should_ignore_path(path: Path) -> bool:
    """Return True for non-solution metadata/build files (dotfiles, __pycache__, binaries)."""
    if not path.is_file():
        return True
    if path.name.startswith(".") or "__pycache__" in path.parts:
        return True
    if path.suffix.lower() in IGNORED_SUFFIXES:
        return True
    return False


def read_top_lines(path: Path) -> list[str]:
    with path.open("r", encoding="utf-8-sig", errors="replace") as fh:
        return [fh.readline().rstrip("\r\n") for _ in range(30)]


# Keep in step with the language sets in docs/js/highlighter.js.
LINE_COMMENTS = {
    "#": "python ruby elixir r perl bash sh powershell nim julia crystal coffeescript gdscript",
    "--": "haskell lua sql elm ada",
    "%": "erlang prolog matlab",
    ";": "clojure lisp scheme racket assembly",
}
COMMENT_BY_LANGUAGE = {name: prefix for prefix, names in LINE_COMMENTS.items() for name in names.split()}


def code_only(path: Path) -> str:
    """The file without comment lines and whitespace, to spot copies."""
    language = relative_posix(path, REPO_ROOT).split("/")[1].lower()
    known = COMMENT_BY_LANGUAGE.get(language)
    prefixes = (known,) if known else ("//", "/*", "* ", "*/", "(*", "*)", "<?php")
    lines = path.read_text(encoding="utf-8-sig", errors="replace").splitlines()
    return "".join("".join(line.split()) for line in lines if not line.strip().startswith(prefixes))


def find_copy_of(path: Path, solution_path: Path) -> Path | None:
    """Return the main or community solution this file only repeats, if any."""
    code = code_only(path)
    for other in [solution_path, *sorted(path.parent.glob(f"*{path.suffix}"))]:
        if other != path and other.is_file() and code_only(other) == code:
            return other
    return None


def validate_community(path: Path, rel_path: str) -> list[str]:
    """A community solution inherits Problem, Source, and Difficulty, so it only needs a Note."""
    parsed = parse_community_path(rel_path)
    if parsed is None:
        return [
            "your solution must be saved as "
            "solutions/<language>/community/practice<n>/<your-github-username>.<ext>"
        ]

    errors: list[str] = []
    if parsed.author.lower() == PLACEHOLDER_AUTHOR:
        errors.append("rename the file to your own GitHub username")
    if not (REPO_ROOT / parsed.solution_path).is_file():
        errors.append(f"there is no '{parsed.solution_path}' to add to; check the number and extension")
    elif not code_only(path):
        errors.append("the file has no code yet; write your solution under the comments")
    elif copied := find_copy_of(path, REPO_ROOT / parsed.solution_path):
        errors.append(f"this is the same code as '{relative_posix(copied, REPO_ROOT)}'; write your own solution")

    pattern = re.compile(HEADER_PATTERN.format(field="Note"), re.IGNORECASE)
    notes = [m.group(1).strip() for line in read_top_lines(path) if (m := pattern.match(line))]
    if not any(note and not note.startswith("<") for note in notes):
        errors.append("add a 'Note:' header that explains how your solution works")
    return errors


def validate_file(path: Path) -> list[str]:
    """Return validation errors for a single solution file."""
    if should_ignore_path(path):
        return []

    rel_path = relative_posix(path, REPO_ROOT)
    if is_in_community_dir(rel_path):
        return validate_community(path, rel_path)
    if rel_path.split("/")[2:3] == [RETIRED_DIR]:
        return [
            "the improvements/ folder is now community/; move your file to "
            "solutions/<language>/community/practice<n>/<your-github-username>.<ext>"
        ]

    errors: list[str] = []

    if not SOLUTION_FILENAME.fullmatch(path.name):
        errors.append(
            f"filename '{path.name}' must match practice<n>.<ext> "
            "(e.g. practice42.py)"
        )

    try:
        top_lines = read_top_lines(path)
    except (OSError, UnicodeError) as error:
        return [f"could not read file: {error}"]

    for field in REQUIRED_FIELDS:
        pattern = re.compile(HEADER_PATTERN.format(field=re.escape(field)), re.IGNORECASE)
        matched_val = None
        for line in top_lines:
            m = pattern.match(line)
            if m and m.group(1).strip():
                matched_val = m.group(1).strip()
                break
        if not matched_val:
            errors.append(
                f"missing or empty '{field}:' header "
                "(supported prefixes: #, //, --, /*, *, or <!--)"
            )
        elif field == "Difficulty":
            tier, _ = normalize_difficulty(matched_val)
            if tier == "Unspecified":
                errors.append(
                    f"unrecognized 'Difficulty:' value '{matched_val}' - "
                    "use Easy, Medium, Hard, or a valid platform rank (e.g. 7 kyu, Basic, Simple, 15%); "
                    "see docs/DIFFICULTY_RANKING.md"
                )

    # At least one of Note or Topic must be present and non-empty
    third_found = False
    for field in THIRD_FIELD_ALTERNATIVES:
        pattern = re.compile(HEADER_PATTERN.format(field=re.escape(field)), re.IGNORECASE)
        if any(
            (m := pattern.match(line)) and m.group(1).strip()
            for line in top_lines
        ):
            third_found = True
            break

    if not third_found:
        errors.append(
            "missing or empty 'Note:' or 'Topic:' header - include at least one "
            "(supported prefixes: #, //, --, /*, *, or <!--)"
        )

    return errors


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Check metadata headers in solution files changed by a pull request."
    )
    parser.add_argument("--base", default="", help="Base commit SHA")
    parser.add_argument("--head", default="", help="Head commit SHA")
    args = parser.parse_args()

    files = changed_solution_files(args.base, args.head)
    # Check all changed non-ignored files under solutions/ so misnamed solution files are caught
    candidate_files = [f for f in files if not should_ignore_path(f)]

    if not candidate_files:
        print("No solution files changed; header validation skipped.")
        return 0

    failures: dict[Path, list[str]] = {}
    for path in candidate_files:
        errs = validate_file(path)
        if errs:
            failures[path] = errs

    if failures:
        print(f"Header validation failed for {len(failures)} file(s):\n")
        for path, errs in sorted(failures.items(), key=lambda kv: str(kv[0])):
            try:
                rel = path.relative_to(REPO_ROOT)
            except ValueError:
                rel = path
            print(f"  {rel}")
            for err in errs:
                print(f"    - {err}")
        print(
            "\nRequired header format (top of file):\n"
            "  # Problem: Two Sum\n"
            "  # Source: https://leetcode.com/problems/two-sum\n"
            "  # Difficulty: Easy\n"
            "  # Topic: Hash Table, Arrays   <- OR  # Note: Used a dict for O(n) lookup"
        )
        return 1

    print(f"All headers valid -- {len(candidate_files)} changed solution file(s) checked.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
