// Problem: N-Queens
// Source: https://leetcode.com/problems/n-queens/
// Difficulty: Hard
// Topic: Backtracking, Array
// Note: Uses backtracking to find all distinct valid N-Queens board configurations.

/**
 * Returns all distinct solutions to the n-queens puzzle.
 * @param {number} n
 * @returns {string[][]}
 */
function solveNQueens(n) {
  const result = [];
  const board = Array.from({ length: n }, () => Array(n).fill("."));

  function isSafe(row, col) {
    for (let j = 0; j < n; j++) {
      if (board[row][j] === "Q") {
        return false;
      }
    }

    for (let i = 0; i < n; i++) {
      if (board[i][col] === "Q") {
        return false;
      }
    }

    for (let i = row, j = col; i >= 0 && j >= 0; i--, j--) {
      if (board[i][j] === "Q") {
        return false;
      }
    }
    for (let i = row, j = col; i < n && j < n; i++, j++) {
      if (board[i][j] === "Q") {
        return false;
      }
    }

    for (let i = row, j = col; i >= 0 && j < n; i--, j++) {
      if (board[i][j] === "Q") {
        return false;
      }
    }
    for (let i = row, j = col; i < n && j >= 0; i++, j--) {
      if (board[i][j] === "Q") {
        return false;
      }
    }

    return true;
  }

  function backtrack(row) {
    if (row === n) {
      result.push(board.map((r) => r.join("")));
      return;
    }

    for (let col = 0; col < n; col++) {
      if (isSafe(row, col)) {
        board[row][col] = "Q";
        backtrack(row + 1);
        board[row][col] = ".";
      }
    }
  }

  backtrack(0);
  return result;
}

module.exports = { solveNQueens };
