# Note: Sort the array and scan neighboring pairs, keeping every pair tied for the smallest gap.

class Solution(object):
    def minimumAbsDifference(self, arr):
        arr.sort()
        min_gap = float('inf')
        result = []

        for i in range(1, len(arr)):
            gap = arr[i] - arr[i - 1]
            if gap < min_gap:
                min_gap = gap
                result = [[arr[i - 1], arr[i]]]
            elif gap == min_gap:
                result.append([arr[i - 1], arr[i]])

        return result
