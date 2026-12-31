const assert = require("assert");
const { sumIndicesWithKSetBits } = require("../../solutions/javascript/practice59");

assert.strictEqual(sumIndicesWithKSetBits([5, 10, 1, 5, 2], 1), 13);
assert.strictEqual(sumIndicesWithKSetBits([4, 3, 2, 1], 2), 1);
assert.strictEqual(sumIndicesWithKSetBits([7, 8, 9], 0), 7);
assert.strictEqual(sumIndicesWithKSetBits([], 1), 0);
