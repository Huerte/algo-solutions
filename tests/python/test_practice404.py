import io
import os
import runpy
import unittest
from unittest.mock import patch

SOLUTION_PATH = os.path.join(os.path.dirname(__file__), "..", "..", "solutions", "python", "practice404.py")


def run(*inputs):
    with patch("builtins.input", side_effect=list(inputs)), patch("sys.stdout", new_callable=io.StringIO) as buf:
        runpy.run_path(SOLUTION_PATH, run_name="__main__")
    return buf.getvalue().strip()


class ShortestEscapePathTest(unittest.TestCase):
    def test_direct_exit(self):
        self.assertEqual(run("1 2", "SE"), "1")

    def test_path_with_turns(self):
        self.assertEqual(run("3 3", "S..", "##.", "E.."), "6")

    def test_takes_the_shorter_route(self):
        self.assertEqual(run("3 3", "S..", ".#.", "..E"), "4")

    def test_walled_off_exit(self):
        self.assertEqual(run("1 4", "S.#E"), "NO PATH FOUND")


if __name__ == "__main__":
    unittest.main()

