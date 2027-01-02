# Problem: Calculate Digit Sum of a String
# Source: https://leetcode.com/problems/calculate-digit-sum-of-a-string/
# Difficulty: Easy
# Topic: String, Simulation

def digit_sum(s: str, k: int) -> str:
    while len(s) > k:
        new_s = ""
        for i in range(0, len(s), k):
            group = s[i:i + k]
            total = 0
            for c in group:
                total += int(c)
            new_s += str(total)
        s = new_s
    return s
