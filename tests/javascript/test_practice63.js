const assert = require("assert");
const { biggerPrice } = require("../../solutions/javascript/practice63");

assert.deepStrictEqual(
  biggerPrice(2, [
    { name: "bread", price: 100 },
    { name: "wine", price: 138 },
    { name: "meat", price: 15 },
    { name: "water", price: 1 },
  ]),
  [
    { name: "wine", price: 138 },
    { name: "bread", price: 100 },
  ]
);

assert.deepStrictEqual(
  biggerPrice(1, [
    { name: "pen", price: 5 },
    { name: "whiteboard", price: 170 },
  ]),
  [{ name: "whiteboard", price: 170 }]
);

assert.deepStrictEqual(
  biggerPrice(2, [
    { name: "a", price: 10 },
    { name: "b", price: 10 },
    { name: "c", price: 5 },
  ]),
  [
    { name: "a", price: 10 },
    { name: "b", price: 10 },
  ]
);

assert.deepStrictEqual(biggerPrice(0, [{ name: "a", price: 10 }]), []);
assert.deepStrictEqual(biggerPrice(-1, [{ name: "a", price: 10 }]), []);
assert.deepStrictEqual(biggerPrice(3, []), []);
