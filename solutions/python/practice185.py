# Problem: Sum of Multiples
# Source: https://leetcode.com/problems/sum-multiples/
# Difficulty: Easy
# Note: Calculates the sum of all numbers from 1 to n that are divisible by 3, 5, or 7.
class Solution(object):
    def sumOfMultiples(self, n):
        """Return the sum of integers from 1 to n that are divisible by 3, 5, or 7.

        Time: O(n), Space: O(1).
        """
        return sum(num for num in range(1, n + 1) if num % 3 == 0 or num % 5 == 0 or num % 7 == 0)
    
s = Solution()
print(s.sumOfMultiples(7)) # 21
print(s.sumOfMultiples(10)) # 40
