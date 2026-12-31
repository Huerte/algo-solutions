const assert = require('assert');
const { toWeirdCase } = require('../../solutions/javascript/practice209');

assert.strictEqual(toWeirdCase('This'), 'ThIs');
assert.strictEqual(toWeirdCase('THIs iS a TEST'), 'ThIs Is A TeSt');
assert.strictEqual(toWeirdCase('Weird string case'), 'WeIrD StRiNg CaSe');
assert.strictEqual(toWeirdCase(''), '');
assert.strictEqual(toWeirdCase('a'), 'A');
assert.strictEqual(toWeirdCase('   multiple   spaces  '), 'MuLtIpLe SpAcEs');

console.log('All tests passed for practice209 (JavaScript)!');
