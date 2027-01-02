// Note: Convert the number to a string so we can read digits from left to right. Track a sign variable starting at 1, add digit * sign to the total, and flip the sign on each step.

const readline = require("readline");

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

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Enter a positive integer: ", (input) => {
    console.log(`Sum: ${alternateDigitSum(input.trim())}`);
    rl.close();
});
