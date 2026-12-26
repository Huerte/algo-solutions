import assert from "node:assert/strict";
import { maxProfit } from "../../solutions/typescript/practice3.ts";

const cases: Array<[number[], number]> = [
  [[7, 1, 5, 3, 6, 4], 5],
  [[7, 6, 4, 3, 1], 0],
  [[2, 4, 1], 2],
  [[5], 0],
];

for (const [prices, expected] of cases) {
  assert.equal(maxProfit(prices), expected, `maxProfit([${prices}])`);
}

console.log("practice3 TypeScript Best Time to Buy and Sell Stock: passed");
