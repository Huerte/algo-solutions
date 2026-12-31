const assert = require("assert");
const { differenceOfSum } = require("../../solutions/javascript/practice55");

assert.strictEqual(differenceOfSum([1, 15, 6, 3]), 9);
assert.strictEqual(differenceOfSum([1, 2, 3, 4]), 0);
assert.strictEqual(differenceOfSum([10, 20, 30]), 54);
assert.strictEqual(differenceOfSum([]), 0);
