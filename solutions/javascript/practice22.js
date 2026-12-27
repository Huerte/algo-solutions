// Problem: Next Greater Element I
// Source: https://leetcode.com/problems/next-greater-element-i/
// Difficulty: Easy
// Topic: Arrays, Monotonic Stack, Hash Table
// Note: Monotonic stack precomputes next greater values for nums2. O(n + m) time, O(m) space.

/**
 * Finds the next greater element in nums2 for each value in nums1, or -1 if none exists.
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @returns {number[]}
 */
function nextGreaterElement(nums1, nums2) {
  const nextGreater = new Map();
  const stack = [];

  for (const num of nums2) {
    while (stack.length > 0 && num > stack[stack.length - 1]) {
      nextGreater.set(stack.pop(), num);
    }
    stack.push(num);
  }

  return nums1.map((num) => (nextGreater.has(num) ? nextGreater.get(num) : -1));
}

module.exports = { nextGreaterElement };
