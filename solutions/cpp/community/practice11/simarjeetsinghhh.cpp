// Note: Iterate through the array starting at index 1 and accumulate the prefix sum in place by adding the previous element (nums[i - 1]) to the current element (nums[i]).
//
// Write your own solution below.
// Keep the same function or class names as solutions/cpp/practice11.cpp
#include <vector>

using namespace std;

class Solution {
public:
    vector<int> runningSum(vector<int>& nums) {
        for (int i = 1; i < nums.size(); ++i) {
            nums[i] += nums[i - 1];
        }
        return nums;
    }
};
