const assert = require("assert");
const { missingNumber } = require("../../solutions/javascript/practice23");

assert.strictEqual(missingNumber([3, 0, 1]), 2);
assert.strictEqual(missingNumber([0, 1]), 2);
assert.strictEqual(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]), 8);
assert.strictEqual(missingNumber([1]), 0);
assert.strictEqual(missingNumber([0]), 1);
