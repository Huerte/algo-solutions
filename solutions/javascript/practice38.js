// Problem: Rotting Oranges
// Source: https://leetcode.com/problems/rotting-oranges/
// Difficulty: Medium
// Topic: BFS, Matrix
// Note: Translates solutions/python/practice435.py using multi-source BFS with an index pointer queue. O(r * c) time, O(r * c) space.

/**
 * Returns the minimum minutes until no fresh oranges remain, or -1 if impossible.
 * @param {number[][]} grid
 * @returns {number}
 */
function orangesRotting(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const queue = [];
  let head = 0;
  let fresh = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) {
        queue.push([r, c]);
      } else if (grid[r][c] === 1) {
        fresh += 1;
      }
    }
  }

  if (fresh === 0) {
    return 0;
  }

  let minutes = 0;
  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (head < queue.length && fresh > 0) {
    minutes += 1;
    const levelSize = queue.length - head;

    for (let i = 0; i < levelSize; i++) {
      const [currR, currC] = queue[head++];
      for (const [dr, dc] of directions) {
        const nr = currR + dr;
        const nc = currC + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2;
          fresh -= 1;
          queue.push([nr, nc]);
        }
      }
    }
  }

  return fresh === 0 ? minutes : -1;
}

module.exports = { orangesRotting };
