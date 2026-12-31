# Problem: Number Power Sum
# Source: Unknown (custom mathematical problem — reverse digits, raise each digit to a given power, and concatenate results)
# Difficulty: Easy
# Topic: Math, Strings
# Note: Reverse digits, raise each digit to the power, and concatenate results
#
# Description:
# Given a number and a power, reverse the number, raise each digit to the given power, 
# and concatenate the results to form a new number.
# This appears to be a custom mathematical problem.
#
# Input:
# - A number as a string `x` in format "number power"
# - Example: "123 2" means number 123 with power 2
#
# Output:
# - A string representing the concatenated results
#
# Status: ✅ SOLVED

import math

def number_power_sum(x):
    """Reverse the input number, raise each digit to power, and concatenate results.

    Time: O(d), where d is the number of digits
    Space: O(d)
    """
    # Parse input
    nums = x.split(' ')
    if len(nums) != 2:
        return "Invalid input format"
    
    number = nums[0]
    power = int(nums[1])
    
    # Reverse the number
    rev_num = number[::-1]
    result = ''
    
    # Raise each digit to the power and concatenate
    for digit in rev_num:
        result += str(int(math.pow(int(digit), power)))
    
    return result
