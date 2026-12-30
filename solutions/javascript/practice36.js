// Problem: Course Schedule
// Source: https://leetcode.com/problems/course-schedule/
// Difficulty: Medium
// Topic: Graph, Topological Sort
// Note: Translates solutions/python/practice426.py using DFS 3-color cycle detection. O(V + E) time, O(V + E) space.

/**
 * Returns true if all courses can be finished given prerequisite pairs [course, prereq].
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @returns {boolean}
 */
function canFinish(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  for (const [course, prereq] of prerequisites) {
    graph[prereq].push(course);
  }

  // 0 = unvisited, 1 = visiting (in stack), 2 = done
  const state = new Array(numCourses).fill(0);

  function hasCycle(node) {
    if (state[node] === 1) {
      return true;
    }
    if (state[node] === 2) {
      return false;
    }

    state[node] = 1;
    for (const neighbor of graph[node]) {
      if (hasCycle(neighbor)) {
        return true;
      }
    }
    state[node] = 2;
    return false;
  }

  for (let i = 0; i < numCourses; i++) {
    if (hasCycle(i)) {
      return false;
    }
  }

  return true;
}

module.exports = { canFinish };
