const assert = require("assert");
const { sortedSquares } = require("../../solutions/javascript/practice21");

assert.deepStrictEqual(sortedSquares([-4, -1, 0, 3, 10]), [0, 1, 9, 16, 100]);
assert.deepStrictEqual(sortedSquares([-7, -3, 2, 3, 11]), [4, 9, 9, 49, 121]);
assert.deepStrictEqual(sortedSquares([-5, -3, -1]), [1, 9, 25]);
assert.deepStrictEqual(sortedSquares([1, 2, 3]), [1, 4, 9]);
assert.deepStrictEqual(sortedSquares([0]), [0]);
