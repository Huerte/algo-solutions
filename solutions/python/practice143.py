# Problem: Subsets
# Source: https://leetcode.com/problems/subsets/
# Difficulty: Medium
# Note: Generates all possible subsets of an array using an iterative approach.

class Solution(object):
    def subsets(self, nums):
        """Return all possible subsets (the power set) of nums."""
        res = [[]]

        for i in range(len(nums)):
            temp = []
            for subset in res:
                temp.append(subset + [nums[i]])
            res.extend(temp)

        return res

s = Solution()
print(s.subsets([1, 2, 3]))
