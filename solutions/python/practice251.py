# Problem: FizzBuzz with Twist
# Source: https://leetcode.com/problems/fizz-buzz/
# Difficulty: Easy
# Topic: Math
# Note: Appends Fizz/Buzz/Pop for multiples of 3/5/7.

def fizzbuzzpop(n):
    """Return a string combining Fizz, Buzz, and Pop for multiples of 3, 5, and 7. Time: O(1), Space: O(1)."""
    res = ""
    if n % 3 == 0:
        res += 'Fizz'
    if n % 5 == 0:
        res += 'Buzz'
    if n % 7 == 0:
        res += 'Pop'
    return res

print(fizzbuzzpop(9))
print(fizzbuzzpop(10))
print(fizzbuzzpop(15))
print(fizzbuzzpop(49))
