const assert = require("assert");
const { trimTrailingVowels } = require("../../solutions/javascript/practice58");

assert.strictEqual(trimTrailingVowels("a"), "");
assert.strictEqual(trimTrailingVowels("ba"), "b");
assert.strictEqual(trimTrailingVowels("idea"), "id");
assert.strictEqual(trimTrailingVowels("aeiou"), "");
assert.strictEqual(trimTrailingVowels("hello"), "hell");
assert.strictEqual(trimTrailingVowels("rhythm"), "rhythm");
