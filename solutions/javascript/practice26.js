// Problem: First Letter to Appear Twice
// Source: https://leetcode.com/problems/first-letter-to-appear-twice/
// Difficulty: Easy
// Topic: Strings, Hash Table
// Note: Tracks visited characters in a Set and returns the first repeat, or null if none exists. O(n) time, O(n) space.

/**
 * Returns the first character that appears twice in the string, or null.
 * @param {string} s
 * @returns {string|null}
 */
function firstLetterTwice(s) {
  if (!s) {
    return null;
  }

  const seen = new Set();
  for (const letter of s) {
    if (seen.has(letter)) {
      return letter;
    }
    seen.add(letter);
  }

  return null;
}

module.exports = { firstLetterTwice };
