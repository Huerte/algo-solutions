#include <cassert>
#include <vector>
#include "../../solutions/cpp/practice14.cpp"

int main() {
    Solution solution;
    assert(solution.dailyTemperatures({}).empty());
    assert(solution.dailyTemperatures({75}) == std::vector<int>{0});
    assert((solution.dailyTemperatures({73, 74, 75, 71, 69, 72, 76, 73}) ==
            std::vector<int>{1, 1, 4, 2, 1, 1, 0, 0}));
    assert((solution.dailyTemperatures({70, 70, 68, 71}) ==
            std::vector<int>{3, 2, 1, 0}));
    assert((solution.dailyTemperatures({75, 74, 74, 70}) ==
            std::vector<int>{0, 0, 0, 0}));
}
