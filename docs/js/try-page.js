import {
    BROWSER_LANGUAGES, codespacesUrl, communityFolder, editUrl, findProblems, newFileUrl, normalizeCode, starterCode,
} from "./community.js";
import { SolutionStore } from "./data-store.js";
import { ICONS } from "./icons.js";
import { escapeHtml, getLanguageLabel, repoFileUrl } from "./languages.js";
import { problemHref, updateRepoLinks } from "./shared.js";

// The pull request check allows 30 seconds; a browser user should not wait that long for a loop that never ends.
const RUN_TIMEOUT_MS = 15000;
const LOAD_TIMEOUT_MS = 90000;
const USERNAME_KEY = "algo-solutions:username";

const workspace = document.getElementById("workspace");
const store = new SolutionStore();
const $ = (id) => document.getElementById(id);

let solution;
let problem;
let mainCode = "";
let testCode = "";
let starter = "";
let worker = null;
let timer = 0;
// The exact code that last passed, or that this browser cannot test.
let clearedCode = null;

const storage = {
    get(key) {
        try { return window.localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
        try { window.localStorage.setItem(key, value); } catch { /* Drafts are a convenience. */ }
    },
};
const draftKey = () => `algo-solutions:draft:${solution.path}`;

function render() {
    const label = getLanguageLabel(solution.language);
    workspace.innerHTML = `
        <section class="panel details">
            <a class="back" href="${escapeHtml(problemHref(solution.path))}">${ICONS.back} Back to the problem</a>
            <h1>${escapeHtml(problem.title)}</h1>
            <p class="meta">
                ${problem.source ? `<a href="${escapeHtml(problem.source)}" target="_blank" rel="noopener noreferrer">Read the problem ${ICONS.external}</a>` : ""}
            </p>
            <ol class="steps">
                <li>Explain your approach in the <code>Note:</code> line, then write your ${escapeHtml(label)} solution. Don't copy another one.</li>
                <li>Click <strong>Run test</strong>. It runs in your browser, so nothing is sent anywhere.</li>
                <li>Submit it. GitHub opens with your file filled in, and you confirm the pull request there.</li>
            </ol>
            <label class="field">Your GitHub username
                <input id="username" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="39" value="${escapeHtml(storage.get(USERNAME_KEY) || "")}">
            </label>
            <p class="hint">Saved as <code id="target"></code></p>
            <button type="button" class="primary-btn" id="submitBtn" disabled>Submit on GitHub</button>
            <ul class="problems-found" id="problems" aria-live="polite"></ul>
            <details class="test-source"><summary>See the test your code has to pass</summary><pre tabindex="0">${escapeHtml(testCode)}</pre></details>
            <p class="hint">Need a full editor? <a href="${escapeHtml(codespacesUrl())}" target="_blank" rel="noopener noreferrer">Open GitHub Codespaces</a></p>
        </section>
        <section class="panel code-panel" aria-label="Your solution">
            <div class="code-bar">
                <span>${escapeHtml(label)}</span>
                <div class="code-actions">
                    <button type="button" id="resetBtn">Start over</button>
                    <button type="button" class="run-btn" id="runBtn">Run test</button>
                </div>
            </div>
            <textarea class="editor" id="editor" aria-label="Your code" aria-describedby="editorHint" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off"></textarea>
            <p class="visually-hidden" id="editorHint">Tab adds an indent. Press Escape and then Tab to leave the editor.</p>
            <div class="result" id="result">
                <p class="result-status" id="resultStatus" role="status">Not tested yet</p>
                <pre id="resultOutput" tabindex="0" aria-label="Test output"></pre>
            </div>
        </section>`;
    $("editor").value = storage.get(draftKey()) || starter;
}

function showResult(status, title, output = "") {
    $("result").dataset.status = status;
    $("resultStatus").textContent = title;
    $("resultOutput").textContent = output;
}

function targetPath() {
    const name = $("username").value.trim() || "your-github-username";
    return `${communityFolder(solution.path)}/${name}.${solution.path.split(".").pop()}`;
}

function refresh() {
    const code = $("editor").value;
    $("target").textContent = targetPath();
    const isCleared = clearedCode !== null && code === clearedCode;
    const problems = isCleared ? findProblems({ code, username: $("username").value.trim(), language: solution.language, mainCode }) : [];
    $("problems").innerHTML = problems.map((text) => `<li>${escapeHtml(text)}</li>`).join("");
    $("submitBtn").disabled = !isCleared || problems.length > 0;
    $("submitBtn").title = isCleared ? "" : "Run the test first";
}

function stopRun({ keepWorker = false } = {}) {
    clearTimeout(timer);
    if (!keepWorker) {
        worker?.terminate();
        worker = null;
    }
    $("runBtn").textContent = "Run test";
    delete $("runBtn").dataset.running;
}

function run() {
    const code = $("editor").value;
    const isFirstPython = solution.language === "python" && !worker;
    showResult("running", isFirstPython ? "Loading Python. The first run takes longer..." : "Running the test...");
    $("runBtn").textContent = "Stop";
    $("runBtn").dataset.running = "true";

    const limit = (ms, title, output) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            stopRun();
            showResult("failed", title, output);
        }, ms);
    };
    const loadFailed = (detail) => {
        stopRun();
        showResult("failed", "The test tools did not load", `Check your connection and try again, or test in GitHub Codespaces.\n\n${detail}`);
    };
    limit(LOAD_TIMEOUT_MS, "The test tools did not load", "Check your connection and try again, or test in GitHub Codespaces.");

    worker ||= new Worker(new URL("./test-worker.js", import.meta.url), { type: "module" });
    worker.onerror = (event) => loadFailed(event.message || "");
    worker.onmessage = ({ data }) => {
        if (data.type === "running") {
            showResult("running", "Running the test...");
            limit(RUN_TIMEOUT_MS, `Stopped after ${RUN_TIMEOUT_MS / 1000} seconds`, "Your code may have a loop that never ends.");
            return;
        }
        if (data.type === "error") {
            loadFailed(data.message);
            return;
        }
        stopRun({ keepWorker: true });
        const titles = {
            passed: "Passed",
            failed: "Not passing yet",
            unsupported: "This one can't be tested in a browser. Use Codespaces, or submit and let the pull request test it.",
        };
        showResult(data.status, titles[data.status], data.output);
        clearedCode = data.status === "failed" ? null : code;
        refresh();
    };
    worker.postMessage({
        language: solution.language,
        solutionPath: solution.path,
        testPath: solution.testPath,
        code: normalizeCode(code),
        test: testCode,
    });
}

