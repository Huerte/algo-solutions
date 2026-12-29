const assert = require("assert");
const { towerBuilder } = require("../../solutions/javascript/practice31");

assert.deepStrictEqual(towerBuilder(1), ["*"]);
assert.deepStrictEqual(towerBuilder(2), [" * ", "***"]);
assert.deepStrictEqual(towerBuilder(3), ["  *  ", " *** ", "*****"]);
