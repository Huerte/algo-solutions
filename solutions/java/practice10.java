// Problem: Find Pivot Index
// Source: https://leetcode.com/problems/find-pivot-index/
// Difficulty: Easy
// Topic: Array, Prefix Sum

class Solution {
    public int pivotIndex(int[] nums) {
        long rightSum = 0;
        for (int num : nums) {
            rightSum += num;
        }

        long leftSum = 0;
        for (int i = 0; i < nums.length; i++) {
            rightSum -= nums[i];
            if (leftSum == rightSum) {
                return i;
            }
            leftSum += nums[i];
        }

        return -1;
    }
}
