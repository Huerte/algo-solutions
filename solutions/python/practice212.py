# Problem: Take a Number And Sum Its Digits Raised To The Consecutive Powers And ....¡Eureka!!
# Source: https://www.codewars.com/kata/5626b561280a42ecc50000d1
# Difficulty: 6 kyu
# Note: Finds numbers in a given range whose digits raised to consecutive powers sum to the original number.
def sum_dig_pow(a, b):
    """Return numbers in [a, b] equal to the sum of their digits raised to consecutive powers.

    Time: O((b - a + 1) * d), where d is the max digit count
    Space: O(r), where r is the number of matching values
    """
    res = []
    for i in range(a, b + 1):
        temp = sum(int(num) ** (j + 1) for j, num in enumerate(str(i)))
        if temp == i:
            res.append(i)
    return res

print(sum_dig_pow(1, 10))
print(sum_dig_pow(1, 100))
print(sum_dig_pow(90, 100))
