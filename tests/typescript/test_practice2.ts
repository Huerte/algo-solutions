import assert from "node:assert/strict";
import { twoSum } from "../../solutions/typescript/practice2.ts";

const cases: Array<[number[], number, number[]]> = [
  [[2, 7, 11, 15], 9, [0, 1]],
  [[3, 2, 4], 6, [1, 2]],
  [[3, 3], 6, [0, 1]],
  [[-1, -2, -3, -4], -7, [2, 3]],
];

for (const [nums, target, expected] of cases) {
  // LeetCode accepts the two indices in any order.
  const actual = [...twoSum(nums, target)].sort((a, b) => a - b);
  assert.deepEqual(actual, expected, `twoSum([${nums}], ${target})`);
}

console.log("practice2 TypeScript Two Sum: passed");
