# Problem: Equalize the Array
# Source: https://www.hackerrank.com/challenges/equality-in-a-array/problem
# Difficulty: Easy
# Note: Finds the minimum number of elements to delete so that all remaining elements are equal.
def equalizeArray(arr):
    """Return the minimum deletions needed to make all elements equal. Time: O(n^2), Space: O(1)."""
    return len(arr) - arr.count(max(arr, key=lambda x: arr.count(x)))

print(equalizeArray([3,3,2,1,3]))       # 2
print(equalizeArray([1,2,3,1,2,3,3,3])) # 4
