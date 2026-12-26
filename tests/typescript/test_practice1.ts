import assert from "node:assert/strict";
import { isValid } from "../../solutions/typescript/practice1.ts";

const cases: Array<[string, boolean]> = [
  ["()", true],
  ["()[]{}", true],
  ["(]", false],
  ["([])", true],
  ["([)]", false],
  ["{[]}", true],
  ["", true],
  ["(", false],
  ["]", false],
  ["(((((((((())))))))))", true],
];

for (const [value, expected] of cases) {
  assert.equal(isValid(value), expected, `isValid(${JSON.stringify(value)})`);
}

console.log("practice1 TypeScript Valid Parentheses: passed");
