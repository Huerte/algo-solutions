# Problem: Number Complement
# Source: https://leetcode.com/problems/number-complement/
# Difficulty: Easy
# Topic: Bit Manipulation
# Note: Takes the binary digits of num, flips each bit, and parses the result back as base 2.

class Solution(object):
    def findComplement(self, num):
        """Return the bitwise complement of positive integer num without leading zeros.

        Time: O(b), Space: O(b), where b is the bit length of num.
        """
        bina = list(bin(num)[2:])
        for i, c in enumerate(bina):
            bina[i] = '1' if c == '0' else '0'
        return int(''.join(bina), 2)

s = Solution()
print(s.findComplement(5))  # 2
print(s.findComplement(1))  # 0
print(s.findComplement(12)) # 3
