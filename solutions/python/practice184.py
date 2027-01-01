# Problem: Range Sum of BST
# Source: https://leetcode.com/problems/range-sum-of-bst/
# Difficulty: Easy
# Note: Calculates the sum of all BST node values within the inclusive range [low, high] using BFS traversal.
from collections import deque
class Solution(object):
    def rangeSumBST(self, root, low, high):
        """Return the sum of all BST node values within the inclusive range [low, high].

        Time: O(n), Space: O(n), where n is the number of nodes in the tree.
        """
        queue = deque([root])
        res = []
        while queue:
            node = queue.popleft()
            res.append(node.val)

            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
            
        return sum(num for num in res if num >= low and num <= high)
