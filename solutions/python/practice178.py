# Problem: First Matching Character From Both Ends
# Source: https://leetcode.com/problems/first-matching-character-from-both-ends/
# Difficulty: Easy
# Note: Finds the smallest index where a character matches its mirrored character from the opposite end of the string.
class Solution(object):
    def firstMatchingIndex(self, s):
        """Return the smallest index where s[i] matches its mirrored character from the end, or -1.

        Time: O(n), Space: O(1), where n is the length of s.
        """
        n = len(s)
        for i in range(n):
            if s[i] == s[n - i - 1]:
                return i
        return -1
