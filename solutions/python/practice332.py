# Problem: Jumping on the Clouds
# Source: https://www.hackerrank.com/challenges/jumping-on-the-clouds/problem
# Difficulty: Easy
# Topic: Array, Greedy
# Note: Greedily jump 2 clouds ahead whenever safe (value 0); otherwise jump 1 cloud to minimize total jumps.

def jumpingOnClouds(c):
    """Return the minimum jumps needed to cross safe clouds from start to end. Time: O(n), Space: O(1)."""
    jumps = 0
    
    i = 0
    while i < len(c):
        
        if i + 2 < len(c) and c[i + 2] == 0:
            jumps += 1
            i += 2
            continue
        if i + 1 < len(c) and c[i + 1] == 0:
            jumps += 1
            i += 1
            continue
        
        jumps += 1
        i += 2
        
    return jumps - 1

print(jumpingOnClouds([0, 0, 1, 0, 0, 1, 0]))  # 4
print(jumpingOnClouds([0, 0, 0, 1, 0, 0]))     # 3
print(jumpingOnClouds([0, 0, 0, 0, 1, 0]))     # 3
