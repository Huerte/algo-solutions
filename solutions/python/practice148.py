# Problem: Kids With the Greatest Number of Candies
# Source: https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/
# Difficulty: Easy
# Note: Checks whether each kid can have the greatest number of candies after receiving all extra candies.

class Solution(object):
    def kidsWithCandies(self, candies, extraCandies):
        """Return a list of booleans, one per kid, indicating whether that kid has the greatest number of candies after receiving all extra candies."""
        return [(num + extraCandies) >= max(candies) for num in candies]
