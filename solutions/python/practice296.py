# Problem: Designer PDF Viewer
# Source: https://www.hackerrank.com/challenges/designer-pdf-viewer/problem
# Difficulty: Easy
# Note: Calculates the highlighted area using the tallest letter in the word multiplied by the word's length.
def designerPdfViewer(h, word):
    """Return the highlighted area: the tallest letter height times the word length."""
    alp = dict(zip([chr(i) for i in range(97, 123)], h))
    return len(word) * alp[max(word, key=lambda x: alp[x])]
