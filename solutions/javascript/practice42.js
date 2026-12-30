// Problem: Running Sum of 1d Array
// Source: https://leetcode.com/problems/running-sum-of-1d-array/
// Difficulty: Easy
// Topic: Arrays, Prefix Sum
// Note: Accumulates a running total across the array to build prefix sums. O(n) time, O(n) space.

/**
 * Returns an array containing the running prefix sums of nums.
 * @param {number[]} nums
 * @returns {number[]}
 */
function runningSum(nums) {
  const result = [];
  let total = 0;

  for (const num of nums) {
    total += num;
    result.push(total);
  }

  return result;
}

module.exports = { runningSum };
