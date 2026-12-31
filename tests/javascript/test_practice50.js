const assert = require("assert");
const { mirrorDistance } = require("../../solutions/javascript/practice50");

assert.strictEqual(mirrorDistance(25), 27);
assert.strictEqual(mirrorDistance(10), 9);
assert.strictEqual(mirrorDistance(7), 0);
assert.strictEqual(mirrorDistance(121), 0);
assert.strictEqual(mirrorDistance(100), 99);
