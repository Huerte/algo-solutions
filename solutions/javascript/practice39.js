// Problem: Common Child
// Source: https://www.hackerrank.com/challenges/common-child/problem
// Difficulty: Medium
// Topic: Dynamic Programming, String
// Note: Translates solutions/python/practice437.py using rolling-row LCS dynamic programming. O(n * m) time, O(m) space.

/**
 * Returns the length of the longest common subsequence of s1 and s2.
 * @param {string} s1
 * @param {string} s2
 * @returns {number}
 */
function commonChild(s1, s2) {
  const m = s2.length;
  let prev = new Array(m + 1).fill(0);

  for (let i = 0; i < s1.length; i++) {
    const a = s1[i];
    const curr = new Array(m + 1).fill(0);
    for (let j = 1; j <= m; j++) {
      if (a === s2[j - 1]) {
        curr[j] = prev[j - 1] + 1;
      } else {
        curr[j] = Math.max(prev[j], curr[j - 1]);
      }
    }
    prev = curr;
  }

  return prev[m];
}

module.exports = { commonChild };
