// Note: Iterate through the array starting at index 1 and accumulate the prefix sum by adding the previous element (result[i - 1]) to the current element (result[i]).

#include <vector>

std::vector<int> runningSum(const std::vector<int>& nums) {
    std::vector<int> result = nums;
    for (int i = 1; i < static_cast<int>(result.size()); ++i) {
        result[i] += result[i - 1];
    }
    return result;
}
