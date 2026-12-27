// Problem: Find the Missing Number
// Source: https://leetcode.com/problems/missing-number/
// Difficulty: Easy
// Topic: Arrays, Sorting
// Note: Sorts the array and finds the first gap between consecutive numbers. O(n log n) time, O(n) space.

/**
 * Returns the missing number in a sequence of consecutive integers starting at 0.
 * @param {number[]} nums
 * @returns {number}
 */
function missingNumber(nums) {
  const sorted = nums.slice().sort((a, b) => a - b);

  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i] !== i) {
      return i;
    }
  }

  return sorted.length;
}

module.exports = { missingNumber };
