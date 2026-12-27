# Support FAQ and troubleshooting

This guide helps contributors and readers get support, answers common questions, and lists first checks when a solution, test, or index update does not behave as expected.

## Getting support

Read the README, CONTRIBUTING.md, and TOPICS.md first, then search existing issues and pull requests. For a problem report, include the problem name or slug, the language, the file path, the command you ran, the expected result, and the actual result. Add a small failing input when a solution returns the wrong answer.

For a new solution proposal, check whether the problem already exists in `solutions` or the generated indexes before opening a pull request.

## FAQ

### Can anyone contribute a solution?

Yes. The project welcomes new solutions and contributions. Follow CONTRIBUTING.md for folder layout, naming, tests, and review expectations.

### Where do solutions and tests live?

Solutions live under `solutions`, tests under `tests`, documentation under `docs`, and helper tooling under `scripts`. Keep a solution and its tests consistent with nearby examples.

### How are indexes updated?

Use the scripts documented in the README and CONTRIBUTING.md. Do not hand-edit generated index files unless the contribution guide says to.

### What should a good solution include?

A clear implementation, tests that cover normal and edge cases, and notes on time and space complexity where that helps readers compare approaches.

## Troubleshooting

### A test fails for one solution

Run only that test first, confirm the input and expected output, and check edge cases such as empty input, duplicates, large values, and already sorted data. Note whether the failure also happens on a clean checkout.

### The index does not include my solution

Confirm the solution is in the expected folder with the expected naming, then run the documented index generation script and review the diff.

### A solution is too slow

State the input size, current complexity, and where time is spent. Try a smaller benchmark that still shows the slowdown, and avoid micro-optimisations that make the solution harder to learn from.

### CI fails but local tests pass

Check the first CI error, language version, and file paths. Case sensitivity and missing generated files are common causes when a change works locally but fails in CI.

### My pull request duplicates an existing solution

Search by problem slug, title, and topic. If a solution exists, consider improving its tests or explanation instead of adding a near-duplicate file.
