# Problem: Maximum Number of Words Found in Sentences
# Source: https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/
# Difficulty: Easy
# Note: Finds the maximum number of words present in any sentence using string splitting.
class Solution(object):
    def mostWordsFound(self, sentences):
        """Return the maximum number of words found in any single sentence.

        Time: O(S), Space: O(L), where S is total characters and L is the longest sentence length.
        """
        cur_max = float('-inf')
        for words in sentences:
            cur_max = max(cur_max, len(words.split()))
        return cur_max

s = Solution()
print(s.mostWordsFound(["alice and bob love leetcode", "i think so too", "this is great thanks very much"])) # 6
print(s.mostWordsFound(["please wait", "continue to fight", "continue to win"])) # 3
