// Problem: Mirror Distance of an Integer
// Source: https://leetcode.com/problems/mirror-distance-of-an-integer/
// Difficulty: Easy
// Topic: Math
// Note: Reverses the digits of n and returns the absolute difference from n. O(d) time, O(d) space.

/**
 * Returns the absolute difference between n and its reversed integer.
 * @param {number} n
 * @returns {number}
 */
function mirrorDistance(n) {
  const reversed = Number(String(n).split("").reverse().join(""));
  return Math.abs(n - reversed);
}

module.exports = { mirrorDistance };
