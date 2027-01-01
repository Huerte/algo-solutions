
// Note: Use a 26-element array to track which lowercase letters have already been visited while scanning the string from left to right. As soon as we encounter a letter that was marked true, we return it immediately.

#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    char repeatedCharacter(string s) {
        vector<bool> seen(26, false);

        for (char c : s) {
            if (seen[c - 'a']) {
                return c;
            }
            seen[c - 'a'] = true;
        }

        return ' ';
    }
};
