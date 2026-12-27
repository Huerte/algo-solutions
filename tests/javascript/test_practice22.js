const assert = require("assert");
const { nextGreaterElement } = require("../../solutions/javascript/practice22");

assert.deepStrictEqual(nextGreaterElement([2, 4], [1, 2, 3, 4]), [3, -1]);
assert.deepStrictEqual(nextGreaterElement([4, 1, 2], [1, 3, 4, 2]), [-1, 3, -1]);
assert.deepStrictEqual(nextGreaterElement([1, 3, 5, 2, 4], [6, 5, 4, 3, 2, 1, 7]), [7, 7, 7, 7, 7]);
assert.deepStrictEqual(nextGreaterElement([5, 3, 1], [5, 4, 3, 2, 1]), [-1, -1, -1]);
