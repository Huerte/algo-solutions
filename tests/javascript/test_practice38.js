const assert = require("assert");
const { orangesRotting } = require("../../solutions/javascript/practice38");

assert.strictEqual(orangesRotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]), 4);
assert.strictEqual(orangesRotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]), -1);
assert.strictEqual(orangesRotting([[0, 2]]), 0);
assert.strictEqual(orangesRotting([[0]]), 0);
assert.strictEqual(orangesRotting([[1]]), -1);
