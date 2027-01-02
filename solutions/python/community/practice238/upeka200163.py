# Problem: Monkey Typing
# Source: https://py.checkio.org/mission/monkey-typing/
# Difficulty: Elementary+
# Topic: Strings, Sets
# Note: Concise generator-based approach checking each distinct lowercase target word against the lowercased text directly without an extra dictionary or nested word-splitting loop.
# Time Complexity: O(n * m) where n is text length and m is the number of words
# Space Complexity: O(n) for the lowercased text copy


def count_words(text: str, words: set) -> int:
    """Count distinct words from `words` that appear as substrings in `text`, ignoring case."""
    lowered_text = text.lower()
    unique_words = {word.lower() for word in words}
    return sum(1 for word in unique_words if word in lowered_text)


if __name__ == "__main__":
    assert count_words("How aresjfhdskfhskd you?", {"how", "are", "you", "hello"}) == 3
    assert count_words("Bananas, give me bananas!!!", {"banana", "bananas"}) == 2
    assert count_words("Lorem ipsum dolor sit amet", {"sum", "hamlet", "infinity", "anything"}) == 1
    assert count_words("", {"a", "b"}) == 0
    print("All test cases passed!")
