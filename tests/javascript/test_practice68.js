const assert = require("assert");
const { sumDigits } = require("../../solutions/javascript/practice68");

assert.strictEqual(sumDigits(0), 0);
assert.strictEqual(sumDigits(5), 5);
assert.strictEqual(sumDigits(16), 7);
assert.strictEqual(sumDigits(38), 2);
assert.strictEqual(sumDigits(942), 6);
assert.strictEqual(sumDigits(999), 9);
assert.strictEqual(sumDigits(12345), 6);
assert.strictEqual(sumDigits(493193), 2);
