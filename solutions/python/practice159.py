# Problem: Shuffle String
# Source: https://leetcode.com/problems/shuffle-string/
# Difficulty: Easy
# Note: Restores a string by placing each character at its corresponding index.

class Solution(object):
    def restoreString(self, s, indices):
        """Return the string restored by placing each character at its target index.

        Time: O(n), Space: O(n), where n is the length of s.
        """
        arr = [""] * len(s)
        for i, num in enumerate(indices):
            arr[num] = s[i]
        return "".join(arr)

s = Solution()
print(s.restoreString("codeleet", [4,5,6,7,0,2,1,3])) # "leetcode"
