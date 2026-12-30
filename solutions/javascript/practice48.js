// Problem: Array Partition
// Source: https://leetcode.com/problems/array-partition/
// Difficulty: Easy
// Topic: Arrays, Greedy, Sorting
// Note: Sorts a copy of the array and sums elements at even indices to maximize pair minimums. O(n log n) time, O(n) space.

/**
 * Returns the maximum possible sum of min(a_i, b_i) across all pairs formed from nums.
 * @param {number[]} nums
 * @returns {number}
 */
function arrayPairSum(nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  let total = 0;

  for (let i = 0; i < sorted.length; i += 2) {
    total += sorted[i];
  }

  return total;
}

module.exports = { arrayPairSum };
