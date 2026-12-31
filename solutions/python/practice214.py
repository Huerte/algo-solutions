# Problem: Roman Numerals Decoder
# Source: https://www.codewars.com/kata/51b6249c4612257ac0000005
# Difficulty: 6 kyu
# Note: Decodes Roman numerals into integers using subtraction when a smaller value precedes a larger value.
def solution(roman : str) -> int:
    """Convert a Roman numeral string into its integer value.

    Time: O(n), where n is the length of roman
    Space: O(1)
    """
    
    romans = {
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000
    }

    result = 0
    i = 0
    while i < len(roman):
        if i + 1 < len(roman):
            if romans[roman[i]] < romans[roman[i + 1]]:
                result += romans[roman[i + 1]] - romans[roman[i]]
                i += 2
                continue
        result += romans[roman[i]]
        i += 1
    return result

print(solution('XXI'))      # 21
print(solution('I'))        # 1
print(solution('IV'))       # 4
print(solution('MMVIII'))   # 2008
print(solution('MDCLIXIV')) # 1663
