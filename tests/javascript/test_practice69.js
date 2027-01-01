const assert = require("assert");
const { fib } = require("../../solutions/javascript/practice69");

assert.strictEqual(fib(0), 0);
assert.strictEqual(fib(1), 1);
assert.strictEqual(fib(2), 1);
assert.strictEqual(fib(3), 2);
assert.strictEqual(fib(4), 3);
assert.strictEqual(fib(5), 5);
assert.strictEqual(fib(10), 55);
assert.strictEqual(fib(20), 6765);
assert.strictEqual(fib(30), 832040);
