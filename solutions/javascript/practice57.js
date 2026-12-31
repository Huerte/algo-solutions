// Problem: Furthest Point From Origin
// Source: https://leetcode.com/problems/furthest-point-from-origin/
// Difficulty: Easy
// Topic: Strings, Counting
// Note: Counts 'L', 'R', and '_' moves and pushes all flexible '_' moves toward the dominant side. O(n) time, O(1) space.

/**
 * Returns the maximum distance from the origin after replacing each '_' with 'L' or 'R'.
 * @param {string} moves
 * @returns {number}
 */
function furthestDistanceFromOrigin(moves) {
  let left = 0;
  let right = 0;
  let blanks = 0;

  for (const ch of moves) {
    if (ch === "L") {
      left++;
    } else if (ch === "R") {
      right++;
    } else if (ch === "_") {
      blanks++;
    }
  }

  return Math.abs(right - left) + blanks;
}

module.exports = { furthestDistanceFromOrigin };
