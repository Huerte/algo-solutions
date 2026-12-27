// Problem: Squares of a Sorted Array
// Source: https://leetcode.com/problems/squares-of-a-sorted-array/
// Difficulty: Easy
// Topic: Arrays, Two Pointers
// Note: Two-pointer scan from both ends filling squares from largest to smallest. O(n) time, O(n) space.

/**
 * Returns the squares of a non-decreasing array in non-decreasing order.
 * @param {number[]} nums
 * @returns {number[]}
 */
function sortedSquares(nums) {
  const res = new Array(nums.length);
  let left = 0;
  let right = nums.length - 1;
  let write = nums.length - 1;

  while (left <= right) {
    const leftSq = nums[left] * nums[left];
    const rightSq = nums[right] * nums[right];
    if (leftSq > rightSq) {
      res[write] = leftSq;
      left++;
    } else {
      res[write] = rightSq;
      right--;
    }
    write--;
  }

  return res;
}

module.exports = { sortedSquares };
