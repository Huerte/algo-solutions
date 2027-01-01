const assert = require("assert");
const { myPow } = require("../../solutions/javascript/practice70");

function assertClose(actual, expected, eps = 1e-9) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `Expected ${actual} to be within ${eps} of ${expected}`
  );
}

assertClose(myPow(2.0, 10), 1024.0);
assertClose(myPow(2.1, 3), 9.261);
assertClose(myPow(2.0, -2), 0.25);
assertClose(myPow(5.0, 0), 1.0);
assertClose(myPow(-2.0, 3), -8.0);
assertClose(myPow(-2.0, 4), 16.0);
assertClose(myPow(1.0, -2147483648), 1.0);
