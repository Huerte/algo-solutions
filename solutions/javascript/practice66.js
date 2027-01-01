// Problem: Persistent Bugger.
// Source: https://www.codewars.com/kata/55bf01e5a717a0d57e0000ec
// Difficulty: 6 kyu
// Topic: Math
// Note: Counts how many times the digits must be multiplied to reduce a number to one digit.

/**
 * Returns the multiplicative persistence of a non-negative integer n.
 * @param {number} n
 * @returns {number}
 */
function multiplicativePersistence(n) {
  if (n < 10) {
    return 0;
  }

  let steps = 0;
  let current = n;

  while (current >= 10) {
    let product = 1;
    let temp = current;
    while (temp > 0) {
      product *= temp % 10;
      temp = Math.floor(temp / 10);
    }
    current = product;
    steps += 1;
  }

  return steps;
}

module.exports = { multiplicativePersistence };
