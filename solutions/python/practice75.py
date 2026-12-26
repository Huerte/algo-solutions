# Problem: Persistent Bugger.
# Source: https://www.codewars.com/kata/55bf01e5a717a0d57e0000ec
# Difficulty: 6 kyu
# Note: Counts how many times the digits must be multiplied to reduce a number to one digit.
# Description:
# Given a positive integer n, repeatedly multiply its digits until you get a single digit.
# Return the number of steps it takes to reach a single digit.
# 
# Example:
# - Input: n = 39 → Output: 3 (3*9=27, 2*7=14, 1*4=4, so 3 steps)
# - Input: n = 999 → Output: 4 (9*9*9=729, 7*2*9=126, 1*2*6=12, 1*2=2, so 4 steps)
# 
# Status: ✅ SOLVED

from math import log10, ceil

def multiplicative_persistence(n):
    """Return the number of times digits of n must be multiplied to reach a single digit."""
    if n < 10:
        return 0
    
    steps = 0
    current = n
    
    while current >= 10:
        # Convert to digits and multiply
        product = 1
        temp = current
        while temp > 0:
            product *= temp % 10
            temp //= 10
        current = product
        steps += 1
    
    return steps
