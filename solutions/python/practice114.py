# Problem: Check If All A's Appears Before All B's
# Source: https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/
# Difficulty: Easy
# Topic: String
# Note: Collects the indices of all 'a' and 'b' characters and verifies that either one list is empty or the last 'a' appears before the first 'b'.
# Time Complexity: O(n) where n is the length of the string.

"""Verify that every 'a' in the input string appears before every 'b'.

Complexity:
    Time: O(n) to collect indices and compare max(a_index) with min(b_index).
    Space: O(n) for the a_index and b_index lists.
"""

s = input('Enter the string: ')

a_index = []
b_index = []

for i in range(len(s)):
    if s[i] == 'a':
        a_index.append(i)
    else:
        b_index.append(i)

res = False
if not a_index or not b_index:
    res = True
elif max(a_index) < min(b_index):
    res = True

print(res)