const assert = require("assert");
const { minEatingSpeed } = require("../../solutions/javascript/practice28");

assert.strictEqual(minEatingSpeed([3, 6, 7, 11], 8), 4);
assert.strictEqual(minEatingSpeed([30, 11, 23, 4, 20], 5), 30);
assert.strictEqual(minEatingSpeed([30, 11, 23, 4, 20], 6), 23);
assert.strictEqual(minEatingSpeed([1], 1), 1);
assert.strictEqual(minEatingSpeed([1000000000], 2), 500000000);
