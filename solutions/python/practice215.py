# Problem: Title Case
# Source: https://www.codewars.com/kata/5202ef17a402dd033c000009
# Difficulty: 6 kyu
# Note: Converts a title to title case while keeping specified minor words lowercase, except for the first word.
def title_case(title, minor_words=''):
    """Convert a title to title case while keeping minor words lowercase except the first word.

    Time: O(n * m), where n and m are the word counts of title and minor_words
    Space: O(n + m)
    """
    result = []
    minors = [word.lower() for word in minor_words.split()]
    for i, word in enumerate(title.lower().split()):
        if word in minors and i > 0:
            result.append(word.lower())
        else:
            result.append(word.title())
            
    return ' '.join(result)

print(title_case("a clash of KINGS", "a an the of")) # "A Clash of Kings"
print(title_case("THE WIND IN THE WILLOWS", "The In")) # "The Wind in the Willows"
print(title_case("the quick brown fox")) # "The Quick Brown Fox"
