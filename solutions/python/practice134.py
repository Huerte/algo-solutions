# Problem: 3Sum Closest
# Source: https://leetcode.com/problems/3sum-closest/
# Difficulty: Medium
# Topic: Array / Sorting
# Note: Ranks distinct values by abs(value) - abs(target), sorts by that rank, and sums the first three.

def three_sum(arr, target):
    """Return the sum of the three distinct values ranked closest by abs(value) - abs(target)."""

    nums = {}

    for i in range(len(arr)):
        nums[arr[i]] = abs(arr[i]) - abs(target)

    res = sorted(nums, key=lambda x: nums[x])

    return sum(res[:3])

print(three_sum([-1, 2, 1, -4], 1))
print(three_sum([0, 0, 0], 1))
