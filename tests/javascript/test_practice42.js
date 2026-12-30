const assert = require("assert");
const { runningSum } = require("../../solutions/javascript/practice42");

assert.deepStrictEqual(runningSum([1, 2, 3, 4]), [1, 3, 6, 10]);
assert.deepStrictEqual(runningSum([1, 1, 1, 1, 1]), [1, 2, 3, 4, 5]);
assert.deepStrictEqual(runningSum([3, 1, 2, 10, 1]), [3, 4, 6, 16, 17]);
assert.deepStrictEqual(runningSum([]), []);
assert.deepStrictEqual(runningSum([-2, 5, -1]), [-2, 3, 2]);
