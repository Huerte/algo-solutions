# Problem: XOR Operation in an Array
# Source: https://leetcode.com/problems/xor-operation-in-an-array/
# Difficulty: Easy
# Note: Creates an array using start + 2 * i and returns the XOR of all its elements.

class Solution(object):
    def xorOperation(self, n, start):
        """Return the bitwise XOR of start + 2 * i for i in range(n).

        Complexity:
            Time: O(n) to generate and XOR all n elements.
            Space: O(n) to store the intermediate array.
        """
        arr = []
        i = 0
        while len(arr) < n:
            arr.append(start + 2 * i)
            i += 1
        xor = arr[0]
        for i in arr[1:]:
            xor ^= i
        return xor

s = Solution()
print(s.xorOperation(5, 0)) # 8
print(s.xorOperation(4, 3)) # 8
