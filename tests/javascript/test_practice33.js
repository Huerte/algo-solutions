const assert = require("assert");
const { accum } = require("../../solutions/javascript/practice33");

assert.strictEqual(accum("abcd"), "A-Bb-Ccc-Dddd");
assert.strictEqual(accum("RqaEzty"), "R-Qq-Aaa-Eeee-Zzzzz-Tttttt-Yyyyyyy");
assert.strictEqual(accum("cwAt"), "C-Ww-Aaa-Tttt");
assert.strictEqual(accum("Z"), "Z");
