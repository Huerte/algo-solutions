# Algorithm Solutions - GitHub Pages

A static site for browsing algorithm solutions and comparing them across languages. It has no build step.

## Features

- One entry per problem, with every language and community solution on the same page
- Search (`/` shortcut) and filters for topic, language, difficulty, platform, and status, all kept in the URL
- Solved checkmarks, stored only in the visitor's browser
- Side-by-side comparison of any two versions
- A test page for Python, JavaScript, and TypeScript: write a solution, run the repository's own test in the browser, and submit it on GitHub
- A GitHub Codespaces link with every language installed, for the rest

## How to Update the Solution Index

The index (`docs/data.json`) and code bundle (`docs/code.json`) are generated from files under `solutions/` and `tests/`. Community solutions are listed in the index, but their code is loaded from GitHub only when someone opens one.

### Automatic Method

The GitHub Actions workflow regenerates `docs/data.json` and `docs/code.json` when files under `solutions/` change on `main`.

### Manual Method

From the repository root, run the PowerShell wrapper:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\generate-index.ps1
```

On Linux or macOS, run the Python generator:

```bash
python3 .github/scripts/generate-index.py
```

## Topic and Note Metadata

Add `Problem`, `Source`, and `Topics` or `Note` headers at the top of each solution file:

```python
# Problem: Two Sum
# Source: https://leetcode.com/problems/two-sum/
# Topics: Arrays, Hash Table, Two Pointers
```

```javascript
// Problem: Valid Parentheses
// Source: https://leetcode.com/problems/valid-parentheses/
// Note: Use an array as a stack to match each closing bracket
```

## File Structure

```text
docs/
├── index.html            Problem list
├── problem.html          One problem and its code
├── try.html              Write, test, and submit a solution
├── css/
│   ├── base.css          Colours, header, shared controls
│   ├── index.css
│   ├── problem.css
│   └── try.css
├── js/
│   ├── index-page.js     Problem list behaviour
│   ├── problem-page.js   Problem page behaviour
│   ├── data-store.js     Loads, groups, filters, and sorts problems
│   ├── community.js      Starter code, submit checks, and GitHub links
│   ├── try-page.js       Test page behaviour
│   ├── test-worker.js    Runs a test away from the page, so it can be stopped
│   ├── python-runner.js  Python tests, using Pyodide
│   ├── js-runner.js      JavaScript and TypeScript tests, using Sucrase
│   ├── progress.js       Solved checkmarks
│   ├── url-state.js      Filters in the URL
│   ├── popover.js
│   ├── highlighter.js
│   ├── languages.js
│   ├── shared.js
│   └── icons.js
├── data.json             Generated, do not edit
└── code.json             Generated, do not edit
```

**Site URL:** https://huerte.github.io/algo-solutions/
