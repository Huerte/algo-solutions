// Problem: Contains Duplicate
// Source: https://leetcode.com/problems/contains-duplicate/
// Difficulty: Easy
// Topic: Arrays, Hash Set
// Note: Checks whether an array contains any duplicate elements using a Set. O(n) time, O(n) space.

/**
 * Returns true if any value appears at least twice in nums, false otherwise.
 * @param {number[]} nums
 * @returns {boolean}
 */
function hasDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}

module.exports = { hasDuplicate };
