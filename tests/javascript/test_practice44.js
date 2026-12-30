const assert = require("assert");
const { hammingWeight } = require("../../solutions/javascript/practice44");

assert.strictEqual(hammingWeight(11), 3);
assert.strictEqual(hammingWeight(128), 1);
assert.strictEqual(hammingWeight(4294967293), 31);
assert.strictEqual(hammingWeight(0), 0);
assert.strictEqual(hammingWeight(2147483645), 30);
