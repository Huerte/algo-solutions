# Problem: Sum of Even and Odd Numbers
# Source: Practice problem
# Difficulty: Easy
# Note: Separately sums even and odd values from a list.


def sum_even_and_odd(values):
    """Return a tuple of (even_sum, odd_sum) for the integers in values. Time: O(n), Space: O(1)."""
    even_sum = sum(value for value in values if value % 2 == 0)
    odd_sum = sum(value for value in values if value % 2 != 0)
    return even_sum, odd_sum


if __name__ == "__main__":
    values = list(map(int, input().split(",")))
    even_sum, odd_sum = sum_even_and_odd(values)

    print("Even:", even_sum)
    print("Odd:", odd_sum)
