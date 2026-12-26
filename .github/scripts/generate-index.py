#!/usr/bin/env python3
"""Generate the searchable GitHub Pages index and code bundle from solution headers."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

REPO_ROOT = Path(__file__).resolve().parents[2]
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from scripts.difficulty import normalize_difficulty  # noqa: E402
from scripts.solution_files import (  # noqa: E402
    COMMUNITY_DIR,
    compute_problem_key,
    is_valid_http_url,
    parse_community_path,
    relative_posix,
)

IGNORED_DIRS = {"__pycache__", "node_modules", "target", "build", "dist", ".git"}
IGNORED_SUFFIXES = {
    ".pyc", ".pyo", ".pyd", ".class", ".o", ".obj", ".out", ".exe",
    ".dll", ".so", ".dylib", ".jar", ".beam", ".hi", ".mod", ".sum",
    ".lock", ".md", ".txt", ".json", ".png", ".jpg", ".jpeg", ".gif",
}
PRACTICE_FILE_RE = re.compile(r"^practice\d+\.[A-Za-z0-9]+$", re.IGNORECASE)

TOPIC_ALIASES = {
    "array": "Arrays",
    "arrays": "Arrays",
    "string": "Strings",
    "strings": "Strings",
    "hash map": "Hash Table",
    "hashmap": "Hash Table",
    "hash table": "Hash Table",
    "hash map / set": "Hash Table",
    "simulation": "Simulation",
    "linked list": "Linked Lists",
    "linked lists": "Linked Lists",
    "tree": "Trees",
    "trees": "Trees",
    "graph": "Graphs",
    "graphs": "Graphs",
    "dp": "Dynamic Programming",
    "dynamic programming": "Dynamic Programming",
    "greedy": "Greedy",
    "sorting": "Sorting",
    "sort": "Sorting",
    "search": "Searching",
    "searching": "Searching",
    "binary search": "Binary Search",
    "stack": "Stack & Queue",
    "queue": "Stack & Queue",
    "stack & queue": "Stack & Queue",
    "two pointers": "Two Pointers",
    "sliding window": "Sliding Window",
    "backtracking": "Backtracking",
    "recursion": "Recursion",
    "bit manipulation": "Bit Manipulation",
    "math": "Math",
    "matrix": "Matrix",
    "bfs": "BFS",
    "breadth-first search (bfs)": "BFS",
    "graph traversal": "Graphs",
    "hash set": "Hash Table",
    "monotonic stack": "Stack & Queue",
    "dfs": "DFS",
    "heap": "Heap",
    "intervals": "Intervals",
    "number theory": "Number Theory",
    "topological sort": "Topological Sort",
    "sequences": "Sequences",
    "formatting": "Formatting",
    "general": "General",
}

TOPIC_RULES = [
    ("Dynamic Programming", r"\b(dynamic programming|unique paths|minimum path|coin change|fibonacci|climbing stairs|longest increasing subsequence|longest common subsequence|wildcard matching|maximum subarray|kadane|house robber)\b"),
    ("Graphs", r"\b(graph|islands|word ladder|shortest path|escape path|flood fill|connected component|course schedule|rotting oranges)\b"),
    ("Trees", r"\b(tree|bst|binary search tree|n-ary)\b"),
    ("Linked Lists", r"\b(linked list|rotate list|add two numbers|merge two sorted lists|remove duplicates from sorted list)\b"),
    ("Stack & Queue", r"\b(parentheses|braces|brackets|backspace|next greater element|queue|stack|parking system|daily temperatures)\b"),
    ("Backtracking", r"\b(n-queens|permutation|permutations|subsets|combinations|combination sum|generate parentheses)\b"),
    ("Sliding Window", r"\b(longest substring|minimum window|subarray|sliding window|consecutive)\b"),
    ("Two Pointers", r"\b(3sum|4sum|two sum|pair with given|palindrome|merge intervals|insert interval|backspaces in string)\b"),
    ("Matrix", r"\b(matrix|spiral|row with|max 1s|diagonal|rotate 90|flood fill|grid)\b"),
    ("Sorting", r"\b(sort|sorting|rank|median|kth largest|relative ranks|height checker|frequency sorting)\b"),
    ("Searching", r"\b(search|missing number|missing element|find the difference|peak element|pivot index|nearest value)\b"),
    ("Hash Table", r"\b(two sum|frequency|counter|anagram|duplicate|intersection|common characters|common elements|good pairs|word order|most frequent|first letter to appear)\b"),
    ("Strings", r"\b(string|strings|word|words|sentence|character|vowel|consonant|camelcase|morse|regex|encryption|decode|encode|prefix|suffix|text|ip validation|phone number|credit card|roman|title case|asterisks|digits)\b"),
    ("Arrays", r"\b(array|arrays|subarray|elements|indices|index|triplets|pairs|partition|running sum|rotate array|jump game|candies|missing|pascal|majority element|smallest range)\b"),
    ("Math", r"\b(number|numbers|digit|digits|prime|factorial|gcd|lcm|multiple|multiples|sum|power|square root|binary to decimal|roman numeral|fibonacci|bits|xor|bitwise|area|duration|time delta|leap year|multiply|multiplication|fraction|fractions|tournament|dividing)\b"),
    ("Greedy", r"\b(jump game|minimum operations|largest number|maximum number|assign|distribute|water bottles|hurdle|buy and sell|best time)\b"),
    ("Bit Manipulation", r"\b(bit|binary|xor|complement|set bits|ones|flips)\b"),
    ("Simulation", r"\b(simulator|simulate|design parking|calendar|tic-tac-toe|bouncing balls|counting valleys|fizzbuzz|game|solar system)\b"),
]

PLATFORM_MAP = {
    "leetcode.com": "LeetCode",
    "codewars.com": "Codewars",
    "hackerrank.com": "HackerRank",
    "geeksforgeeks.org": "GeeksforGeeks",
    "py.checkio.org": "CheckiO",
    "checkio.org": "CheckiO",
    "projecteuler.net": "Project Euler",
}

HEADER_FIELD_RE = re.compile(
    r"^\s*(?:#|//|--|/\*+|\*|<!--|;|%|\{-)\s*(Problem|Source|Topics?|Note|Time|Space|Difficulty)\s*:\s*(.*?)\s*(?:\*/|-->|-\})?\s*$",
    re.IGNORECASE,
)
COMMENT_CONT_RE = re.compile(
    r"^\s*(?:#|//|--|\*|;|%)\s+(.*?)\s*(?:\*/)?\s*$"
)
# Auto-filled notes such as "Solves the Two Sum problem" say nothing about the approach.
FILLER_NOTE_RE = re.compile(r"^Solves the .+ problem\.?$", re.IGNORECASE)


def clean_text(value: str) -> str:
    return re.sub(r"[\u2014\u2013]", "-", value).strip()


def normalize_topic(raw: str) -> str:
    cleaned = clean_text(raw)
    if not cleaned:
        return ""
    return TOPIC_ALIASES.get(cleaned.lower(), cleaned)


def split_topics(value: str) -> list[str]:
    """Split a Topic header on commas and slashes, keeping known names such as "Hash Map / Set"."""
    items: list[str] = []
    for item in re.split(r"[,;|]", value):
        known = clean_text(item).lower() in TOPIC_ALIASES
        items.extend([item] if known else item.split("/"))
    return items


def extract_header_info(content: str) -> tuple[str | None, str | None, list[str], str, str | None]:
    problem = None
    source = None
    raw_difficulty = None
    topics: list[str] = []
    note_parts: list[str] = []
    complexity_parts: list[str] = []
    in_note = False

    for line in content.splitlines()[:30]:
        match = HEADER_FIELD_RE.match(line)
        if match:
            in_note = False
            key, value = match.group(1).lower(), clean_text(match.group(2))
            if key == "problem" and not problem and value:
                problem = value
            elif key == "source" and not source and value:
                source = value
            elif key == "difficulty" and not raw_difficulty and value:
                raw_difficulty = value
            elif key.startswith("topic") and value:
                for item in split_topics(value):
                    normalized = normalize_topic(item)
                    if normalized and normalized not in topics:
                        topics.append(normalized)
            elif key == "note" and value:
                note_parts.append(value)
                in_note = True
            elif key in ("time", "space") and value:
                complexity_parts.append(f"{key.capitalize()}: {value}")
            continue

        if in_note:
            cont = COMMENT_CONT_RE.match(line)
            if cont and cont.group(1).strip():
                text = clean_text(cont.group(1))
                if not re.match(r"^(?:Problem|Source|Topics?|Note|Time|Space|Status|Difficulty)\s*:", text, re.IGNORECASE):
                    note_parts.append(text)
                    continue
            in_note = False

    note = " ".join(note_parts).strip()
    if FILLER_NOTE_RE.match(note):
        note = ""
    if complexity_parts:
        comp_str = ", ".join(complexity_parts)
        note = f"{note} ({comp_str})" if note else comp_str

    return problem, source, topics, note, raw_difficulty


def infer_topics(problem: str) -> list[str]:
    normalized = problem.lower()
    matches = [topic for topic, pattern in TOPIC_RULES if re.search(pattern, normalized)]
    return matches or ["General"]


def infer_platform(source: str) -> str:
    if not source:
        return "Unspecified"
    lowered = source.lower()
    if not is_valid_http_url(source):
        for domain, label in PLATFORM_MAP.items():
            if label.lower() in lowered or domain.split(".")[0] in lowered:
                return label
        return "Unspecified"
    host = urlparse(source).netloc.lower()
    if host.startswith("www."):
        host = host[4:]
    return PLATFORM_MAP.get(host, host or "Other")


def iter_solution_files(language_dir: Path) -> list[Path]:
    candidates = [
        p for p in sorted(language_dir.iterdir())
        if p.is_file()
        and not p.name.startswith(".")
        and p.suffix.lower() not in IGNORED_SUFFIXES
        and not any(part in IGNORED_DIRS for part in p.parts)
    ]
    practice_files = [p for p in candidates if PRACTICE_FILE_RE.match(p.name)]
    return practice_files if practice_files else candidates


def find_test_file(tests_dir: Path, language: str, filepath: Path) -> Path | None:
    lang_tests = tests_dir / language
    if not lang_tests.is_dir():
        return None
    exact = lang_tests / f"test_{filepath.stem}{filepath.suffix}"
    if exact.is_file():
        return exact
    for candidate in sorted(lang_tests.glob(f"test_{filepath.stem}.*")):
        if candidate.is_file() and candidate.suffix.lower() not in IGNORED_SUFFIXES:
            return candidate
    return None


def collect_community(language_dir: Path, filepath: Path, repo_root: Path) -> list[dict]:
    """List contributor solutions stored in community/practice<n>/ for one problem.

    Their code stays out of code.json, which every visitor of a problem page downloads. The page
    fetches it from GitHub when someone opens it.
    """
    folder = language_dir / COMMUNITY_DIR / filepath.stem
    if not folder.is_dir():
        return []

    community: list[dict] = []
    for path in sorted(folder.iterdir(), key=lambda p: p.name.lower()):
        rel_path = relative_posix(path, repo_root)
        parsed = parse_community_path(rel_path)
        if not path.is_file() or parsed is None or path.suffix != filepath.suffix:
            continue
        content = path.read_text(encoding="utf-8-sig", errors="replace").rstrip("\r\n")
        note = extract_header_info(content)[3]
        community.append({
            "author": parsed.author,
            "filename": path.name,
            "note": note,
            "lines": len(content.splitlines()),
            "path": rel_path,
        })
    return community


def generate_index() -> None:
    repo_root = Path(__file__).resolve().parents[2]
    solutions_dir = repo_root / "solutions"
    tests_dir = repo_root / "tests"
    output_path = repo_root / "docs" / "data.json"
    code_output_path = repo_root / "docs" / "code.json"
    solutions: list[dict] = []
    code_map: dict[str, str] = {}

    if not solutions_dir.is_dir():
        print(f"Warning: Solutions directory not found at {solutions_dir}")
        return

    language_dirs = [
        d for d in sorted(solutions_dir.iterdir())
        if d.is_dir() and not d.name.startswith(".") and d.name not in IGNORED_DIRS
    ]

    for language_dir in language_dirs:
        language = language_dir.name.lower()
        for filepath in iter_solution_files(language_dir):
            try:
                content = filepath.read_text(encoding="utf-8-sig", errors="replace")
            except OSError:
                continue

            problem, raw_source, topics, note, raw_difficulty = extract_header_info(content)
            problem = problem or filepath.stem
            raw_source = raw_source or ""
            source_url = raw_source if is_valid_http_url(raw_source) else ""
            difficulty, difficulty_label = normalize_difficulty(raw_difficulty)
            rel_path = filepath.relative_to(repo_root).as_posix()

            test_file = find_test_file(tests_dir, language_dir.name, filepath)
            has_test = test_file is not None
            test_path = test_file.relative_to(repo_root).as_posix() if test_file else ""

            normalized_content = content.rstrip("\r\n")
            line_count = len(normalized_content.splitlines()) if normalized_content else 0

            solutions.append({
                "name": filepath.stem,
                "language": language,
                "filename": filepath.name,
                "problem": problem,
                "problemKey": compute_problem_key(problem, source_url),
                "source": source_url,
                "platform": infer_platform(raw_source),
                "difficulty": difficulty,
                "difficultyLabel": difficulty_label,
                "topics": topics or infer_topics(problem),
                "note": note,
                "lines": line_count,
                "hasTest": has_test,
                "testPath": test_path,
                "path": rel_path,
                "community": collect_community(language_dir, filepath, repo_root),
            })
            code_map[rel_path] = normalized_content

    output_path.parent.mkdir(parents=True, exist_ok=True)
    temp_path = output_path.with_suffix(".tmp")
    temp_path.write_text(json.dumps(solutions, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    temp_path.replace(output_path)

    code_temp_path = code_output_path.with_suffix(".tmp")
    code_temp_path.write_text(json.dumps(code_map, ensure_ascii=False) + "\n", encoding="utf-8")
    code_temp_path.replace(code_output_path)

    counts: dict[str, int] = {}
    for item in solutions:
        counts[item["language"]] = counts.get(item["language"], 0) + 1
    print(f"Generated {len(solutions)} solutions across {len(counts)} languages in {output_path} and {code_output_path}")
    for language, count in sorted(counts.items(), key=lambda kv: (-kv[1], kv[0])):
        print(f"  {language}: {count}")


if __name__ == "__main__":
    generate_index()
