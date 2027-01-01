const assert = require("assert");
const { nearestValue } = require("../../solutions/javascript/practice65");

assert.strictEqual(nearestValue(new Set([4, 7, 10, 11, 12, 17]), 9), 10);
assert.strictEqual(nearestValue(new Set([4, 7, 10, 11, 12, 17]), 8), 7);
assert.strictEqual(nearestValue(new Set([4, 8, 10, 11, 12, 17]), 9), 8);
assert.strictEqual(nearestValue(new Set([4, 9, 10, 11, 12, 17]), 9), 9);
assert.strictEqual(nearestValue(new Set([4, 7, 10, 11, 12, 17]), 0), 4);
assert.strictEqual(nearestValue(new Set([4, 7, 10, 11, 12, 17]), 100), 17);
assert.strictEqual(nearestValue(new Set([5, 10, 8, 12, 89, 100]), 7), 8);
assert.strictEqual(nearestValue(new Set([-1, 2, 3]), 0), -1);
assert.strictEqual(nearestValue(new Set([42]), 100), 42);
