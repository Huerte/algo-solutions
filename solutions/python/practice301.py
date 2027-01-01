# Problem: Viral Advertising
# Source: https://www.hackerrank.com/challenges/strange-advertising/problem
# Difficulty: Easy
# Note: Simulates daily ad sharing and calculates the cumulative number of likes over n days.
import math

def viralAdvertising(n):
    """Return the cumulative number of ad likes after n days. Time: O(n), Space: O(1)."""
    shared = 5
    likes = 0

    for _ in range(n):
        like = shared // 2
        likes += like
        shared = like * 3
    
    return likes

print(viralAdvertising(3)) # 9
print(viralAdvertising(4)) # 15
