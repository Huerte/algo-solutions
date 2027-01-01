// Problem: Changing direction
// Source: https://py.checkio.org/en/mission/changing-direction/
// Difficulty: Simple
// Topic: Array
// Note: Counts how many times a sequence switches between increasing and decreasing.

/**
 * Counts direction changes between increasing and decreasing in an integer array.
 * @param {number[]} elements
 * @returns {number}
 */
function changingDirection(elements) {
  if (elements.length < 2) {
    return 0;
  }

  let countTurns = 0;
  let isIncreasing = null;

  for (let i = 1; i < elements.length; i++) {
    if (elements[i] === elements[i - 1]) {
      continue;
    }

    if (isIncreasing === null) {
      isIncreasing = elements[i] > elements[i - 1];
    } else if (
      (elements[i] > elements[i - 1] && !isIncreasing) ||
      (elements[i] < elements[i - 1] && isIncreasing)
    ) {
      isIncreasing = !isIncreasing;
      countTurns += 1;
    }
  }

  return countTurns;
}

module.exports = { changingDirection };
