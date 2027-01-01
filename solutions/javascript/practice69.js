// Problem: Fibonacci Number
// Source: https://leetcode.com/problems/fibonacci-number/
// Difficulty: Easy
// Topic: Dynamic Programming, Math
// Note: Computes the nth Fibonacci number iteratively in O(n) time and O(1) space.

/**
 * Returns the nth Fibonacci number where F(0) = 0 and F(1) = 1.
 * @param {number} n
 * @returns {number}
 */
function fib(n) {
  if (n <= 1) {
    return n;
  }

  let a = 0;
  let b = 1;

  for (let i = 2; i <= n; i++) {
    const next = a + b;
    a = b;
    b = next;
  }

  return b;
}

module.exports = { fib };
