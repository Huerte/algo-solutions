# Problem: How Many Numbers Are Smaller Than the Current Number
# Source: https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/
# Difficulty: Easy
# Note: Counts how many elements in the array are strictly smaller than each element.

class Solution(object):
    def smallerNumbersThanCurrent(self, nums):
        """Count how many elements in nums are strictly smaller than each element.

        Complexity:
            Time: O(n^2) using nested loops over nums.
            Space: O(1) auxiliary space (excluding the output list).
        """
        res = [0] * len(nums)
        
        for i in range(len(nums)):
            for j in range(len(nums)):
                if i != j and nums[i] > nums[j]:
                    res[i] += 1
        return res

s = Solution()
print(s.smallerNumbersThanCurrent([8, 1, 2, 2, 3])) # [4, 0, 1, 1, 3]
