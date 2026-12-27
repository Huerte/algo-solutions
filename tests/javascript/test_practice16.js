const assert = require("assert");
const { canJump } = require("../../solutions/javascript/practice16");

assert.strictEqual(canJump([2, 1, 3, 1, 0, 1]), true);
assert.strictEqual(canJump([3, 2, 1, 0, 4]), false);
assert.strictEqual(canJump([0]), true);
assert.strictEqual(canJump([2, 0, 0]), true);
assert.strictEqual(canJump([1, 0, 2]), false);
assert.strictEqual(canJump([2, 3, 1, 1, 4]), true);
