const assert = require("assert");
const { tribonacci } = require("../../solutions/javascript/practice30");

assert.deepStrictEqual(tribonacci([1, 1, 1], 10), [1, 1, 1, 3, 5, 9, 17, 31, 57, 105]);
assert.deepStrictEqual(tribonacci([0, 0, 1], 10), [0, 0, 1, 1, 2, 4, 7, 13, 24, 44]);
assert.deepStrictEqual(tribonacci([1, 2, 3], 2), [1, 2]);
assert.deepStrictEqual(tribonacci([1, 2, 3], 0), []);