function submit() {
    const username = $("username").value.trim();
    const code = normalizeCode($("editor").value);
    storage.set(USERNAME_KEY, username);

    const existing = solution.community.find((item) => item.author.toLowerCase() === username.toLowerCase());
    const link = existing ? null : newFileUrl(solution.path, username, code);
    if (link) {
        window.open(link, "_blank", "noopener");
        return;
    }
    // Copy first and open in the same click, or the browser blocks the new tab.
    const copied = navigator.clipboard?.writeText(code) ?? Promise.reject(new Error("No clipboard"));
    window.open(existing ? editUrl(existing.path) : newFileUrl(solution.path, username, ""), "_blank", "noopener");
    const reason = existing ? "You already have a solution here, so GitHub opened that file." : "Your code is too long to send in a link, so GitHub opened an empty file.";
    copied.then(
        () => showResult("passed", "Your code is copied. Paste it on GitHub.", `${reason} Replace everything in it with what you copied.`),
        () => showResult("passed", "Copy your code and paste it on GitHub.", `${reason} Select all the code above, copy it, and paste it there.`),
    );
}

function insertText(editor, text) {
    // execCommand keeps the browser's undo history; setRangeText does not.
    if (!document.execCommand("insertText", false, text)) {
        editor.setRangeText(text, editor.selectionStart, editor.selectionEnd, "end");
        editor.dispatchEvent(new Event("input", { bubbles: true }));
    }
}

function bindEvents() {
    const editor = $("editor");
    let isLeaving = false;
    editor.addEventListener("keydown", (e) => {
        if (e.key === "Tab" && !e.shiftKey && !isLeaving) {
            e.preventDefault();
            insertText(editor, solution.language === "python" ? "    " : "  ");
        } else if (e.key === "Enter" && !e.isComposing && !e.ctrlKey && !e.metaKey) {
            const line = editor.value.slice(0, editor.selectionStart).split("\n").pop();
            e.preventDefault();
            const deeper = /[:{([]\s*$/.test(line) ? (solution.language === "python" ? "    " : "  ") : "";
            insertText(editor, `\n${/^\s*/.exec(line)[0]}${deeper}`);
        } else if (e.key === "Enter" && !e.isComposing) {
            e.preventDefault();
            if (!$("runBtn").dataset.running) run();
        }
        isLeaving = e.key === "Escape" || (isLeaving && e.key === "Shift");
    });
    editor.addEventListener("input", () => {
        storage.set(draftKey(), editor.value);
        refresh();
    });
    $("username").addEventListener("input", refresh);
    $("runBtn").addEventListener("click", () => {
        if ($("runBtn").dataset.running) {
            stopRun();
            showResult("", "Stopped");
        } else {
            run();
        }
    });
    $("resetBtn").addEventListener("click", () => {
        if (editor.value !== starter && !window.confirm("Delete your code and start over?")) return;
        editor.value = starter;
        storage.set(draftKey(), "");
        refresh();
    });
    $("submitBtn").addEventListener("click", submit);
}

async function init() {
    updateRepoLinks();
    try {
        await store.loadIndex();
        const found = store.findByPath(new URLSearchParams(window.location.search).get("file") || "");
        if (!found) {
            workspace.innerHTML = `<p class="message">This solution was moved or removed. <a href="./">Browse all problems</a>.</p>`;
            return;
        }
        problem = found.problem;
        solution = problem.solutions.find((s) => s.path === found.version.mainPath);
        if (!BROWSER_LANGUAGES.has(solution.language) || !solution.testPath) {
            window.location.replace(problemHref(solution.path));
            return;
        }
        [mainCode, testCode] = await Promise.all([store.getCode(solution.path), store.getCode(solution.testPath)]);
    } catch (error) {
        console.error(error);
        workspace.innerHTML = `<p class="message">This page did not load. Refresh it to try again, or <a href="${escapeHtml(repoFileUrl("CONTRIBUTING.md"))}">read how to add a solution on GitHub</a>.</p>`;
        return;
    }
    starter = starterCode({ mainPath: solution.path, language: solution.language, mainCode, testCode });
    document.title = `Solve ${problem.title} | algo-solutions`;
    render();
    bindEvents();
    refresh();
}

init();
