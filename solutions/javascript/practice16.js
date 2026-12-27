// Problem: Jump Game
// Source: https://leetcode.com/problems/jump-game/
// Difficulty: Medium
// Topic: Arrays, Greedy
// Note: Track the farthest reachable index; return false if an index exceeds it. O(n) time, O(1) space.

/**
 * Returns true if the last index is reachable from index 0.
 * @param {number[]} nums
 * @returns {boolean}
 */
function canJump(nums) {
  let maxReach = 0;

  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) {
      return false;
    }
    maxReach = Math.max(maxReach, i + nums[i]);
    if (maxReach >= nums.length - 1) {
      return true;
    }
  }

  return false;
}

module.exports = { canJump };
