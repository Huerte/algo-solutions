const assert = require("assert");
const { multiplicativePersistence } = require("../../solutions/javascript/practice66");

assert.strictEqual(multiplicativePersistence(39), 3);
assert.strictEqual(multiplicativePersistence(4), 0);
assert.strictEqual(multiplicativePersistence(0), 0);
assert.strictEqual(multiplicativePersistence(25), 2);
assert.strictEqual(multiplicativePersistence(999), 4);
assert.strictEqual(multiplicativePersistence(10), 1);
assert.strictEqual(multiplicativePersistence(77), 4);
