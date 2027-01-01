const assert = require("assert");
const { mySqrt } = require("../../solutions/javascript/practice67");

assert.strictEqual(mySqrt(0), 0);
assert.strictEqual(mySqrt(1), 1);
assert.strictEqual(mySqrt(2), 1);
assert.strictEqual(mySqrt(3), 1);
assert.strictEqual(mySqrt(4), 2);
assert.strictEqual(mySqrt(8), 2);
assert.strictEqual(mySqrt(9), 3);
assert.strictEqual(mySqrt(16), 4);
assert.strictEqual(mySqrt(26), 5);
assert.strictEqual(mySqrt(2147395599), 46339);
assert.strictEqual(mySqrt(2147395600), 46340);
