# Problem: Buddy Strings Challenge
# Source: https://leetcode.com/problems/buddy-strings/
# Difficulty: Easy
# Note: Brute force: tries swapping every pair of positions in a and checks whether the swapped string equals b

"""Check whether swapping exactly two characters in string A produces string B.

Complexity:
    Time: O(n^3) because each of the O(n^2) index pairs copies and joins the array.
    Space: O(n) for the character list and temporary swap copy.
"""

a = input('Enter string A: ')
b = input('Enter string B: ')

arr = list(a)

for i in range(len(arr)):
    for j in range(len(arr)):
        temp = arr.copy()
        if i == j:
            continue

        r = temp[i]
        temp[i] = temp[j]
        temp[j] = r

        if ''.join(temp) == b:
            print('true')
            import sys
            sys.exit(
                
            )

print('false')