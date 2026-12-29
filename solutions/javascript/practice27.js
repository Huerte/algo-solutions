// Problem: Even Fibonacci Numbers Sum
// Source: https://projecteuler.net/problem=2
// Difficulty: 1%
// Topic: Math, Iteration
// Note: Iterates through Fibonacci numbers up to limit, adding each even term to the running total. O(log limit) time, O(1) space.

/**
 * Returns the sum of even Fibonacci numbers not greater than limit.
 * @param {number} limit
 * @returns {number}
 */
function fibonacciEvenSum(limit) {
  let total = 0;
  let a = 0;
  let b = 1;

  while (b <= limit) {
    const next = a + b;
    a = b;
    b = next;
    if (b % 2 === 0) {
      total += b;
    }
  }

  return total;
}

module.exports = { fibonacciEvenSum };
