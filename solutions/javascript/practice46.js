// Problem: Sum of Multiples
// Source: https://leetcode.com/problems/sum-multiples/
// Difficulty: Easy
// Topic: Math
// Note: Sums all integers in [1, n] divisible by 3, 5, or 7. O(n) time, O(1) space.

/**
 * Returns the sum of all integers from 1 to n (inclusive) divisible by 3, 5, or 7.
 * @param {number} n
 * @returns {number}
 */
function sumOfMultiples(n) {
  let total = 0;

  for (let num = 1; num <= n; num++) {
    if (num % 3 === 0 || num % 5 === 0 || num % 7 === 0) {
      total += num;
    }
  }

  return total;
}

module.exports = { sumOfMultiples };
