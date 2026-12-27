const assert = require("assert");
const { uniquePaths } = require("../../solutions/javascript/practice18");

assert.strictEqual(uniquePaths(1, 1), 1);
assert.strictEqual(uniquePaths(1, 5), 1);
assert.strictEqual(uniquePaths(3, 2), 3);
assert.strictEqual(uniquePaths(3, 7), 28);
assert.strictEqual(uniquePaths(4, 4), 20);
