// Problem: Remove Duplicates from Sorted Array
// Source: https://leetcode.com/problems/remove-duplicates-from-sorted-array/
// Difficulty: Easy
// Topic: Arrays, Two Pointers
// Note: Overwrites the front of the array with each new value, in place. O(n) time, O(1) space.

/**
 * Removes duplicates from a sorted array in place.
 * The first k elements of nums hold the distinct values in their original order.
 * @param {number[]} nums
 * @returns {number} k, the count of distinct values
 */
function removeDuplicates(nums) {
  let k = 0;

  for (let i = 0; i < nums.length; i++) {
    if (k === 0 || nums[i] !== nums[k - 1]) {
      nums[k] = nums[i];
      k++;
    }
  }

  return k;
}

module.exports = { removeDuplicates };
