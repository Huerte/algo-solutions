// Problem: Sorting the Sentence
// Source: https://leetcode.com/problems/sorting-the-sentence/
// Difficulty: Easy
// Topic: Strings, Sorting
// Note: Sorts words by their trailing 1-based position digit and strips the digits. O(n log n) time, O(n) space.

/**
 * Reconstructs the original sentence from a shuffled sentence with trailing position digits.
 * @param {string} s
 * @returns {string}
 */
function sortSentence(s) {
  return s
    .split(" ")
    .sort((a, b) => Number(a[a.length - 1]) - Number(b[b.length - 1]))
    .map((word) => word.slice(0, -1))
    .join(" ");
}

module.exports = { sortSentence };
