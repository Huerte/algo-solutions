const assert = require("assert");
const { furthestDistanceFromOrigin } = require("../../solutions/javascript/practice57");

assert.strictEqual(furthestDistanceFromOrigin("L_RL__R"), 3);
assert.strictEqual(furthestDistanceFromOrigin("_R__LL_"), 5);
assert.strictEqual(furthestDistanceFromOrigin("_______"), 7);
assert.strictEqual(furthestDistanceFromOrigin("LR"), 0);
