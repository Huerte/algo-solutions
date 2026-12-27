const assert = require("assert");
const { majorityElement } = require("../../solutions/javascript/practice20");

assert.strictEqual(majorityElement([3, 1, 3, 3, 2]), 3);
assert.strictEqual(majorityElement([2, 13]), -1);
assert.strictEqual(majorityElement([7]), 7);
assert.strictEqual(majorityElement([-1, -1, 2, -1]), -1);
assert.strictEqual(majorityElement([1, 2, 3, 4]), -1);
