# Problem: Mirror Distance of an Integer
# Source: https://leetcode.com/problems/mirror-distance-of-an-integer/
# Difficulty: Easy
# Note: Calculates the absolute difference between an integer and its reversed form.

class Solution(object):
    def mirrorDistance(self, n):
        """Return the absolute difference between n and the integer formed by reversing its digits.

        Time: O(d), Space: O(d), where d is the number of digits in n.
        """
        return abs(n - int(str(n)[::-1]))
