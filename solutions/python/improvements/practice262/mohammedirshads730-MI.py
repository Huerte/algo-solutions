# Note: Replaces the O(n * m) repeated list-membership scans with two O(1)-average
# hash sets, counting each matching element in nums1 and nums2 while preserving duplicates.
# Time Complexity: O(n + m) average (down from O(n * m))
# Space Complexity: O(n + m) for set1 and set2 (up from O(1) auxiliary space)
class Solution(object):
    def findIntersectionValues(self, nums1, nums2):
        set1 = set(nums1)
        set2 = set(nums2)

        count1 = 0
        count2 = 0

        for num in nums1:
            if num in set2:
                count1 += 1

        for num in nums2:
            if num in set1:
                count2 += 1

        return [count1, count2]

    