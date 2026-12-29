const assert = require("assert");
const { firstLetterTwice } = require("../../solutions/javascript/practice26");

assert.strictEqual(firstLetterTwice("abccbaacz"), "c");
assert.strictEqual(firstLetterTwice("abcdd"), "d");
assert.strictEqual(firstLetterTwice("hello"), "l");
assert.strictEqual(firstLetterTwice("abcdefghijklmnopqrstuvwxyz"), null);
assert.strictEqual(firstLetterTwice("a"), null);
assert.strictEqual(firstLetterTwice(""), null);
assert.strictEqual(firstLetterTwice("aa"), "a");
