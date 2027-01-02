# Note: Builds each pyramid row with a list comprehension, row i holding i ones, instead of nested loops.

def pyramid(n):
    """Return a pyramid of rows containing 1 to n ones."""
    return [[1] * (i + 1) for i in range(n)]



