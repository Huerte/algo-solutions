const assert = require("assert");
const { generate } = require("../../solutions/javascript/practice60");

assert.deepStrictEqual(generate(1), [[1]]);
assert.deepStrictEqual(generate(2), [[1], [1, 1]]);
assert.deepStrictEqual(generate(5), [
  [1],
  [1, 1],
  [1, 2, 1],
  [1, 3, 3, 1],
  [1, 4, 6, 4, 1],
]);
