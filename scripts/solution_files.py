#!/usr/bin/env python3
"""Shared rules for where solutions live and when two of them solve the same problem."""

from __future__ import annotations

import re
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import urlparse

SOLUTION_FILENAME = re.compile(r"^practice\d+\.[A-Za-z0-9]+$")

COMMUNITY_DIR = "community"
# The old name of the folder, kept only to give a clear error.
RETIRED_DIR = "improvements"
# solutions/<language>/community/practice<n>/<github-username>.<ext>
COMMUNITY_PATH = re.compile(
    r"^solutions/(?P<language>[^/]+)/community/(?P<stem>practice\d+)/"
    r"(?P<author>[A-Za-z0-9](?:[A-Za-z0-9-]{0,38}))\.(?P<ext>[A-Za-z0-9]+)$"
)
# Name used by the website's prefilled "new file" link; must be replaced by the contributor.
PLACEHOLDER_AUTHOR = "your-github-username"

GENERIC_PATHS = {"", "/", "/problems", "/kata", "/challenges", "/mission"}


@dataclass(frozen=True)
class CommunitySolution:
    """A contributor's own solution to a problem that is already here, stored in their own file."""

    language: str
    stem: str
    author: str
    ext: str

    @property
    def solution_path(self) -> str:
        return f"solutions/{self.language}/{self.stem}.{self.ext}"

    @property
    def test_path(self) -> str:
        return f"tests/{self.language}/test_{self.stem}.{self.ext}"


def is_in_community_dir(rel_path: str) -> bool:
    parts = rel_path.split("/")
    return len(parts) > 3 and parts[0] == "solutions" and parts[2] == COMMUNITY_DIR


def parse_community_path(rel_path: str) -> CommunitySolution | None:
    match = COMMUNITY_PATH.match(rel_path)
    return CommunitySolution(**match.groupdict()) if match else None


def is_valid_http_url(value: str) -> bool:
    if not value or any(ch.isspace() for ch in value):
        return False
    try:
        parsed = urlparse(value)
    except ValueError:
        return False
    if parsed.scheme not in ("http", "https") or not parsed.netloc or "." not in parsed.netloc:
        return False
    clean_path = parsed.path.rstrip("/").lower()
    return not (clean_path in GENERIC_PATHS and not parsed.query and not parsed.fragment)


def title_slug(problem: str) -> str:
    return re.sub(r"[^a-z0-9]+", " ", problem.lower()).strip()


def compute_problem_key(problem: str, source_url: str) -> str:
    """Identify a problem by its page on the origin site, or by title when there is no page."""
    if source_url:
        parsed = urlparse(source_url)
        host = parsed.netloc.lower()
        if host.startswith("www."):
            host = host[4:]
        path = parsed.path.rstrip("/").lower()
        # The same problem can be linked through any of its tabs.
        path = re.sub(r"/(?:description|submissions|editorial|solutions)$", "", path)
        if host == "hackerrank.com":
            path = re.sub(r"/problem$", "", path)
        elif host == "geeksforgeeks.org":
            path = re.sub(r"/\d+$", "", path)
        elif host == "codewars.com":
            path = re.sub(r"^(/kata/[^/]+)/.*$", r"\1", path)
        if host and path not in GENERIC_PATHS:
            return f"src:{host}{path}"
    return f"title:{title_slug(problem)}"


def relative_posix(path: Path, root: Path) -> str:
    return path.relative_to(root).as_posix()
