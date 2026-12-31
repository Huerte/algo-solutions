// Problem: Kids With the Greatest Number of Candies
// Source: https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/
// Difficulty: Easy
// Topic: Arrays
// Note: Finds the current maximum and checks each kid after adding extraCandies. O(n) time, O(n) space.

/**
 * Returns a boolean array indicating whether each kid can reach the greatest number of candies.
 * @param {number[]} candies
 * @param {number} extraCandies
 * @returns {boolean[]}
 */
function kidsWithCandies(candies, extraCandies) {
  const maxCandies = Math.max(...candies);
  return candies.map((count) => count + extraCandies >= maxCandies);
}

module.exports = { kidsWithCandies };
