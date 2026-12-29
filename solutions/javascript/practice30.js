// Problem: Tribonacci Sequence
// Source: https://www.codewars.com/kata/556deca17c460c907e00000a
// Difficulty: 6 kyu
// Topic: Sequences, Math
// Note: Starts with the given 3-element signature and appends the sum of the previous three terms. O(n) time, O(n) space.

/**
 * Returns the first n terms of the tribonacci sequence starting from signature.
 * @param {number[]} signature
 * @param {number} n
 * @returns {number[]}
 */
function tribonacci(signature, n) {
  if (n <= 0) {
    return [];
  }
  if (n <= 3) {
    return signature.slice(0, n);
  }

  const res = signature.slice();
  for (let i = 3; i < n; i++) {
    res.push(res[i - 1] + res[i - 2] + res[i - 3]);
  }

  return res;
}

module.exports = { tribonacci };
