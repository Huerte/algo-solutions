const assert = require("assert");
const { restoreString } = require("../../solutions/javascript/practice43");

assert.strictEqual(restoreString("codeleet", [4, 5, 6, 7, 0, 2, 1, 3]), "leetcode");
assert.strictEqual(restoreString("abc", [0, 1, 2]), "abc");
assert.strictEqual(restoreString("aiohn", [3, 1, 4, 2, 0]), "nihao");
assert.strictEqual(restoreString("a", [0]), "a");
