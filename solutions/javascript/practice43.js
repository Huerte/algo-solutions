// Problem: Shuffle String
// Source: https://leetcode.com/problems/shuffle-string/
// Difficulty: Easy
// Topic: Arrays, Strings
// Note: Restores a string by placing each character at its target index. O(n) time, O(n) space.

/**
 * Returns the shuffled string where character s[i] moves to position indices[i].
 * @param {string} s
 * @param {number[]} indices
 * @returns {string}
 */
function restoreString(s, indices) {
  const result = new Array(s.length);

  for (let i = 0; i < indices.length; i++) {
    result[indices[i]] = s[i];
  }

  return result.join("");
}

module.exports = { restoreString };
