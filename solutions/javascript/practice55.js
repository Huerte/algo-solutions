// Problem: Difference Between Element Sum and Digit Sum of an Array
// Source: https://leetcode.com/problems/difference-between-element-sum-and-digit-sum-of-an-array/
// Difficulty: Easy
// Topic: Arrays, Math
// Note: Computes both the sum of elements and the sum of their decimal digits, then returns the absolute difference. O(n * d) time, O(1) space.

/**
 * Returns the absolute difference between the element sum and digit sum of nums.
 * @param {number[]} nums
 * @returns {number}
 */
function differenceOfSum(nums) {
  let elementSum = 0;
  let digitSum = 0;

  for (const num of nums) {
    elementSum += num;
    let remaining = Math.abs(num);
    while (remaining > 0) {
      digitSum += remaining % 10;
      remaining = Math.floor(remaining / 10);
    }
  }

  return Math.abs(elementSum - digitSum);
}

module.exports = { differenceOfSum };
