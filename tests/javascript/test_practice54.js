const assert = require("assert");
const { removeTrailingZeros } = require("../../solutions/javascript/practice54");

assert.strictEqual(removeTrailingZeros("51230100"), "512301");
assert.strictEqual(removeTrailingZeros("123"), "123");
assert.strictEqual(removeTrailingZeros("1000"), "1");
assert.strictEqual(removeTrailingZeros("001200"), "0012");
assert.strictEqual(removeTrailingZeros("000"), "");
