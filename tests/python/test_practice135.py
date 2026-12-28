import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "solutions", "python"))

from practice135 import remove_duplicates  # noqa: E402


class RemoveDuplicatesTest(unittest.TestCase):
    def check(self, nums, expected):
        k = remove_duplicates(nums)
        self.assertEqual(k, len(expected))
        self.assertEqual(nums[:k], expected)

    def test_examples(self):
        self.check([1, 1, 2], [1, 2])
        self.check([0, 0, 1, 1, 1, 2, 2, 3, 3, 4], [0, 1, 2, 3, 4])

    def test_negative_and_repeated(self):
        self.check([-3, -3, -1, 0, 0], [-3, -1, 0])
        self.check([5, 5, 5], [5])

    def test_empty(self):
        self.check([], [])


if __name__ == "__main__":
    unittest.main()
