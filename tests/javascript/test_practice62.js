const assert = require("assert");
const { changingDirection } = require("../../solutions/javascript/practice62");

assert.strictEqual(changingDirection([1, 2, 3, 4, 5]), 0);
assert.strictEqual(changingDirection([5, 4, 3, 2, 1]), 0);
assert.strictEqual(changingDirection([1, 2, 3, 2, 1]), 1);
assert.strictEqual(changingDirection([1, 2, 2, 1, 2, 2]), 2);
assert.strictEqual(changingDirection([5, 5, 5, 5]), 0);
assert.strictEqual(changingDirection([1]), 0);
assert.strictEqual(changingDirection([]), 0);
assert.strictEqual(changingDirection([1, 2, 2, 1, 2, 1, 2]), 4);
assert.strictEqual(changingDirection([3, 1, 2, 1, 0, 5]), 3);
