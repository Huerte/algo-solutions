# Problem: Merge Intervals
# Source: https://leetcode.com/problems/merge-intervals/
# Difficulty: Medium
# Topic: Arrays, Sorting, Intervals
# Note: Handles empty input safely, avoids mutating caller lists, avoids shadowing the function name, and merges overlapping intervals in place within the result list after sorting by start time.
# Time Complexity: O(n log n)
# Space Complexity: O(n)


def merge_intervals(intervals):
    """Merge all overlapping intervals and return a new sorted list."""
    if not intervals:
        return []

    sorted_intervals = sorted(intervals, key=lambda x: x[0])
    merged = [list(sorted_intervals[0])]

    for start, end in sorted_intervals[1:]:
        if start <= merged[-1][1]:
            if end > merged[-1][1]:
                merged[-1][1] = end
        else:
            merged.append([start, end])

    return merged


if __name__ == "__main__":
    print(merge_intervals([[1, 3], [2, 6], [8, 10], [15, 18]]))  # [[1, 6], [8, 10], [15, 18]]
    print(merge_intervals([[1, 4], [4, 5]]))                     # [[1, 5]]
    print(merge_intervals([]))                                   # []
