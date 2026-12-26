import {
    communityFolder, editUrl, findProblems, newFileUrl, normalizeCode, starterCode,
} from "./community.js";
import { SolutionStore } from "./data-store.js";
import { ICONS } from "./icons.js";
import { escapeHtml, getLanguageLabel, repoFileUrl } from "./languages.js";
import { problemHref, updateRepoLinks } from "./shared.js";

const USERNAME_KEY = "algo-solutions:username";

const workspace = document.getElementById("workspace");
const store = new SolutionStore();
const $ = (id) => document.getElementById(id);

let solution;
let problem;
let mainCode = "";
let testCode = "";
let starter = "";
// Point out what is missing only once the reader has tried to submit.
let hasTried = false;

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
                <li>Click <strong>Submit on GitHub</strong>. GitHub opens with your file filled in. Commit it and open the pull request there.</li>
                <li>${testCode ? "The pull request runs the test for you. If it fails, edit your file there and it runs again." : "This problem has no test yet, so add one to your pull request. The checks run it for you."}</li>
            </ol>
            <label class="field">Your GitHub username
                <input id="username" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="39" value="${escapeHtml(storage.get(USERNAME_KEY) || "")}">
            </label>
            <p class="hint">Saved as <code id="target"></code></p>
            <button type="button" class="primary-btn" id="submitBtn">Submit on GitHub</button>
            <ul class="problems-found" id="problems" aria-live="polite"></ul>
            <p class="status" id="status" role="status"></p>
            ${testCode ? `<details class="test-source"><summary>See the test your code has to pass</summary><pre tabindex="0">${escapeHtml(testCode)}</pre></details>` : ""}
        </section>
        <section class="panel code-panel" aria-label="Your solution">
            <div class="code-bar">
                <span>${escapeHtml(label)}</span>
                <div class="code-actions">
                    <button type="button" id="resetBtn">Start over</button>
                </div>
            </div>
            <textarea class="editor" id="editor" aria-label="Your code" aria-describedby="editorHint" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off"></textarea>
            <p class="visually-hidden" id="editorHint">Tab adds an indent. Press Escape and then Tab to leave the editor.</p>
        </section>`;
    $("editor").value = storage.get(draftKey()) || starter;
}

function targetPath() {
    const name = $("username").value.trim() || "your-github-username";
    return `${communityFolder(solution.path)}/${name}.${solution.path.split(".").pop()}`;
}

function refresh() {
    $("target").textContent = targetPath();
    const problems = hasTried
        ? findProblems({ code: $("editor").value, username: $("username").value.trim(), language: solution.language, mainCode, starter })
        : [];
    $("problems").innerHTML = problems.map((text) => `<li>${escapeHtml(text)}</li>`).join("");
    return problems;
}

function submit() {
    const username = $("username").value.trim();
    const code = normalizeCode($("editor").value);
    hasTried = true;
    $("status").textContent = "";
    if (refresh().length) return;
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
        () => { $("status").textContent = `${reason} Your code is copied. Paste it there, replacing everything in the file.`; },
        () => { $("status").textContent = `${reason} Copy all your code from the editor and paste it there.`; },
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
        }
        isLeaving = e.key === "Escape" || (isLeaving && e.key === "Shift");
    });
    editor.addEventListener("input", () => {
        storage.set(draftKey(), editor.value);
        refresh();
    });
    $("username").addEventListener("input", refresh);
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
        [mainCode, testCode] = await Promise.all([
            store.getCode(solution.path),
            solution.testPath ? store.getCode(solution.testPath) : "",
        ]);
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
