// Problem: Remove Trailing Zeros From a String
// Source: https://leetcode.com/problems/remove-trailing-zeros-from-a-string/
// Difficulty: Easy
// Topic: Strings
// Note: Removes consecutive trailing '0' characters while keeping earlier zeros intact. O(n) time, O(n) space.

/**
 * Returns the numeric string num without trailing zeros.
 * @param {string} num
 * @returns {string}
 */
function removeTrailingZeros(num) {
  return num.replace(/0+$/, "");
}

module.exports = { removeTrailingZeros };
