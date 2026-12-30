// Problem: Valid Palindrome
// Source: https://leetcode.com/problems/valid-palindrome/
// Difficulty: Easy
// Topic: Strings, Two Pointers
// Note: Filters non-alphanumeric characters, lowercases, and checks if the string reads the same forwards and backwards. O(n) time, O(n) space.

/**
 * Returns true if s is a palindrome after keeping only alphanumeric characters and lowercasing.
 * @param {string} s
 * @returns {boolean}
 */
function isPalindrome(s) {
  const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  let left = 0;
  let right = cleaned.length - 1;

  while (left < right) {
    if (cleaned[left] !== cleaned[right]) {
      return false;
    }
    left++;
    right--;
  }

  return true;
}

module.exports = { isPalindrome };
