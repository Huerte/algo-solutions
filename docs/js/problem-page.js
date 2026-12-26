import { SolutionStore } from "./data-store.js";
import { renderHighlightedCode } from "./highlighter.js";
import { ICONS } from "./icons.js";
import { BROWSER_LANGUAGES, codespacesUrl, communityFolder, communityUrl, startCommand, tryHref } from "./community.js";
import { escapeHtml, getLanguageLabel, isSafeHttpUrl, repoFileUrl } from "./languages.js";
import { loadSolved, setSolved } from "./progress.js";
import { difficultyHtml, updateRepoLinks } from "./shared.js";

// More languages than this no longer fit on one row of tabs.
const MAX_LANGUAGE_TABS = 5;

const workspace = document.getElementById("workspace");
const store = new SolutionStore();
let problem = null;
let active = null;
let other = null;
let isComparing = false;

const versionName = (v) => (v.author ? `${v.author}'s solution` : "Main solution");
/** Two main solutions can share a language when the problem exists on two platforms. */
const languageName = (v) => {
    const label = getLanguageLabel(v.language);
    const isShared = problem.solutions.some((s) => s.language === v.language && s.path !== v.mainPath);
    return isShared ? `${label} (${v.mainPath.split("/").pop().replace(/\.[^.]+$/, "")})` : label;
};
const siblingsOf = (mainPath) => problem.versions.filter((v) => v.mainPath === mainPath);
const findVersion = (path) => problem.versions.find((v) => v.path === path);

/** Return to the filtered list the reader came from, when there is one. */
function backHref() {
    try {
        const from = new URL(document.referrer);
        const home = new URL("./", window.location.href);
        if (from.origin === home.origin && [home.pathname, `${home.pathname}index.html`].includes(from.pathname)) return from.href;
    } catch {
        // No referrer.
    }
    return "./";
}
const BACK_HREF = backHref();

