# Problem: Create Phone Number
# Source: https://www.codewars.com/kata/525f50e3b73515a6db000b83
# Difficulty: 6 kyu
# Note: Formats an array of 10 integers into phone number format (XXX) XXX-XXXX
#
# Description:
# Write a function that accepts an array of 10 integers (between 0 and 9), that returns 
# a string of those numbers in the form of a phone number.
# The returned format must be correct in order for this challenge to pass.
#
# Input:
# - An array of 10 integers where each integer is between 0 and 9
#
# Output:
# - A string in the format "(XXX) XXX-XXXX"
#
# Status: ✅ SOLVED

def create_phone_number(n):
    """Format a list of 10 digits into a (XXX) XXX-XXXX phone number string."""
    if len(n) != 10 or max(n) > 9 or min(n) < 0:
        return ''
    
    # Convert integers to strings and join them
    n_str = ''.join(map(str, n))
    
    # Format as phone number
    return f"({n_str[:3]}) {n_str[3:6]}-{n_str[6:]}"
