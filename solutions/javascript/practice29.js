// Problem: Zigzag Conversion
// Source: https://leetcode.com/problems/zigzag-conversion/
// Difficulty: Medium
// Topic: Strings
// Note: Distributes characters across rows while reversing direction at the top and bottom rows. O(n) time, O(n) space.

/**
 * Writes s in a zigzag pattern across numRows rows and reads them top to bottom.
 * @param {string} s
 * @param {number} numRows
 * @returns {string}
 */
function convert(s, numRows) {
  if (numRows <= 1 || s.length <= numRows) {
    return s;
  }

  const rows = Array.from({ length: numRows }, () => "");
  let curRow = 0;
  let direction = 1;

  for (const ch of s) {
    rows[curRow] += ch;
    if (curRow === numRows - 1) {
      direction = -1;
    } else if (curRow === 0) {
      direction = 1;
    }
    curRow += direction;
  }

  return rows.join("");
}

module.exports = { convert };
