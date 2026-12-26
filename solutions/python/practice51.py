# Problem: Equal and Divisible Pairs
# Source: https://leetcode.com/problems/count-equal-and-divisible-pairs-in-an-array/
# Difficulty: Easy
# Note: Solves the Equal and Divisible Pairs problem
# Description:
# Given an array of integers and an integer k, return the number of pairs (i, j) where:
# - 0 <= i < j < arr.length
# - arr[i] == arr[j]
# - (i * j) is divisible by k
#
# Input:
# - An array of integers `arr`
# - An integer `k` representing the divisor
#
# Output:
# - An integer representing the count of valid pairs
#
# Status: ✅ SOLVED

def equalDivisiblePairs(arr, k):
    """Count index pairs (i, j) with equal values whose index product is divisible by k."""
    if not arr or len(arr) < 2:
        return 0
        
    count_valid_pairs = 0
    
    for i in range(len(arr) - 1):
        for j in range(i + 1, len(arr)):
            if (arr[i] == arr[j]) and (i * j) % k == 0:
                count_valid_pairs += 1
    
    return count_valid_pairs

# Test cases with assertions
# Example 1
arr1 = [3, 1, 2, 2, 2, 1, 3]
k1 = 2

# Example 2
arr2 = [1, 2, 3, 4]
k2 = 1

# Example 3
arr3 = [1, 1, 1, 1]
k3 = 1

# Example 4
arr4 = [1, 2, 1, 2]
k4 = 2

# Edge cases
arr5 = []
k5 = 1

arr6 = [1]
k6 = 1
