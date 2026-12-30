const assert = require("assert");
const { arrayPairSum } = require("../../solutions/javascript/practice48");

assert.strictEqual(arrayPairSum([1, 4, 3, 2]), 4);
assert.strictEqual(arrayPairSum([6, 2, 6, 5, 1, 2]), 9);
assert.strictEqual(arrayPairSum([-4, -1, 0, 2]), -4);
assert.strictEqual(arrayPairSum([5, 5]), 5);
