// Problem: Nearest Value
// Source: https://py.checkio.org/mission/nearest-value/
// Difficulty: Elementary+
// Topic: Set, Sorting
// Note: Finds the closest integer to the target, choosing the smaller value in case of a tie.

/**
 * Returns the value in `values` closest to `one`, breaking ties with the smaller number.
 * @param {Set<number>} values
 * @param {number} one
 * @returns {number}
 */
function nearestValue(values, one) {
  if (values.size === 1) {
    return values.values().next().value;
  }
  if (values.has(one)) {
    return one;
  }

  const sorted = [...values, one].sort((a, b) => a - b);
  const oneIndex = sorted.indexOf(one);

  if (oneIndex === 0) {
    return sorted[1];
  }
  if (oneIndex === sorted.length - 1) {
    return sorted[sorted.length - 2];
  }

  const leftDist = one - sorted[oneIndex - 1];
  const rightDist = sorted[oneIndex + 1] - one;

  return leftDist <= rightDist ? sorted[oneIndex - 1] : sorted[oneIndex + 1];
}

module.exports = { nearestValue };
