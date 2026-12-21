# Problem: Reverse Bits
# Source: https://leetcode.com/problems/reverse-bits/
# Difficulty: Easy
# Topic: Bit Manipulation
# Note: Reverses the zero-padded 32-bit binary string.

class Solution(object):
    def reverseBits(self, n):
        """ Reverse bits of a given 32 bits unsigned integer."""
        return int(f"{n:032b}"[::-1], 2)

s = Solution()
print(s.reverseBits(43261596))   # 964176192
print(s.reverseBits(2147483644)) # 1073741822
