const assert = require("assert");
const { commonChild } = require("../../solutions/javascript/practice39");

assert.strictEqual(commonChild("HARRY", "SALLY"), 2);
assert.strictEqual(commonChild("AA", "BB"), 0);
assert.strictEqual(commonChild("SHINCHAN", "NOHARAAA"), 3);
assert.strictEqual(commonChild("ABCDEF", "FBDAMN"), 2);
