# Problem: Koko Eating Bananas
# Source: https://leetcode.com/problems/koko-eating-bananas/
# Difficulty: Medium
# Topic: Binary Search, Arrays
# Status: ✅ Done

def min_eating_speed(piles, h):
    """Return the minimum integer eating speed to finish all piles within h hours using binary search. Time: O(n log max(piles)), Space: O(1)."""
    low = 1
    high = max(piles)
    ans = high

    while low <= high:
        mid = (low + high) // 2
        total_hours = sum((p + mid - 1) // mid for p in piles)

        if total_hours <= h:
            ans = mid
            high = mid - 1
        else:
            low = mid + 1

    return ans
