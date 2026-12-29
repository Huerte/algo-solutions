// Problem: Build Tower
// Source: https://www.codewars.com/kata/576757b1df89ecf5bd00073b
// Difficulty: 6 kyu
// Topic: Strings, Formatting
// Note: Builds each floor with symmetric spaces around an odd count of stars. O(n^2) time, O(n^2) space.

/**
 * Returns an array of strings representing a centered pyramid of nFloors rows.
 * @param {number} nFloors
 * @returns {string[]}
 */
function towerBuilder(nFloors) {
  const tower = [];
  for (let i = 0; i < nFloors; i++) {
    const spaces = " ".repeat(nFloors - i - 1);
    const stars = "*".repeat(2 * i + 1);
    tower.push(spaces + stars + spaces);
  }
  return tower;
}

module.exports = { towerBuilder };
