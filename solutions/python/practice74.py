# Problem: Nearest Value
# Source: https://py.checkio.org/mission/nearest-value/
# Difficulty: Elementary+
# Note: Finds the closest integer to the target, choosing the smaller value in case of a tie.
# Description:
# Given a set of integers and a target value, find the value in the set that is closest to the target.
# If the target is equidistant from two values, return the smaller one.
# If the target is already in the set, return the target.
#
# Input:
# - A set of integers `values`
# - An integer `one` representing the target value
#
# Output:
# - An integer from the set that is closest to the target value
#
# Status: ✅ SOLVED

def nearest_value(values: set[int], one: int) -> int:
    """Return the value in values closest to one, breaking ties by the smaller number."""
    if len(values) == 1:
        return next(iter(values))
    elif one in values:
        return one

    values.add(one)
    values = sorted(values)

    one_index = 0
    while values[one_index] != one:
        one_index += 1

    if one_index == 0:
        return values[1]
    elif one_index == len(values) - 1:
        return values[-2]
    else:
        left = one - values[one_index - 1]
        right = values[one_index + 1] - one
        if left <= right:
            return values[one_index - 1]
        else:
            return values[one_index + 1]

# Test cases with assertions
print("Example:")
print(nearest_value({4, 7, 10, 11, 12, 17}, 9))
