# Problem: Letter Combinations of a Phone Number
# Source: https://leetcode.com/problems/letter-combinations-of-a-phone-number/
# Difficulty: Medium
# Topic: Backtracking, String

def letter_combinations(digits):
    """Return all letter combinations represented by a string of phone digits using backtracking. Time: O(4^n * n), Space: O(n)."""
    if not digits:
        return []

    phone_map = {
        "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
        "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"
    }

    res = []

    def backtrack(idx, current):
        if idx == len(digits):
            res.append(current)
            return
        for letter in phone_map[digits[idx]]:
            backtrack(idx + 1, current + letter)

    backtrack(0, "")
    return res
