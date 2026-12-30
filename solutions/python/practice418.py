# Problem: Rank Records
# Source: Practice problem
# Difficulty: Easy
# Note: Sorts records by descending score, then by name.


def rank_records(records):
    """Return (rank, name, score) tuples ordered by descending score and ascending name. Time: O(n log n), Space: O(n)."""
    ranked = sorted(records, key=lambda record: (-record[1], record[0]))
    return [(position, name, score) for position, (name, score) in enumerate(ranked, start=1)]


if __name__ == "__main__":
    count = int(input())
    records = []

    for _ in range(count):
        name, score = input().split()
        records.append((name, int(score)))

    for position, name, score in rank_records(records):
        print(f"{position}. {name} - {score}")
