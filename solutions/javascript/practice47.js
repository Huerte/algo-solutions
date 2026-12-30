// Problem: Number of Employees Who Met the Target
// Source: https://leetcode.com/problems/number-of-employees-who-met-the-target/
// Difficulty: Easy
// Topic: Arrays
// Note: Counts employees whose working hours are at least target. O(n) time, O(1) space.

/**
 * Returns the count of employees who worked at least target hours.
 * @param {number[]} hours
 * @param {number} target
 * @returns {number}
 */
function numberOfEmployeesWhoMetTarget(hours, target) {
  let count = 0;

  for (const h of hours) {
    if (h >= target) {
      count++;
    }
  }

  return count;
}

module.exports = { numberOfEmployeesWhoMetTarget };
