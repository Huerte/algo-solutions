const assert = require("assert");
const { decode } = require("../../solutions/javascript/practice37");

assert.strictEqual(decode("12"), 2);
assert.strictEqual(decode("226"), 3);
assert.strictEqual(decode("06"), 0);
assert.strictEqual(decode("0"), 0);
assert.strictEqual(decode("10"), 1);
assert.strictEqual(decode("27"), 1);
