// Problem: Sum of Digits / Digital Root
// Source: https://www.codewars.com/kata/541c8630095125aba6000c00
// Difficulty: 6 kyu
// Topic: Math
// Note: Repeatedly sums the digits of a number until a single digit remains.

/**
 * Computes the digital root of a non-negative integer by repeatedly summing its digits.
 * @param {number} num
 * @returns {number}
 */
function sumDigits(num) {
  let current = num;

  while (current >= 10) {
    let digitSum = 0;
    let temp = current;
    while (temp > 0) {
      digitSum += temp % 10;
      temp = Math.floor(temp / 10);
    }
    current = digitSum;
  }

  return current;
}

module.exports = { sumDigits };
