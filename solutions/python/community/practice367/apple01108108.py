# Note: Sort the values, find the smallest gap between neighbors, and keep every pair with that gap.


class Solution(object):
    def minimumAbsDifference(self, arr):
        ordered = sorted(arr)
        pairs = list(zip(ordered, ordered[1:]))
        smallest_gap = min(right - left for left, right in pairs)

        return [
            [left, right]
            for left, right in pairs
            if right - left == smallest_gap
        ]
