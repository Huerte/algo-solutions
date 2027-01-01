# Problem: Circular Array Rotation
# Source: https://www.hackerrank.com/challenges/circular-array-rotation/problem
# Difficulty: Easy
# Note: Rotate the array right by k positions (k reduced modulo the length), then answer each query by index

def circularArrayRotation(a, k, queries):
    """Return values at query indices after rotating array a right by k steps. Time: O(n + q), Space: O(n + q)."""
    k %= len(a)
    arr = a[-k:] + a[:-k]
    return [arr[i] for i in queries]

print(circularArrayRotation([1, 2, 3, 4], 4, [0, 1, 2, 3]))  # [1, 2, 3, 4]
print(circularArrayRotation([1, 2, 3], 2, [0, 1, 2]))        # [2, 3, 1]
print(circularArrayRotation([3, 4, 5], 2, [1, 2]))           # [5, 3]
