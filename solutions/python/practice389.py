# Problem: Next bigger number with the same digits
# Source: https://www.codewars.com/kata/next-bigger-number-with-the-same-digits
# Difficulty: 4 kyu
# Topic: Permutation, Next Permutation, Two Pointers
# Note: Scan from the right for the first digit smaller than its neighbour (the pivot), returning -1 if there is none; swap the pivot with the rightmost larger digit, then sort the suffix ascending for the smallest larger arrangement.

def next_bigger(n):
    """Return the next larger integer formed from the same digits of n, or -1 if none exists. Time: O(d log d), Space: O(d)."""
    digits = list(str(n))

    i = len(digits) - 2
    while i >= 0 and digits[i] >= digits[i+1]:
        i -= 1

    if i == -1:
        return -1

    j = len(digits) - 1
    while j >= 0 and digits[j] <= digits[i]:
        j -= 1

    digits[i], digits[j] = digits[j], digits[i]

    digits[i+1:] = sorted(digits[i+1:])

    return int(''.join(digits))

print(next_bigger(2017))    # 2071
print(next_bigger(144))     # 414
print(next_bigger(12))      # 21
