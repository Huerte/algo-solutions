const assert = require("assert");
const { canFinish } = require("../../solutions/javascript/practice36");

assert.strictEqual(canFinish(2, [[1, 0]]), true);
assert.strictEqual(canFinish(5, [[1, 0], [2, 1], [3, 2], [4, 3]]), true);
assert.strictEqual(canFinish(1, []), true);
assert.strictEqual(canFinish(2, [[1, 0], [0, 1]]), false);
assert.strictEqual(canFinish(3, [[0, 1], [1, 2], [2, 0]]), false);
