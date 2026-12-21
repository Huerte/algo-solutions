# Problem: Counting Valleys
# Source: https://www.hackerrank.com/challenges/counting-valleys/problem
# Difficulty: Easy
# Topic: Implementation
# Note: Counts returns to sea level from below on an up step.

def countingValleys(steps, path):
    
    cur = 0
    val = 0
    for c in path:
        if cur < 0 and c == 'U':
            if cur + 1 == 0:
                val += 1
                cur += 1
                continue
        if c == 'U': cur += 1
        else: cur -= 1
    return val

print(countingValleys(8, "UDDDUDUU")) # 1
