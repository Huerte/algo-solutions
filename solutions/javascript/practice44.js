// Problem: Number of 1 Bits
// Source: https://leetcode.com/problems/number-of-1-bits/
// Difficulty: Easy
// Topic: Bit Manipulation
// Note: Converts an unsigned 32-bit integer to binary and counts its set bits (1s). O(1) time, O(1) space.

/**
 * Returns the number of set bits (Hamming weight) in the unsigned 32-bit binary representation of n.
 * @param {number} n
 * @returns {number}
 */
function hammingWeight(n) {
  let count = 0;
  let value = n >>> 0;

  while (value !== 0) {
    value &= value - 1;
    count++;
  }

  return count;
}

module.exports = { hammingWeight };
