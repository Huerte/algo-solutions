// Problem: Pow(x, n)
// Source: https://leetcode.com/problems/powx-n/
// Difficulty: Medium
// Topic: Math, Recursion
// Note: Computes x raised to integer power n using iterative binary exponentiation.

/**
 * Computes x raised to the integer power n.
 * @param {number} x
 * @param {number} n
 * @returns {number}
 */
function myPow(x, n) {
  if (n === 0) {
    return 1;
  }

  let base = x;
  let exponent = n;

  if (exponent < 0) {
    base = 1 / base;
    exponent = -exponent;
  }

  let result = 1;
  let currentProduct = base;

  while (exponent > 0) {
    if (exponent % 2 === 1) {
      result *= currentProduct;
    }
    currentProduct *= currentProduct;
    exponent = Math.floor(exponent / 2);
  }

  return result;
}

module.exports = { myPow };
