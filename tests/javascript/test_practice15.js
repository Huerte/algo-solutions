const assert = require("assert");
const { productExceptSelf } = require("../../solutions/javascript/practice15");

// Normalize -0 to 0 for strict deep equality in JS.
const normalize = (arr) => arr.map((x) => (Object.is(x, -0) ? 0 : x));

assert.deepStrictEqual(normalize(productExceptSelf([1, 2, 3, 4])), [24, 12, 8, 6]);
assert.deepStrictEqual(normalize(productExceptSelf([-1, 1, 0, -3, 3])), [0, 0, 9, 0, 0]);
assert.deepStrictEqual(normalize(productExceptSelf([2, 3])), [3, 2]);
assert.deepStrictEqual(normalize(productExceptSelf([0, 0])), [0, 0]);
assert.deepStrictEqual(normalize(productExceptSelf([-2, -3, -4])), [12, 8, 6]);
