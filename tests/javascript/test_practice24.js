const assert = require("assert");
const { removeDuplicates } = require("../../solutions/javascript/practice24");

function check(nums, expected) {
  const k = removeDuplicates(nums);
  assert.strictEqual(k, expected.length);
  assert.deepStrictEqual(nums.slice(0, k), expected);
}

check([1, 1, 2], [1, 2]);
check([0, 0, 1, 1, 1, 2, 2, 3, 3, 4], [0, 1, 2, 3, 4]);
check([1, 2, 3], [1, 2, 3]);
check([5, 5, 5], [5]);
check([-3, -3, -1, 0, 0], [-3, -1, 0]);
check([], []);
