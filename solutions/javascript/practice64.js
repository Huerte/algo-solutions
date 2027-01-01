// Problem: 10,001st Prime
// Source: https://projecteuler.net/problem=7
// Difficulty: 1%
// Topic: Math, Prime Numbers
// Note: Finds the nth prime number using trial division up to the square root.

/**
 * Checks whether n is a prime number.
 * @param {number} n
 * @returns {boolean}
 */
function isPrime(n) {
  if (n < 2) {
    return false;
  }
  if (n === 2) {
    return true;
  }
  if (n % 2 === 0) {
    return false;
  }

  const limit = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}

/**
 * Returns the nth prime number (1-indexed), or null for n <= 0.
 * @param {number} n
 * @returns {number | null}
 */
function nthPrime(n) {
  if (n <= 0) {
    return null;
  }
  if (n === 1) {
    return 2;
  }

  let count = 1;
  let num = 3;

  while (count < n) {
    if (isPrime(num)) {
      count += 1;
    }
    num += 2;
  }

  return num - 2;
}

module.exports = { isPrime, nthPrime };
