// Problem: Permutation Difference between Two Strings
// Source: https://leetcode.com/problems/permutation-difference-between-two-strings/
// Difficulty: Easy
// Topic: Hash Table, Strings
// Note: Maps each character in t to its index and sums absolute index differences for s. O(n) time, O(n) space.

/**
 * Returns the sum of absolute index differences of matching characters between s and t.
 * @param {string} s
 * @param {string} t
 * @returns {number}
 */
function findPermutationDifference(s, t) {
  const indexInT = new Map();

  for (let i = 0; i < t.length; i++) {
    indexInT.set(t[i], i);
  }

  let total = 0;
  for (let i = 0; i < s.length; i++) {
    total += Math.abs(i - indexInT.get(s[i]));
  }

  return total;
}

module.exports = { findPermutationDifference };
