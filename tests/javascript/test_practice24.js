const assert = require("assert");
const { removeDuplicates } = require("../../solutions/javascript/practice24");

assert.strictEqual(removeDuplicates([1, 1, 2]), 2);
assert.strictEqual(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]), 5);
assert.strictEqual(removeDuplicates([1, 2, 3]), 3);
assert.strictEqual(removeDuplicates([5, 5, 5]), 1);
assert.strictEqual(removeDuplicates([]), 0);
