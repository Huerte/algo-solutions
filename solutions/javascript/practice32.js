// Problem: Sun Angle
// Source: https://py.checkio.org/en/mission/sun-angle/
// Difficulty: Simple
// Topic: Math, Strings
// Note: Maps minutes between 06:00 and 18:00 linearly at 0.25 degrees per minute. O(1) time, O(1) space.

/**
 * Returns the sun angle in degrees for 06:00 to 18:00, or a nighttime message.
 * @param {string} time
 * @returns {number|string}
 */
function sunAngle(time) {
  const [h, m] = time.split(":").map(Number);
  const totalMinutes = h * 60 + m;
  const start = 6 * 60;
  const end = 18 * 60;

  if (totalMinutes < start || totalMinutes > end) {
    return "I don't see the sun!";
  }

  const angle = (totalMinutes - start) * 0.25;
  return Math.round(angle * 100) / 100;
}

module.exports = { sunAngle };
