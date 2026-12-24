# Note: Replaces the O(n^3) brute-force nested swap loops (copy + join on every pair)
# with a single O(n) pass. Checks equal length, duplicate characters when a == b,
# or exactly two mismatched positions that match when swapped.
# Time Complexity: O(n) (down from O(n^3))
# Space Complexity: O(min(n, charset)) for the duplicate check, O(1) when a != b.

a = input('Enter string A: ')
b = input('Enter string B: ')

def can_become_buddy(s1: str, s2: str) -> bool:
    if len(s1) != len(s2):
        return False

    if s1 == s2:
        # If any character repeats, swapping those two keeps the string identical.
        return len(set(s1)) < len(s1)

    diffs = [i for i in range(len(s1)) if s1[i] != s2[i]]
    return (
        len(diffs) == 2
        and s1[diffs[0]] == s2[diffs[1]]
        and s1[diffs[1]] == s2[diffs[0]]
    )

print('true' if can_become_buddy(a, b) else 'false')
