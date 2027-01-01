// Note: Convert the number to a string so we can read digits from left to right. Track a sign variable starting at 1, add digit * sign to the total, and flip the sign on each step.
//
// Write your own solution below.
// Keep the same function or class names as solutions/javascript/practice2.js
// The test runs your whole file and checks what it prints, so read the test first.

function alternateDigitSum(n) {
    const digits = String(n);
    let sum = 0;
    let sign = 1;

    for (const ch of digits) {
        sum += Number(ch) * sign;
        sign = -sign;
    }

    return sum;
}
