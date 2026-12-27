// Problem: Subarray Sum Equals K
// Source: https://leetcode.com/problems/subarray-sum-equals-k/
// Difficulty: Medium
// Topic: Arrays, Hash Table, Prefix Sum
// Note: Count earlier prefix sums equal to curSum - k using a Map. O(n) time, O(n) space.

/**
 * Returns the count of contiguous subarrays whose sum equals k.
 * @param {number[]} nums
 * @param {number} k
 * @returns {number}
 */
function subarraySum(nums, k) {
  let count = 0;
  let curSum = 0;
  const prefixSums = new Map([[0, 1]]);

  for (const num of nums) {
    curSum += num;
    const diff = curSum - k;
    count += prefixSums.get(diff) || 0;
    prefixSums.set(curSum, (prefixSums.get(curSum) || 0) + 1);
  }

  return count;
}

module.exports = { subarraySum };
