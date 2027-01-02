import assert from "node:assert/strict";
import { hasDuplicate } from "../../solutions/typescript/practice5.ts";

const cases: Array<[number[], boolean]> = [
  [[1, 2, 3, 1], true],
  [[1, 2, 3, 4], false],
  [[], false],
  [[7], false],
  [[5, 5], true],
  [[-1, 0, -1], true],
];

for (const [nums, expected] of cases) {
  assert.equal(hasDuplicate(nums), expected, `hasDuplicate(${JSON.stringify(nums)})`);
}

console.log("practice5 TypeScript Contains Duplicate: passed");
