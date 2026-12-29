// Problem: Length of Last Word
// Source: https://leetcode.com/problems/length-of-last-word/
// Difficulty: Easy
// Topic: Strings
// Note: Trims surrounding whitespace and splits on spaces to measure the last word. O(n) time, O(n) space.

/**
 * Returns the length of the final word in the string.
 * @param {string} s
 * @returns {number}
 */
function lengthOfLastWord(s) {
  const trimmed = s.trim();
  if (!trimmed) {
    return 0;
  }

  const words = trimmed.split(/\s+/);
  return words[words.length - 1].length;
}

module.exports = { lengthOfLastWord };
