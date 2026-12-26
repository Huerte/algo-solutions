#!/usr/bin/env python3
"""Fail a pull request that adds a second main solution for a problem in the same language."""

from __future__ import annotations

import argparse
import importlib.util
import sys
from collections import defaultdict
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.check_solution_headers import changed_solution_files  # noqa: E402
from scripts.solution_files import (  # noqa: E402
    SOLUTION_FILENAME,
    compute_problem_key,
    is_valid_http_url,
    relative_posix,
    title_slug,
)


def load_header_parser():
    """The index generator has a hyphen in its name, so it cannot be imported normally."""
    path = REPO_ROOT / ".github" / "scripts" / "generate-index.py"
    spec = importlib.util.spec_from_file_location("generate_index", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.extract_header_info


def find_duplicate_groups() -> list[list[str]]:
    """Group main solutions that share a language and either a problem page or a title."""
    extract_header_info = load_header_parser()
    owners: dict[tuple[str, str], list[str]] = defaultdict(list)

    for path in sorted((REPO_ROOT / "solutions").glob("*/practice*.*")):
        if not path.is_file() or not SOLUTION_FILENAME.fullmatch(path.name):
            continue
        content = path.read_text(encoding="utf-8-sig", errors="replace")
        problem, source, *_ = extract_header_info(content)
        problem = problem or path.stem
        source = source if source and is_valid_http_url(source) else ""
        language = path.parent.name.lower()
        keys = {compute_problem_key(problem, source), f"title:{title_slug(problem)}"}
        for key in keys:
            owners[(language, key)].append(relative_posix(path, REPO_ROOT))

    unique = {tuple(paths) for paths in owners.values() if len(paths) > 1}
    return [list(paths) for paths in sorted(unique)]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", default="", help="Base commit SHA")
    parser.add_argument("--head", default="", help="Head commit SHA")
    parser.add_argument("--all", action="store_true", help="Report every duplicate, not only changed files")
    args = parser.parse_args()

    groups = find_duplicate_groups()
    if not args.all:
        # Only blame a pull request for duplicates it is part of.
        changed = {relative_posix(p, REPO_ROOT) for p in changed_solution_files(args.base, args.head)}
        groups = [group for group in groups if changed & set(group)]

    if not groups:
        print("No duplicate solutions found.")
        return 0

    print("Each problem has 1 main solution per language, but these files solve the same problem:\n")
    for group in groups:
        print("  " + "  and  ".join(group))
    print(
        "\nTo share your own solution to it, add it as a community solution instead:\n"
        "  solutions/<language>/community/practice<n>/<your-github-username>.<ext>\n"
        "where practice<n> is the existing solution. No new test file is needed.\n"
        "See CONTRIBUTING.md, 'Add your own solution to an existing problem'."
    )
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
