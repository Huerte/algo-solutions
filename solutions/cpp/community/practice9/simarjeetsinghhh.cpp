// Note: Start from the end of the string to avoid scanning earlier words. First skip any trailing spaces, then count non-space characters until encountering another space or reaching the beginning of the string.
//
// Write your own solution below.
// Keep the same function or class names as solutions/cpp/practice9.cpp

#include <string>

using namespace std;

class Solution {
public:
    int lengthOfLastWord(string s) {
        int i = static_cast<int>(s.length()) - 1;
        int length = 0;

        // Skip trailing spaces
        while (i >= 0 && s[i] == ' ') {
            --i;
        }

        // Count characters of the last word
        while (i >= 0 && s[i] != ' ') {
            ++length;
            --i;
        }

        return length;
    }
};
