// Problem: Stock Span Problem
// Source: https://www.geeksforgeeks.org/problems/stock-span-problem-1587115621/1
// Difficulty: Medium
// Topic: Stack, Arrays
// Note: Uses a monotonic stack of indices to compute each day's stock span. O(n) time, O(n) space.

/**
 * Returns the stock span for each day: consecutive prior days (including today) with price <= today's price.
 * @param {number[]} price
 * @returns {number[]}
 */
function calculateSpan(price) {
  const n = price.length;
  const span = new Array(n).fill(1);
  const stack = [];

  for (let i = 0; i < n; i++) {
    while (stack.length > 0 && price[stack[stack.length - 1]] <= price[i]) {
      stack.pop();
    }

    span[i] = stack.length === 0 ? i + 1 : i - stack[stack.length - 1];
    stack.push(i);
  }

  return span;
}

module.exports = { calculateSpan };
