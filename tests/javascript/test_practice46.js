const assert = require("assert");
const { sumOfMultiples } = require("../../solutions/javascript/practice46");

assert.strictEqual(sumOfMultiples(7), 21);
assert.strictEqual(sumOfMultiples(10), 40);
assert.strictEqual(sumOfMultiples(9), 30);
assert.strictEqual(sumOfMultiples(2), 0);
assert.strictEqual(sumOfMultiples(15), 81);
