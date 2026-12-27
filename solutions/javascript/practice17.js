// Problem: Matrix Rotate 90deg Clockwise
// Source: https://leetcode.com/problems/rotate-image/
// Difficulty: Medium
// Topic: Matrix, Simulation
// Note: Maps (i, j) to (j, rows - 1 - i) for rotations % 4 clockwise turns. O(n^2) time, O(n^2) space.

/**
 * Rotates a rectangular or square matrix clockwise by 90 degrees `rotations` times.
 * @param {number[][]} matrix
 * @param {number} [rotations=1]
 * @returns {number[][]}
 */
function rotateMatrix(matrix, rotations = 1) {
  let current = matrix.map((row) => row.slice());
  const turns = ((rotations % 4) + 4) % 4;

  for (let t = 0; t < turns; t++) {
    const rows = current.length;
    const cols = current[0].length;
    const result = Array.from({ length: cols }, () => new Array(rows).fill(0));
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        result[j][rows - 1 - i] = current[i][j];
      }
    }
    current = result;
  }

  return current;
}

module.exports = { rotateMatrix };
