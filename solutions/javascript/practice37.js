// Problem: Decode Ways
// Source: https://leetcode.com/problems/decode-ways/
// Difficulty: Medium
// Topic: Dynamic Programming, String
// Note: Translates solutions/python/practice428.py using bottom-up dynamic programming. O(n) time, O(n) space.

/**
 * Returns the number of ways to decode a digit string into letters (1 to 26).
 * @param {string} s
 * @returns {number}
 */
function decode(s) {
  const n = s.length;
  if (n === 0) {
    return 0;
  }

  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  dp[1] = s[0] === "0" ? 0 : 1;

  for (let i = 2; i <= n; i++) {
    const oneDigit = Number(s.slice(i - 1, i));
    if (oneDigit >= 1) {
      dp[i] += dp[i - 1];
    }

    const twoDigits = Number(s.slice(i - 2, i));
    if (twoDigits >= 10 && twoDigits <= 26) {
      dp[i] += dp[i - 2];
    }
  }

  return dp[n];
}

module.exports = { decode };
