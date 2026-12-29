const assert = require("assert");
const { calculateSpan } = require("../../solutions/javascript/practice34");

assert.deepStrictEqual(calculateSpan([100, 80, 60, 70, 60, 75, 85]), [1, 1, 1, 2, 1, 4, 6]);
assert.deepStrictEqual(calculateSpan([10, 4, 5, 90, 120, 80]), [1, 1, 2, 4, 5, 1]);
assert.deepStrictEqual(calculateSpan([10, 10, 10]), [1, 2, 3]);
assert.deepStrictEqual(calculateSpan([20, 15, 15, 10, 25]), [1, 1, 2, 1, 5]);
