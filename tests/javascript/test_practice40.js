const assert = require("assert");
const { hasDuplicate } = require("../../solutions/javascript/practice40");

assert.strictEqual(hasDuplicate([1, 2, 3, 1]), true);
assert.strictEqual(hasDuplicate([1, 2, 3, 4]), false);
assert.strictEqual(hasDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2]), true);
assert.strictEqual(hasDuplicate([]), false);
assert.strictEqual(hasDuplicate([42]), false);
