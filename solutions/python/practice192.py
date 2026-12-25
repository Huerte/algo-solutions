# Problem: Ho Ho Ho with Functions!
# Source: https://www.codewars.com/kata/52af1f150fcae8d33d0009bc
# Difficulty: 6 kyu
# Note: Uses a function with a default argument and nested function calls to generate repeated "Ho" greetings.
def ho(x = None):
    """Return 'Ho!' or prepend 'Ho ' to a nested call's greeting."""
    if not x:
        return "Ho!"
    return "Ho " + x

print(ho())             # Ho!
print(ho(ho(ho())))     # Ho Ho Ho!
print(ho(ho(ho(ho())))) # Ho Ho Ho Ho!
