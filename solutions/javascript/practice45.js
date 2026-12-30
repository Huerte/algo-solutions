// Problem: Truncate Sentence
// Source: https://leetcode.com/problems/truncate-sentence/
// Difficulty: Easy
// Topic: Strings, Arrays
// Note: Splits the sentence into words and joins only the first k words. O(n) time, O(n) space.

/**
 * Returns the first k words of sentence s separated by single spaces.
 * @param {string} s
 * @param {number} k
 * @returns {string}
 */
function truncateSentence(s, k) {
  return s.trim().split(/\s+/).slice(0, k).join(" ");
}

module.exports = { truncateSentence };
