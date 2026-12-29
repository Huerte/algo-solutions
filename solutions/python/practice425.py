# Problem: Minimum Window Substring
# Source: https://leetcode.com/problems/minimum-window-substring/
# Difficulty: Hard
# Topic: Sliding Window, Hash Map
# Status: ✅ Done

def min_window(s, t):
    """Return the shortest substring of s containing all characters of t with multiplicity, or an empty string. Time: O(|s| + |t|), Space: O(|s| + |t|)."""
    if not s or not t:
        return ""

    need = {}
    for c in t:
        need[c] = need.get(c, 0) + 1

    window = {}
    formed = 0
    required = len(need)

    left = 0
    ans = (float("inf"), 0, 0)

    for right in range(len(s)):
        c = s[right]
        window[c] = window.get(c, 0) + 1

        if c in need and window[c] == need[c]:
            formed += 1

        while formed == required:
            if right - left + 1 < ans[0]:
                ans = (right - left + 1, left, right)
            lc = s[left]
            window[lc] -= 1
            if lc in need and window[lc] < need[lc]:
                formed -= 1
            left += 1

    return "" if ans[0] == float("inf") else s[ans[1]:ans[2] + 1]
