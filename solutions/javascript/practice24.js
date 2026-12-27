// Problem: Remove Duplicates from Sorted Array
// Source: https://leetcode.com/problems/remove-duplicates-from-sorted-array/
// Difficulty: Easy
// Topic: Arrays, Hash Set
// Note: Uses a Set to count distinct values in the array. O(n) time, O(n) space.

/**
 * Returns the count of distinct values in a sorted array.
 * @param {number[]} nums
 * @returns {number}
 */
function removeDuplicates(nums) {
  return new Set(nums).size;
}

module.exports = { removeDuplicates };
