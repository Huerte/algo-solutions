// Problem: Koko Eating Bananas
// Source: https://leetcode.com/problems/koko-eating-bananas/
// Difficulty: Medium
// Topic: Binary Search, Arrays
// Note: Binary searches the minimum integer eating speed k that finishes all piles within h hours. O(n log max(piles)) time, O(1) space.

/**
 * Returns the minimum eating speed needed to finish all piles within h hours.
 * @param {number[]} piles
 * @param {number} h
 * @returns {number}
 */
function minEatingSpeed(piles, h) {
  let low = 1;
  let high = Math.max(...piles);
  let ans = high;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    let totalHours = 0;
    for (const p of piles) {
      totalHours += Math.ceil(p / mid);
    }

    if (totalHours <= h) {
      ans = mid;
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }

  return ans;
}

module.exports = { minEatingSpeed };
