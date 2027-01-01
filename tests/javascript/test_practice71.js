const assert = require("assert");
const { solveNQueens } = require("../../solutions/javascript/practice71");

assert.deepStrictEqual(solveNQueens(1), [["Q"]]);
assert.deepStrictEqual(solveNQueens(2), []);
assert.deepStrictEqual(solveNQueens(3), []);
assert.deepStrictEqual(solveNQueens(4), [
  [".Q..", "...Q", "Q...", "..Q."],
  ["..Q.", "Q...", "...Q", ".Q.."],
]);
assert.strictEqual(solveNQueens(5).length, 10);
assert.strictEqual(solveNQueens(8).length, 92);
