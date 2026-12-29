const assert = require("assert");
const { lengthOfLastWord } = require("../../solutions/javascript/practice25");

assert.strictEqual(lengthOfLastWord("Hello World"), 5);
assert.strictEqual(lengthOfLastWord("   fly me   to   the moon  "), 4);
assert.strictEqual(lengthOfLastWord("luffy is still joyboy"), 6);
assert.strictEqual(lengthOfLastWord("a"), 1);
assert.strictEqual(lengthOfLastWord("   a   "), 1);
assert.strictEqual(lengthOfLastWord("   "), 0);
