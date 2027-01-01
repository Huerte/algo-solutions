// Problem: Sqrt(x)
// Source: https://leetcode.com/problems/sqrtx/
// Difficulty: Easy
// Topic: Math, Binary Search
// Note: Computes the integer square root of a non-negative integer using Newton's method.

/**
 * Returns the square root of non-negative integer x rounded down to the nearest integer.
 * @param {number} x
 * @returns {number}
 */
function mySqrt(x) {
  if (x === 0 || x === 1) {
    return x;
  }

  let guess = x / 2;
  let prev = 0;
  let difference = 1;

  while (difference > 0.1) {
    guess = (guess + x / guess) / 2;
    difference = Math.abs(prev - guess);
    prev = guess;
  }

  const candidate = Math.floor(guess);
  if ((candidate + 1) * (candidate + 1) <= x) {
    return candidate + 1;
  }
  return candidate;
}

module.exports = { mySqrt };
