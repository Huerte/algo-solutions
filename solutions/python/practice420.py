# Problem: Remove the parentheses
# Source: https://www.codewars.com/kata/5f7c38eb54307c002a2b8cc8
# Difficulty: 6 kyu
# Note: Removes parenthesized text, including nested groups.
# Status: Done


def remove_parentheses(st):
    """Return st with all text inside parentheses removed, including nested groups. Time: O(n), Space: O(n)."""
    result = []
    depth = 0

    for char in st:
        if char == "(":
            depth += 1
        elif char == ")":
            if depth > 0:
                depth -= 1
        elif depth == 0:
            result.append(char)

    return "".join(result)
