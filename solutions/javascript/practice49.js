// Problem: Find Numbers with Even Number of Digits
// Source: https://leetcode.com/problems/find-numbers-with-even-number-of-digits/
// Difficulty: Easy
// Topic: Arrays, Math
// Note: Counts integers whose decimal representation has an even number of digits. O(n * d) time, O(1) space.

/**
 * Returns how many integers in nums contain an even number of digits.
 * @param {number[]} nums
 * @returns {number}
 */
function findNumbers(nums) {
  let count = 0;

  for (const num of nums) {
    const digits = String(Math.abs(num)).length;
    if (digits % 2 === 0) {
      count++;
    }
  }

  return count;
}

module.exports = { findNumbers };
