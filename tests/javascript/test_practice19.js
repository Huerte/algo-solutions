const assert = require("assert");
const { subarraySum } = require("../../solutions/javascript/practice19");

assert.strictEqual(subarraySum([1, 1, 1], 2), 2);
assert.strictEqual(subarraySum([1, 2, 3], 3), 2);
assert.strictEqual(subarraySum([1, -1, 0], 0), 3);
assert.strictEqual(subarraySum([3, 4, 7, 2, -3, 1, 4, 2], 7), 4);
assert.strictEqual(subarraySum([5], 3), 0);
assert.strictEqual(subarraySum([], 0), 0);
