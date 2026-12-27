# Problem: Is Prime Number
# Source: https://www.geeksforgeeks.org/problems/prime-number2314/1
# Difficulty: Easy
# Topic: Math, Number Theory
# Note: Uses 6k ± 1 trial division optimization with math.isqrt() to avoid floating-point issues and skip multiples of 2 and 3.
# Time Complexity: O(sqrt(n)) (checks ~3x fewer divisors than naive trial division)
# Space Complexity: O(1)

import math


def is_prime(n):
    """Return True if n is a prime number using 6k ± 1 optimization, otherwise False."""
    if n <= 1:
        return False
    if n <= 3:
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False

    limit = math.isqrt(n)
    for i in range(5, limit + 1, 6):
        if n % i == 0 or n % (i + 2) == 0:
            return False

    return True


def test_isPrime():
    """Verify is_prime against known prime and composite test cases."""
    prime = [
        2, 3, 5, 7, 11, 13, 17, 19, 23, 29,
        31, 37, 41, 43, 47, 53, 59, 61, 67, 71,
        73, 79, 83, 89, 97, 101, 103, 107, 109, 113,
        127, 131, 137, 139, 149, 151, 157, 163, 167, 173,
        179, 181, 191, 193, 197, 199, 211, 223, 227, 229,
        233, 239, 241, 251, 257, 263, 269, 271, 277, 281,
        283, 293, 307, 311, 313, 317, 331, 337, 347, 349,
        353, 359, 367, 373, 379, 383, 389,
    ]
    numbers = [
        4, 6, 8, 9, 10, 12, 14, 15, 16, 18,
        20, 21, 22, 24, 25, 27, 28, 30, 32, 36,
    ]

    print("PRIMES")
    for num in prime:
        assert is_prime(num), f"Expected {num} to be prime"
        print(f"Test passed for {num}")

    print("NON")
    for num in numbers:
        assert not is_prime(num), f"Expected {num} to be non-prime"
        print(f"Test passed for {num}")


if __name__ == "__main__":
    test_isPrime()
