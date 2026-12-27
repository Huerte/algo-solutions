# Problem: Find the Difference
# Source: https://leetcode.com/problems/find-the-difference/
# Difficulty: Easy
# Topic: Strings, Hash Table, Math
# Note: Calculates the difference between the ASCII value sums of strings t and s to find the extra added character.
# Time Complexity: O(n)
# Space Complexity: O(n)

class Solution(object):
    def findTheDifference(self, s, t):
        return chr(sum([ord(c) for c in t]) - sum([ord(c) for c in s]))

s = Solution()
print(s.findTheDifference("abcd", "abcde")) # e
print(s.findTheDifference("", "y"))          # y
print(s.findTheDifference("a", "aa"))       # a
