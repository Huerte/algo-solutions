const assert = require("assert");
const { fibonacciEvenSum } = require("../../solutions/javascript/practice27");

assert.strictEqual(fibonacciEvenSum(4000000), 4613732);
assert.strictEqual(fibonacciEvenSum(10), 10);
assert.strictEqual(fibonacciEvenSum(1), 2);
