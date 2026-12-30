const assert = require("assert");
const { truncateSentence } = require("../../solutions/javascript/practice45");

assert.strictEqual(truncateSentence("Hello how are you Contestant", 4), "Hello how are you");
assert.strictEqual(truncateSentence("What is the solution to this problem", 4), "What is the solution");
assert.strictEqual(truncateSentence("chopper is not a tanuki", 5), "chopper is not a tanuki");
assert.strictEqual(truncateSentence("single", 1), "single");
