# Problem: Ice Cream Parlor
# Source: https://www.hackerrank.com/challenges/icecream-parlor/problem
# Difficulty: Easy
# Topic: Search, Hash Table

def icecream_parlor(m, arr):
    """Return the 1-based indices of two distinct flavors whose costs sum to m using a hash map. Time: O(n), Space: O(n)."""
    # stores cost -> 1-based index
    seen = {}
    for idx, cost in enumerate(arr, 1):
        target = m - cost
        if target in seen:
            return [seen[target], idx]
        seen[cost] = idx
    return []
