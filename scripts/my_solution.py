#!/usr/bin/env python3
"""Create and check your own solution before you open a pull request.

  python scripts/my_solution.py start solutions/python/practice124.py
  python scripts/my_solution.py test
"""

from __future__ import annotations

import argparse
import os
import re
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.check_duplicates import find_duplicate_groups  # noqa: E402
from scripts.check_solution_headers import COMMENT_BY_LANGUAGE, should_ignore_path, validate_file  # noqa: E402
from scripts.check_tests import RUNNERS, validate_solution  # noqa: E402
from scripts.solution_files import (  # noqa: E402
    COMMUNITY_DIR,
    PLACEHOLDER_AUTHOR,
    parse_community_path,
    relative_posix,
)

MAIN_SOLUTION = re.compile(r"^solutions/([^/]+)/(practice\d+)\.([A-Za-z0-9]+)$")
USERNAME = re.compile(r"^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$")


def git(*args: str) -> str:
    result = subprocess.run(["git", *args], cwd=REPO_ROOT, capture_output=True, text=True, encoding="utf-8")
    return result.stdout if result.returncode == 0 else ""


def starter_text(language: str, main_path: str, test_path: str) -> str:
    prefix = " *" if language == "ocaml" else COMMENT_BY_LANGUAGE.get(language, "//")
    lines = [
        f"{prefix} Note: <explain how your solution works>",
        prefix,
        f"{prefix} Write your own solution below.",
        f"{prefix} Keep the same function or class names as {main_path}",
        f"{prefix} It is checked by {test_path}",
    ]
    if language == "ocaml":
        lines = ["(*", *lines, " *)"]
    if language == "php":
        lines.insert(0, "<?php")
    return "\n".join(lines) + "\n\n"


def start(target: str, username: str) -> int:
    main_path = target.replace("\\", "/").removeprefix("./")
    match = MAIN_SOLUTION.match(main_path)
    if not match or not (REPO_ROOT / main_path).is_file():
        print(f"There is no main solution at '{target}'. Use a path like solutions/python/practice124.py")
        return 1
    if not USERNAME.match(username) or username.lower() == PLACEHOLDER_AUTHOR:
        print("Add your GitHub username: --user <your-github-username>")
        return 1

    language, stem, ext = match.groups()
    rel_path = f"solutions/{language}/{COMMUNITY_DIR}/{stem}/{username}.{ext}"
    path = REPO_ROOT / rel_path
    test_path = f"tests/{language}/test_{stem}.{ext}"
    if path.exists():
        print(f"You already have a file here: {rel_path}")
    else:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(starter_text(language, main_path, test_path), encoding="utf-8", newline="\n")
        print(f"Created {rel_path}")
    print("\nWrite your code there, then run:\n  python scripts/my_solution.py test")
    return 0


def my_files() -> list[Path]:
    """Solution files that differ from the main branch, committed or not."""
    names: set[str] = set(git("ls-files", "-z", "--others", "--exclude-standard", "--", "solutions/").split("\0"))
    names.update(git("diff", "--name-only", "-z", "--diff-filter=ACMR", "HEAD", "--", "solutions/").split("\0"))
    for main in ("upstream/main", "origin/main"):
        base = git("merge-base", main, "HEAD").strip()
        if base:
            names.update(git("diff", "--name-only", "-z", "--diff-filter=ACMR", base, "HEAD", "--", "solutions/").split("\0"))
            break
    paths = (REPO_ROOT / name for name in sorted(names) if name)
    return [path for path in paths if not should_ignore_path(path)]


def test() -> int:
    files = my_files()
    if not files:
        print("No new or changed solution found. Create one first:\n"
              "  python scripts/my_solution.py start solutions/<language>/practice<n>.<ext>")
        return 1

    duplicates = find_duplicate_groups()
    failed = False
    for path in files:
        rel_path = relative_posix(path, REPO_ROOT)
        errors = validate_file(path)
        if parse_community_path(rel_path) is None:
            errors += [f"solves the same problem as {' and '.join(p for p in group if p != rel_path)}"
                       for group in duplicates if rel_path in group]
        errors += validate_solution(path)
        failed = failed or bool(errors)
        has_runner = rel_path.split("/")[1] in RUNNERS
        print(f"{'FAIL' if errors else 'PASS' if has_runner else 'NOT RUN'}  {rel_path}")
        for error in errors:
            print(f"  - {error}")

    print("\nFix the problems above and run this again." if failed else "\nReady. Commit your file and open a pull request.")
    return 1 if failed else 0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    commands = parser.add_subparsers(dest="command", required=True)
    start_parser = commands.add_parser("start", help="create your file for a problem")
    start_parser.add_argument("solution", help="the main solution, e.g. solutions/python/practice124.py")
    # Codespaces sets GITHUB_USER to the person who opened it.
    start_parser.add_argument("--user", default=os.environ.get("GITHUB_USER", ""), help="your GitHub username")
    commands.add_parser("test", help="run the pull request checks on your files")
    args = parser.parse_args()
    return start(args.solution, args.user) if args.command == "start" else test()


if __name__ == "__main__":
    raise SystemExit(main())
