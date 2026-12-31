// Problem: WeIrD StRiNg CaSe
// Source: https://www.codewars.com/kata/52b757663a95b11b3d00062d
// Difficulty: 6 kyu
// Note: Converts characters at even indices to uppercase and odd indices to lowercase, restarting the pattern for each word.

/**
 * Return the words joined by spaces, with each word's even-indexed characters
 * uppercased and odd-indexed characters lowercased.
 * @param {string} words
 * @returns {string}
 */
function toWeirdCase(words) {
  return words
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      word
        .split('')
        .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
        .join('')
    )
    .join(' ');
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { toWeirdCase };
}

if (typeof require !== 'undefined' && require.main === module) {
  console.log(toWeirdCase('This')); // 'ThIs'
  console.log(toWeirdCase('THIs iS a TEST')); // 'ThIs Is A TeSt'
  console.log(toWeirdCase('Weird string case')); // 'WeIrD StRiNg CaSe'
}
