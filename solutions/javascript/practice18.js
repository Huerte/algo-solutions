// Problem: Unique Paths
// Source: https://leetcode.com/problems/unique-paths/
// Difficulty: Medium
// Topic: Dynamic Programming, Math
// Note: Fills an m x n DP table summing top and left neighbors. O(m * n) time, O(m * n) space.

/**
 * Returns the number of unique top-left to bottom-right paths in an m x n grid.
 * @param {number} m
 * @param {number} n
 * @returns {number}
 */
function uniquePaths(m, n) {
  const dp = Array.from({ length: m }, () => new Array(n).fill(1));

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
    }
  }

  return dp[m - 1][n - 1];
}

module.exports = { uniquePaths };
