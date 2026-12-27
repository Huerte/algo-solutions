const assert = require("assert");
const { rotateMatrix } = require("../../solutions/javascript/practice17");

assert.deepStrictEqual(
  rotateMatrix([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1),
  [[7, 4, 1], [8, 5, 2], [9, 6, 3]]
);
assert.deepStrictEqual(
  rotateMatrix([[1, 2], [3, 4]], 2),
  [[4, 3], [2, 1]]
);
assert.deepStrictEqual(
  rotateMatrix([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 4),
  [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
);
assert.deepStrictEqual(rotateMatrix([[42]], 3), [[42]]);
assert.deepStrictEqual(
  rotateMatrix([[1, 2, 3], [4, 5, 6]], 1),
  [[4, 1], [5, 2], [6, 3]]
);
