# Problem: Coin Change (Minimum Coins)
# Source: https://leetcode.com/problems/coin-change/
# Difficulty: Medium
# Topic: Greedy
# Note: Takes the largest coin not exceeding the remainder.

def change(n):
    """Return a greedy list of coins from [50, 20, 10, 5, 1] summing to n. Time: O(n), Space: O(n)."""
    coins = [50, 20, 10, 5, 1]
    change = []
    while n > 0:
        for coin in coins:
            if coin <= n:
                n -= coin
                change.append(coin)
                break
    return change


print(change(25))
print(change(15))
print(change(45))