function detailsHtml() {
    const source = isSafeHttpUrl(active.source) ? active : problem;
    const platform = source.platform === "Unspecified" ? "the original site" : source.platform;
    const siblings = siblingsOf(active.mainPath);
    const main = findVersion(active.mainPath);
    const canTryHere = BROWSER_LANGUAGES.has(active.language) && Boolean(main.testPath);

    return `
        <section class="panel details">
            <a class="back" href="${escapeHtml(BACK_HREF)}">${ICONS.back} All problems</a>
            <h1>${escapeHtml(problem.title)}</h1>
            <p class="meta">
                ${difficultyHtml(problem)}
                ${isSafeHttpUrl(source.source) ? `<a href="${escapeHtml(source.source)}" target="_blank" rel="noopener noreferrer">Read it on ${escapeHtml(platform)} ${ICONS.external}</a>` : ""}
            </p>
            ${problem.topics.length ? `<p class="tags">${problem.topics.map((t) => `<a href="./?topics=${encodeURIComponent(t)}">${escapeHtml(t)}</a>`).join("")}</p>` : ""}
            <label class="option solved-toggle"><input type="checkbox" class="solved-box" id="solvedBox" ${loadSolved().has(problem.id) ? "checked" : ""}> I solved this</label>

            ${active.note ? `<h2>How it works</h2><p>${escapeHtml(active.note)}</p>` : ""}

            ${siblings.length > 1 ? `
                <h2>${escapeHtml(getLanguageLabel(active.language))} solutions <span class="count">${siblings.length}</span></h2>
                <ul class="versions">${siblings.map((v) => `
                    <li><button type="button" data-open="${escapeHtml(v.path)}" aria-pressed="${v.path === active.path}">
                        <span class="version-name" title="${escapeHtml(versionName(v))}">${escapeHtml(versionName(v))}</span><span class="count">${v.lines} lines</span>
                    </button></li>`).join("")}
                </ul>` : ""}

            <h2>Solve it your way</h2>
            <p>Add your own ${escapeHtml(getLanguageLabel(active.language))} solution. It doesn't have to beat this one. ${main.hasTest ? "The existing test checks it for you." : "This one has no test yet, so your pull request needs to add one."}</p>
            <p>${canTryHere
        ? `<a class="primary-btn" href="${escapeHtml(tryHref(active.mainPath))}">Write and test it here</a>`
        : `<a class="primary-btn" href="${escapeHtml(codespacesUrl())}" target="_blank" rel="noopener noreferrer">Write and test in Codespaces</a>`}</p>
            <details class="more-ways" ${canTryHere ? "" : "open"}>
                <summary>${canTryHere ? "Other ways to add it" : "How Codespaces works"}</summary>
                <p>${canTryHere ? `<a href="${escapeHtml(codespacesUrl())}" target="_blank" rel="noopener noreferrer">GitHub Codespaces</a> opens` : "Codespaces opens"} a full editor in your browser with ${escapeHtml(getLanguageLabel(active.language))} installed. It is free up to a monthly limit. Run this there to create your file:</p>
                <p class="command"><code>${escapeHtml(startCommand(active.mainPath))}</code> <button type="button" data-copy-text="${escapeHtml(startCommand(active.mainPath))}">${ICONS.copy} <span aria-live="polite">Copy</span></button></p>
                <p>Then test it with <code>python scripts/my_solution.py test</code>.</p>
                <p>Already tested it somewhere else? <a href="${escapeHtml(communityUrl(active.mainPath, active.language))}" target="_blank" rel="noopener noreferrer">Add the file on GitHub</a>.</p>
            </details>
            <p class="hint">Saved in <code>${escapeHtml(communityFolder(active.mainPath))}/</code>, named after your GitHub username. <a href="${escapeHtml(repoFileUrl("CONTRIBUTING.md"))}#2-add-your-own-solution-to-an-existing-problem" target="_blank" rel="noopener noreferrer">Read the rules</a></p>
            <p class="hint">Using a language that isn't here yet? <a href="${escapeHtml(repoFileUrl("CONTRIBUTING.md"))}#1-how-to-name-and-place-a-solution-file" target="_blank" rel="noopener noreferrer">Add it as a new solution</a>.</p>
        </section>`;
}

function paneHtml(slot, version) {
    let picker;
    if (isComparing) {
        picker = `<select data-slot="${slot}" aria-label="${slot === "active" ? "Left" : "Right"} solution">${problem.solutions.map((s) => `<optgroup label="${escapeHtml(languageName({ ...s, mainPath: s.path }))}">${siblingsOf(s.path).map((v) => `<option value="${escapeHtml(v.path)}" ${v.path === version.path ? "selected" : ""}>${escapeHtml(languageName(v))}${v.author ? ` by ${escapeHtml(v.author)}` : ""}</option>`).join("")}</optgroup>`).join("")}</select>`;
    } else if (problem.solutions.length > MAX_LANGUAGE_TABS) {
        picker = `<select data-slot="language" aria-label="Language">${problem.versions.filter((v) => !v.author).map((v) => `<option value="${escapeHtml(v.path)}" ${v.path === version.mainPath ? "selected" : ""}>${escapeHtml(languageName(v))}</option>`).join("")}</select>
            <span class="count">${problem.languages.length} languages</span>`;
    } else {
        picker = `<div class="tabs" role="group" aria-label="Language">${problem.versions.filter((v) => !v.author).map((s) => `<button type="button" data-open="${escapeHtml(s.path)}" aria-pressed="${s.path === version.mainPath}">${escapeHtml(languageName(s))}</button>`).join("")}</div>`;
    }
    const compare = slot === "active" && problem.versions.length > 1
        ? `<button type="button" data-compare aria-pressed="${isComparing}">${ICONS.split} ${isComparing ? "Stop comparing" : "Compare"}</button>`
        : "";
    const test = version.testPath
        ? `<a href="${escapeHtml(repoFileUrl(version.testPath))}" target="_blank" rel="noopener noreferrer">Test</a>`
        : "";

    return `
        <section class="panel code-panel" aria-label="${escapeHtml(getLanguageLabel(version.language))} code">
            <div class="code-bar">
                ${picker}
                <div class="code-actions">
                    ${compare}${test}
                    <a href="${escapeHtml(repoFileUrl(version.path))}" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <button type="button" data-copy="${escapeHtml(version.path)}">${ICONS.copy} <span aria-live="polite">Copy</span></button>
                </div>
            </div>
            <div class="code-scroll" data-code="${slot}" tabindex="0" role="region" aria-label="Source code"></div>
        </section>`;
}

