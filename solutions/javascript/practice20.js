// Problem: Majority Element
// Source: https://www.geeksforgeeks.org/problems/majority-element-1587115620/1
// Difficulty: Medium
// Topic: Arrays, Hash Table
// Note: Counts element frequencies with a Map and returns the value appearing > n / 2 times, else -1. O(n) time, O(n) space.

/**
 * Returns the element occurring strictly more than nums.length / 2 times, or -1 if none exists.
 * @param {number[]} nums
 * @returns {number}
 */
function majorityElement(nums) {
  const half = Math.floor(nums.length / 2) + 1;
  const counts = new Map();

  for (const num of nums) {
    const next = (counts.get(num) || 0) + 1;
    if (next >= half) {
      return num;
    }
    counts.set(num, next);
  }

  return -1;
}

module.exports = { majorityElement };
