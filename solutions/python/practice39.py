# Problem: Better Days
# Source: https://leetcode.com/problems/daily-temperatures/
# Difficulty: Medium
# Note: Solves the Better Days problem
# Description:
# Given an array representing temperatures for n days, for each day find how many days 
# you have to wait until a warmer temperature. If there is no future day for which 
# this is possible, put 0 instead.
# This is similar to the "Daily Temperatures" problem.
#
# Input:
# - An array of integers `days` representing temperatures for each day
#
# Output:
# - An array where each element represents the number of days to wait for a warmer temperature
#
# Status: ✅ SOLVED

def betterDays(days):
    """
    Finds how many days to wait until a higher value occurs.

    Args:
        days: A list of daily values.

    Returns:
        A list containing the number of days until a higher
        value occurs, or 0 if no higher value exists.
    """

    if not days:
        return []
        
    n = len(days)
    results = [0] * n
    
    for i in range(n):
        not_lucky = True
        for j in range(i + 1, n):
            if days[i] < days[j]:
                results[i] = j - i
                not_lucky = False
     
                break
        if not_lucky:
            results[i] = 0
    
    return results

# Test cases with assertions
# Example 1
days1 = [73, 74, 75, 71, 69, 72, 76, 73]

# Example 2
days2 = [30, 40, 50, 60]

# Example 3
days3 = [30, 60, 90]

# Example 4
days4 = [70, 60, 50, 40]

# Edge cases
days5 = []

days6 = [100]
