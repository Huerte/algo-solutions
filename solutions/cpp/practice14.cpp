// Problem: Daily Temperatures
// Source: https://leetcode.com/problems/daily-temperatures/
// Difficulty: Medium
// Note: Keep unresolved days on a monotonic stack. Each day is pushed and popped at most once.

#include <cstddef>
#include <vector>

class Solution {
public:
    std::vector<int> dailyTemperatures(const std::vector<int>& temperatures) {
        std::vector<int> wait(temperatures.size(), 0);
        std::vector<std::size_t> pending;
        for (std::size_t day = 0; day < temperatures.size(); ++day) {
            while (!pending.empty() && temperatures[pending.back()] < temperatures[day]) {
                const auto earlier = pending.back();
                pending.pop_back();
                wait[earlier] = static_cast<int>(day - earlier);
            }
            pending.push_back(day);
        }
        return wait;
    }
};
