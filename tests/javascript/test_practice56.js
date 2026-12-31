const assert = require("assert");
const { findPermutationDifference } = require("../../solutions/javascript/practice56");

assert.strictEqual(findPermutationDifference("abc", "bac"), 2);
assert.strictEqual(findPermutationDifference("abcde", "edbac"), 12);
assert.strictEqual(findPermutationDifference("xyz", "xyz"), 0);
assert.strictEqual(findPermutationDifference("a", "a"), 0);
