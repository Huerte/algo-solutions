# Problem: Unique Morse Code Words
# Source: https://leetcode.com/problems/unique-morse-code-words/
# Difficulty: Easy
# Note: Translate each word to Morse and count distinct codes with a set
# Complexity: O(total letters) time and space

class Solution(object):
    def uniqueMorseRepresentations(self, words):
        """Count distinct Morse code transformations among the given words."""
        morse = [".-","-...","-.-.","-..",".","..-.","--.","....","..",".---","-.-",".-..","--","-.","---",".--.","--.-",".-.","...","-","..-","...-",".--","-..-","-.--","--.."]
        
        result = []
        for word in words:
            temp = ""
            for ltr in word.lower():
                temp += morse[ord(ltr) - 97]
            result.append(temp)
        return len(set(result))
