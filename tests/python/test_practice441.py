import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "solutions", "python"))

from practice441 import digit_sum  # noqa: E402


class DigitSumTest(unittest.TestCase):
    def test_multiple_rounds(self):
        self.assertEqual(digit_sum("11111222223", 3), "135")

    def test_zeros_are_kept(self):
        self.assertEqual(digit_sum("00000000", 3), "000")

    def test_already_short(self):
        self.assertEqual(digit_sum("12", 3), "12")


if __name__ == "__main__":
    unittest.main()
