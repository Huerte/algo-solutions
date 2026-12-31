// Problem: Sum of Values at Indices With K Set Bits
// Source: https://leetcode.com/problems/sum-of-values-at-indices-with-k-set-bits/
// Difficulty: Easy
// Topic: Arrays, Bit Manipulation
// Note: Sums elements whose index has exactly k set bits in binary. O(n log n) time, O(1) space.

/**
 * Counts the number of set bits in a non-negative integer.
 * @param {number} value
 * @returns {number}
 */
function countSetBits(value) {
  let count = 0;
  let current = value;

  while (current > 0) {
    count += current & 1;
    current >>= 1;
  }

  return count;
}

/**
 * Returns the sum of nums[i] for every index i whose binary representation has k set bits.
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function sumIndicesWithKSetBits(nums, k) {
  let total = 0;

  for (let i = 0; i < nums.length; i++) {
    if (countSetBits(i) === k) {
      total += nums[i];
    }
  }

  return total;
}

module.exports = { sumIndicesWithKSetBits };
