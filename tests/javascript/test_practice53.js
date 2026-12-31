const assert = require("assert");
const { sortSentence } = require("../../solutions/javascript/practice53");

assert.strictEqual(sortSentence("is2 sentence4 This1 a3"), "This is a sentence");
assert.strictEqual(sortSentence("Myself2 Me1 I4 and3"), "Me Myself and I");
assert.strictEqual(sortSentence("hello1"), "hello");
