const assert = require("assert");
const { firstMatchingIndex } = require("../../solutions/javascript/practice52");

assert.strictEqual(firstMatchingIndex("abcacbd"), 1);
assert.strictEqual(firstMatchingIndex("abc"), 1);
assert.strictEqual(firstMatchingIndex("abcdab"), -1);
assert.strictEqual(firstMatchingIndex("a"), 0);
assert.strictEqual(firstMatchingIndex(""), -1);
