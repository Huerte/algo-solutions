// Problem: Mumbling
// Source: https://www.codewars.com/kata/5667e8f4e3f572a8f2000039
// Difficulty: 7 kyu
// Topic: Strings
// Note: Repeats each character according to its index, capitalized first, joined by hyphens. O(n^2) time, O(n^2) space.

/**
 * Returns st with each character at index i repeated i+1 times, joined by hyphens.
 * @param {string} st
 * @returns {string}
 */
function accum(st) {
  const parts = [];
  for (let i = 0; i < st.length; i++) {
    const ch = st[i];
    parts.push(ch.toUpperCase() + ch.toLowerCase().repeat(i));
  }
  return parts.join("-");
}

module.exports = { accum };
