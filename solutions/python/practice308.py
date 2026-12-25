# Problem: Not In Place
# Source: Unknown (custom/unlinked problem — finds the first letter in a string that breaks alphabetical order)
# Difficulty: Easy
# Topic: Strings, Linear Search
# Note: Iterates through the string and prints the first uppercase letter whose alphabet index is smaller than the previous letter's index.
# Time Complexity: O(n) (since alp.index() searches a fixed 26-letter list, O(26) = O(1))
# Space Complexity: O(1) (fixed 26-letter alphabet list)
w = "ABCDFEGH"
alp = [chr(i).upper() for i in range(97, 123)]


import sys
prev = None

for i in w:
    if prev and alp.index(i) < prev:
        print(i)
        sys.exit()
    prev = alp.index(i)