async function fillCode(slot, version) {
    const target = workspace.querySelector(`[data-code="${slot}"]`);
    try {
        const code = await store.getCode(version.path);
        // The reader may have switched versions while this one was loading.
        if (target.isConnected) target.innerHTML = renderHighlightedCode(code, version.language);
    } catch (error) {
        console.error(error);
        if (target.isConnected) target.innerHTML = `<p class="message">The code did not load. <a href="${escapeHtml(repoFileUrl(version.path))}">Open it on GitHub</a>.</p>`;
    }
}

function render() {
    workspace.classList.toggle("is-comparing", isComparing);
    workspace.innerHTML = isComparing
        ? paneHtml("active", active) + paneHtml("other", other)
        : detailsHtml() + paneHtml("active", active);
    fillCode("active", active);
    const current = workspace.querySelector('.versions [aria-pressed="true"]');
    if (current) current.closest("ul").scrollTop = current.offsetTop - 40;
    if (isComparing) fillCode("other", other);
}

function open(path) {
    active = findVersion(path);
    const url = new URL(window.location.href);
    url.search = new URLSearchParams({ file: path });
    window.history.replaceState(null, "", url);
    render();
}

async function copy(button) {
    const label = button.querySelector("span");
    try {
        await navigator.clipboard.writeText(button.dataset.copyText || await store.getCode(button.dataset.copy));
        label.textContent = "Copied";
    } catch {
        label.textContent = "Copy failed";
    }
    setTimeout(() => { label.textContent = "Copy"; }, 1600);
}

function bindEvents() {
    workspace.addEventListener("click", (e) => {
        const button = e.target.closest("button");
        if (!button) return;
        if (button.dataset.open) {
            const { open: path } = button.dataset;
            open(path);
            workspace.querySelector(`[data-open="${CSS.escape(path)}"]`)?.focus();
        } else if (button.dataset.copy || button.dataset.copyText) {
            copy(button);
        } else if ("compare" in button.dataset) {
            isComparing = !isComparing;
            other = problem.versions.find((v) => v.language !== active.language)
                || problem.versions.find((v) => v.path !== active.path);
            render();
            workspace.querySelector("[data-compare]").focus();
        }
    });
    workspace.addEventListener("change", (e) => {
        if (e.target.id === "solvedBox") {
            setSolved(problem.id, e.target.checked);
        } else if (["active", "language"].includes(e.target.dataset.slot)) {
            const { slot } = e.target.dataset;
            open(e.target.value);
            workspace.querySelector(`[data-slot="${slot}"]`).focus();
        } else if (e.target.dataset.slot === "other") {
            other = findVersion(e.target.value);
            render();
            workspace.querySelector('[data-slot="other"]').focus();
        }
    });
}

async function init() {
    updateRepoLinks();
    try {
        await store.loadIndex();
    } catch (error) {
        console.error(error);
        workspace.innerHTML = `<p class="message">This problem did not load. Refresh the page to try again.</p>`;
        return;
    }
    const params = new URLSearchParams(window.location.search);
    const found = store.findByPath(params.get("file") || params.get("open") || "");
    if (!found) {
        workspace.innerHTML = `<p class="message">This solution was moved or removed. <a href="./">Browse all problems</a>.</p>`;
        return;
    }
    problem = found.problem;
    active = found.version;
    document.title = `${problem.title} | algo-solutions`;
    bindEvents();
    render();
}

init();
