// Note: Maintain a monotonic decreasing stack of day indices whose next warmer day has not been found yet. As we iterate through the temperatures, whenever the current day is warmer than the day at the top of the stack, pop that index and record the difference in days (currentIndex - prevIndex).

#include <stack>
#include <vector>

class Solution {
public:
    std::vector<int> dailyTemperatures(const std::vector<int>& temperatures) {
        int n = static_cast<int>(temperatures.size());
        std::vector<int> answer(n, 0);
        std::stack<int> waitingDays;

        for (int i = 0; i < n; ++i) {
            while (!waitingDays.empty() && temperatures[i] > temperatures[waitingDays.top()]) {
                int prevDay = waitingDays.top();
                waitingDays.pop();
                answer[prevDay] = i - prevDay;
            }
            waitingDays.push(i);
        }

        return answer;
    }
};
