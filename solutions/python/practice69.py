# Problem: String Jump Decoder
# Source: Unknown (custom string decoding problem — extract characters at even indices)
# Difficulty: Easy
# Topic: Strings
# Note: Decodes string by extracting characters at even indices
# 
# Description:
# Given a string where even-indexed characters are letters and odd-indexed characters are digits,
# decode the string by taking characters at even indices.
# 
# Status: ✅ SOLVED

def string_jump_decoder(s):
    """Return the string formed by the characters at even indices."""
    if not s:
        return ""
    return s[::2]
