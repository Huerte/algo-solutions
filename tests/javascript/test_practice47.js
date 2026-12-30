const assert = require("assert");
const { numberOfEmployeesWhoMetTarget } = require("../../solutions/javascript/practice47");

assert.strictEqual(numberOfEmployeesWhoMetTarget([0, 1, 2, 3, 4], 2), 3);
assert.strictEqual(numberOfEmployeesWhoMetTarget([5, 1, 4, 2, 2], 6), 0);
assert.strictEqual(numberOfEmployeesWhoMetTarget([10, 10, 10], 10), 3);
assert.strictEqual(numberOfEmployeesWhoMetTarget([], 1), 0);
