// Problem: Pascal's Triangle
// Source: https://leetcode.com/problems/pascals-triangle/
// Difficulty: Easy
// Topic: Array, Dynamic Programming
// Note: Generates the first numRows of Pascal's Triangle.
/**
 * Generates the first numRows of Pascal's Triangle.
 * @param {number} numRows
 * @returns {number[][]}
 */
function generate(numRows) {
  if (numRows === 1) {
    return [[1]];
  }

  const triangle = [[1], [1, 1]];

  for (let i = 0; i < numRows - 2; i++) {
    const current = [1];
    const previous = triangle[triangle.length - 1];

    for (let j = 0; j < previous.length - 1; j++) {
      current.push(previous[j] + previous[j + 1]);
    }

    current.push(1);
    triangle.push(current);
  }

  return triangle;
}

module.exports = { generate };
