# Problem: CamelCase
# Source: https://www.hackerrank.com/challenges/camelcase/problem
# Difficulty: Easy
# Topic: Strings, Counting
# Note: Each uppercase letter starts a new word, so the answer is the count of uppercase letters plus one for the first word, with an empty string returning 0.

def camelcase(s):
    """Return the number of words in a camelCase string, or 0 if empty. Time: O(n), Space: O(1)."""
    return sum(1 for c in s if c.isupper()) + 1 if s else 0

print(camelcase("oneTwoThreeFourFiveSixSevenEightNineTen"))  # 10
print(camelcase("saveChangesInTheEditor"))                 # 5
print(camelcase(""))                                        # 0
