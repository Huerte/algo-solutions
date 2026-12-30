// Problem: Minimum Window Substring
// Source: https://leetcode.com/problems/minimum-window-substring/
// Difficulty: Hard
// Topic: Sliding Window, Hash Map
// Note: Translates solutions/python/practice425.py using a sliding window and frequency maps. O(|s| + |t|) time, O(|s| + |t|) space.

/**
 * Returns the shortest substring of s containing all characters of t with multiplicity,
 * or an empty string if no such window exists.
 * @param {string} s
 * @param {string} t
 * @returns {string}
 */
function minWindow(s, t) {
  if (!s || !t) {
    return "";
  }

  const need = new Map();
  for (const c of t) {
    need.set(c, (need.get(c) || 0) + 1);
  }

  const windowCounts = new Map();
  let formed = 0;
  const required = need.size;

  let left = 0;
  let bestLen = Infinity;
  let bestLeft = 0;
  let bestRight = 0;

  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    windowCounts.set(c, (windowCounts.get(c) || 0) + 1);

    if (need.has(c) && windowCounts.get(c) === need.get(c)) {
      formed += 1;
    }

    while (formed === required) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestLeft = left;
        bestRight = right;
      }

      const lc = s[left];
      windowCounts.set(lc, windowCounts.get(lc) - 1);
      if (need.has(lc) && windowCounts.get(lc) < need.get(lc)) {
        formed -= 1;
      }
      left += 1;
    }
  }

  return bestLen === Infinity ? "" : s.slice(bestLeft, bestRight + 1);
}

module.exports = { minWindow };
