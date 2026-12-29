# Problem: Stressful Subject
# Source: https://py.checkio.org/en/mission/stressful-subject/
# Difficulty: Simple
# Topic: Strings
# Note: Checks caps, trailing !!!, and red-flag words.


def is_stressful(subj: str) -> bool:
    """Return True if subj is all caps, ends with '!!!', or contains a red-flag word after collapsing repeats. Time: O(n), Space: O(n)."""
    if subj.isupper():
        return True
    elif subj[-3:] == '!!!':
        return True
    else:
        reds = ["help", "asap", "urgent"]
        
        for word in subj.lower().split():
            temp = ""
            for c in word:
                if c.isalpha():
                    if temp and c == temp[-1]:
                        continue
                    temp += c
            print(temp)
            for code in reds:
                if code in temp:
                    return True
    return False

print(is_stressful("Hi"))           # False
print(is_stressful("I need HELP"))  # True
print(is_stressful("I neeed HLEP")) # False
