# Problem: Truncate Sentence
# Source: https://leetcode.com/problems/truncate-sentence/
# Difficulty: Easy
# Note: Returns a sentence containing only the first k words using string splitting and joining.
class Solution(object):
    def truncateSentence(self, s, k):
        """Return the first k words of s, separated by single spaces."""
        return " ".join(s.split()[:k])
