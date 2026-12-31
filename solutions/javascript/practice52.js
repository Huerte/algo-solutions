// Problem: First Matching Character From Both Ends
// Source: https://leetcode.com/problems/first-matching-character-from-both-ends/
// Difficulty: Easy
// Topic: Strings, Two Pointers
// Note: Scans from the left to find the smallest index matching its mirrored character. O(n) time, O(1) space.

/**
 * Returns the smallest index i where s[i] equals s[s.length - i - 1], or -1 if none exists.
 * @param {string} s
 * @returns {number}
 */
function firstMatchingIndex(s) {
  const n = s.length;

  for (let i = 0; i < n; i++) {
    if (s[i] === s[n - i - 1]) {
      return i;
    }
  }

  return -1;
}

module.exports = { firstMatchingIndex };
