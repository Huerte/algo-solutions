# Problem: Remove Duplicates from Sorted Array
# Source: https://leetcode.com/problems/remove-duplicates-from-sorted-array/
# Difficulty: Easy
# Topic: Arrays, Two Pointers
# Note: Overwrites the front of the list with each new value, in place. O(n) time, O(1) space.

def remove_duplicates(arr):
    """Remove duplicates from a sorted list in place and return the count k of distinct values.

    The first k elements of arr hold the distinct values in their original order.
    """
    k = 0
    for value in arr:
        if k == 0 or value != arr[k - 1]:
            arr[k] = value
            k += 1
    return k

print(remove_duplicates([1, 1, 2]))
print(remove_duplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]))
