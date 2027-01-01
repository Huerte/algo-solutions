# Problem: Next Greater Element I
# Source: https://leetcode.com/problems/next-greater-element-i/
# Difficulty: Easy
# Topic: Array / Stack
# Note: For each value in nums1, finds it in nums2 and scans right for the first larger value, else -1.

class Solution(object):
    def nextGreaterElement(self, nums1, nums2):
        """Return the next greater element in nums2 for each value in nums1, or -1 if none exists.

        Time: O(m * n), Space: O(m), where m = len(nums1) and n = len(nums2).
        """
        arr = []

        for i in range(len(nums1)):
            for j in range(len(nums2)):
                if nums1[i] == nums2[j]:
                    if j < len(nums2) - 1:
                        k = j + 1
                        while k < len(nums2) and nums2[k] < nums2[j]:
                            k += 1
                        if k < len(nums2) and nums2[k] > nums2[j]:
                            arr.append(nums2[k])
                            break
                    arr.append(-1)
                
        return arr
    
s = Solution()
print(s.nextGreaterElement([2,4], [1,2,3,4]))             # [3,-1]
print(s.nextGreaterElement([4,1,2], [1,3,4,2]))           # [-1,3,-1]
print(s.nextGreaterElement([1,3,5,2,4], [6,5,4,3,2,1,7])) # [7,7,7,7,7]
