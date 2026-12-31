// Problem: Trim Trailing Vowels
// Source: https://leetcode.com/problems/trim-trailing-vowels/
// Difficulty: Easy
// Topic: Strings
// Note: Walks backward from the end of the string to skip consecutive lowercase vowels. O(n) time, O(n) space.

/**
 * Returns s with all consecutive trailing lowercase vowels removed.
 * @param {string} s
 * @returns {string}
 */
function trimTrailingVowels(s) {
  const vowels = new Set(["a", "e", "i", "o", "u"]);
  let end = s.length;

  while (end > 0 && vowels.has(s[end - 1])) {
    end--;
  }

  return s.slice(0, end);
}

module.exports = { trimTrailingVowels };
