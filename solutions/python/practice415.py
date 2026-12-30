# Problem: Character Frequency Counter
# Source: Practice problem
# Difficulty: Easy
# Note: Counts case-insensitive non-space character frequencies using Counter.



from collections import Counter


def character_frequencies(text):
    """Return sorted (character, count) pairs for non-space characters in text, case-insensitively. Time: O(n log n), Space: O(n)."""
    frequencies = Counter(character for character in sorted(text.lower()) if character != " ")
    return [(character, count) for character, count in frequencies.items()]


if __name__ == "__main__":
    text = input()

    for character, count in character_frequencies(text):
        print(character, count, sep=": ")
