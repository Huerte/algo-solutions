# Note: <say what is better about this version>

class Solution(object):
    def findIntersectionValues(self, nums1, nums2):
        set1 = set(nums1)
        set2 = set(nums2)

        count1 = 0
        for num in nums1:
            if num in set2:
                count1 += 1

        count2 = 0
        for num in nums2:
            if num in set1:
                count2 += 1

        return [count1, count2]

s = Solution()
print(s.findIntersectionValues([4,3,2,3,1], [2,2,5,2,3,6])) # [3,4]
print(s.findIntersectionValues([3,4,2,3], [1,5])) # [0,0]
print(s.findIntersectionValues([2,3,2], [1,2])) # [2,1]
