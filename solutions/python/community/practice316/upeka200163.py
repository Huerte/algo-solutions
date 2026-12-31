# Problem: Wildcard Matching
# Source: https://leetcode.com/problems/wildcard-matching/
# Difficulty: Hard
# Topic: String, Two Pointers, Greedy
# Note: Greedy two-pointer approach with backtracking on the last '*' seen. Achieves O(1) auxiliary space instead of an O(m * n) DP table.
# Time Complexity: O(m * n) worst case, O(m + n) average case
# Space Complexity: O(1)


class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        """Return True if string s matches wildcard pattern p using O(1) extra space."""
        i = j = 0
        star_idx = -1
        match_idx = 0

        while i < len(s):
            if j < len(p) and (p[j] == "?" or p[j] == s[i]):
                i += 1
                j += 1
            elif j < len(p) and p[j] == "*":
                star_idx = j
                match_idx = i
                j += 1
            elif star_idx != -1:
                j = star_idx + 1
                match_idx += 1
                i = match_idx
            else:
                return False

        while j < len(p) and p[j] == "*":
            j += 1

        return j == len(p)


if __name__ == "__main__":
    sol = Solution()
    assert sol.isMatch("aa", "a") is False
    assert sol.isMatch("aa", "*") is True
    assert sol.isMatch("cb", "?a") is False
    assert sol.isMatch("adceb", "*a*b") is True
    assert sol.isMatch("acdcb", "a*c?b") is False
    print("All test cases passed!")
