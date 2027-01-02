// Problem: Contains Duplicate
// Source: https://leetcode.com/problems/contains-duplicate/
// Difficulty: Easy
// Note: Compare the array length with the size of a Set
// Time: O(n), Space: O(n)

export function hasDuplicate(nums: number[]): boolean {
  const unique = new Set(nums);
  return nums.length !== unique.size;
}
