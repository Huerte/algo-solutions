// Problem: Bigger Price
// Source: https://py.checkio.org/en/mission/bigger-price/
// Difficulty: Elementary+
// Topic: Array, Sorting
// Note: Returns the most expensive products from a list of objects sorted by descending price.

/**
 * Returns the top `limit` most expensive items sorted from highest to lowest price.
 * Items with equal prices keep their original order.
 * @param {number} limit
 * @param {Array<{name: string, price?: number}>} data
 * @returns {Array<{name: string, price?: number}>}
 */
function biggerPrice(limit, data) {
  if (limit <= 0 || !data || data.length === 0) {
    return [];
  }

  return [...data]
    .sort((a, b) => (b.price ?? 0) - (a.price ?? 0))
    .slice(0, limit);
}

module.exports = { biggerPrice };
