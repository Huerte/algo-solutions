# Problem: Trapping Rain Water
# Source: https://leetcode.com/problems/trapping-rain-water/
# Difficulty: Hard
# Topic: Arrays, Two Pointers
# Status: ✅ Done


def trap(height):
    """Return the total volume of rainwater trapped between elevation bars using two pointers. Time: O(n), Space: O(1)."""
    left, right = 0, len(height) - 1
    left_max = right_max = 0
    water = 0
    while left < right:
        if height[left] < height[right]:
            left_max = max(left_max, height[left])
            water += left_max - height[left]
            left += 1
        else:
            right_max = max(right_max, height[right])
            water += right_max - height[right]
            right -= 1
    return water
