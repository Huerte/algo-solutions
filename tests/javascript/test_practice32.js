const assert = require("assert");
const { sunAngle } = require("../../solutions/javascript/practice32");

assert.strictEqual(sunAngle("06:00"), 0);
assert.strictEqual(sunAngle("07:00"), 15);
assert.strictEqual(sunAngle("12:15"), 93.75);
assert.strictEqual(sunAngle("18:00"), 180);
assert.strictEqual(sunAngle("01:23"), "I don't see the sun!");
assert.strictEqual(sunAngle("18:01"), "I don't see the sun!");
