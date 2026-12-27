# Problem: Vowel and Consonant Counter
# Source: Unknown (custom/unlinked problem — counts vowels and consonants across n input lines and prints the product)
# Difficulty: Easy
# Topic: Strings, Loops
# Note: Reads n lines of text, counts total vowels and lowercase ASCII consonants, prints running totals per line, and finally prints their product.
n = int(input()) # "àç_èç_è_(-'(çè_-çàà)ç_è(_-v çè- çàè_-ponctuation"
v, c = 0, 0
for i in range(n):
    text = input().lower()
    v += len([c for c in text if c in 'aeiou' and c.isalpha()])
    c += len([c for c in text if c not in 'aeiou' and 97 <= ord(c) < 123])
    print(v)
    print(c)
print(v * c)
