const assert = require("assert");
const { findNumbers } = require("../../solutions/javascript/practice49");

assert.strictEqual(findNumbers([12, 345, 2, 6, 7896]), 2);
assert.strictEqual(findNumbers([555, 901, 482, 1771]), 1);
assert.strictEqual(findNumbers([1, 22, 333, 4444]), 2);
assert.strictEqual(findNumbers([0, 7, 99]), 1);
assert.strictEqual(findNumbers([]), 0);
