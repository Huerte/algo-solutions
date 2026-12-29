const assert = require("assert");
const { convert } = require("../../solutions/javascript/practice29");

assert.strictEqual(convert("PAYPALISHIRING", 3), "PAHNAPLSIIGYIR");
assert.strictEqual(convert("PAYPALISHIRING", 4), "PINALSIGYAHRPI");
assert.strictEqual(convert("A", 1), "A");
assert.strictEqual(convert("ABCD", 1), "ABCD");
assert.strictEqual(convert("ABCDEF", 2), "ACEBDF");
assert.strictEqual(convert("AB", 5), "AB");
assert.strictEqual(convert("", 3), "");
assert.strictEqual(convert("ABCDE", 3), "AEBDC");
