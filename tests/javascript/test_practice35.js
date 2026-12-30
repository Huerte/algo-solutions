const assert = require("assert");
const { minWindow } = require("../../solutions/javascript/practice35");

assert.strictEqual(minWindow("a", "a"), "a");
assert.strictEqual(minWindow("aab", "ab"), "ab");
assert.strictEqual(minWindow("ADOBECODEBANC", "ABC"), "BANC");
assert.strictEqual(minWindow("a", "aa"), "");
assert.strictEqual(minWindow("", "a"), "");
