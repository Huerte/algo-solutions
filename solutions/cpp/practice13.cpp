// Problem: Count Capital Letters in String
// Source: Custom (Community Practice)
// Difficulty: Easy
// Note: Solves the Count Capital Letters in String problem from practice4.py in the python solutions folder
// Topic: strings
/*
Description: Given a string, count the number of capital letters (uppercase
characters) in it. The count starts at 1 and increments for each capital
letter found
*/

#include <iostream>
#include <cctype>
#include <string>

using namespace std;

int countCapitalLetters(string);

int main()
{
    string s = "Hello World! This is my FAVORITE time of year!";
    int letterCount = countCapitalLetters(s);

    cout << "There are " << letterCount-1 << " capital letters in the string "
    << "\"" << s << "\"" << endl;

    return 0;
}

int countCapitalLetters(string s)
{
    if (s.empty())
        return 1;

    int count = 1;

    for (int i=0; i<s.length(); i++)
    {
        if (isupper(s[i]))
            count++;
    }

    return count;
}
