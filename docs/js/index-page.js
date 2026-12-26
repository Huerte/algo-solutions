import { SolutionStore } from "./data-store.js";
import { ICONS } from "./icons.js";
import { escapeHtml, getLanguageLabel, isSafeHttpUrl } from "./languages.js";
import { bindPopover } from "./popover.js";
import { loadSolved, setSolved } from "./progress.js";
import { difficultyHtml, problemHref, updateRepoLinks } from "./shared.js";
import { readStateFromUrl, writeStateToUrl } from "./url-state.js";

const PAGE_SIZE = 50;
const VISIBLE_LANGUAGES = 3;
const SORTS = [
    ["multi", "Most languages"],
    ["alpha", "Title, A to Z"],
    ["easiest", "Easiest first"],
    ["hardest", "Hardest first"],
    ["lines-asc", "Shortest code"],
    ["lines-desc", "Longest code"],
];
const STATUSES = [["", "All"], ["todo", "To do"], ["solved", "Solved"]];
const FLAGS = [
    ["multi", "Solved in 2+ languages"],
    ["community", "Has community solutions"],
    ["tested", "Has a test"],
    ["sourced", "Links to the problem"],
];
const LIST_FILTERS = ["languages", "topics", "platforms", "difficulties", "flags"];

const $ = (id) => document.getElementById(id);
const store = new SolutionStore();
let state = readStateFromUrl();
let solved = loadSolved();
let results = [];

const labelFor = (options, value) => options.find(([v]) => v === value)?.[1] || value;

function update(changes, { push = false, resetPage = true } = {}) {
    Object.assign(state, resetPage ? { page: 1 } : {}, changes);
    writeStateToUrl(state, { push });
    render();
}

function toggle(key, value) {
    const current = state[key];
    update({ [key]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value] });
}

function clearFilters() {
    update({ query: "", languages: [], topics: [], topicMode: "any", platforms: [], difficulties: [], flags: [], status: "" });
    $("searchInput").value = "";
}

function renderTopics() {
    $("topicList").innerHTML = store.topicCounts().map(({ value, count }) => `
        <button type="button" class="topic" data-topic="${escapeHtml(value)}" aria-pressed="${state.topics.includes(value)}">
            ${escapeHtml(value)} <span class="count">${count}</span>
        </button>`).join("");
}

function renderLanguages() {
    const pill = (value, label, pressed) => `<button type="button" class="pill" data-language="${escapeHtml(value)}" aria-pressed="${pressed}">${escapeHtml(label)}</button>`;
    $("languageList").innerHTML = pill("", "All languages", !state.languages.length)
        + store.languageCounts().map(({ value }) => pill(value, getLanguageLabel(value), state.languages.includes(value))).join("");
}

function optionHtml(type, name, value, label, checked, count) {
    return `<label class="option"><input type="${type}" name="${name}" value="${escapeHtml(value)}" ${checked ? "checked" : ""}><span>${escapeHtml(label)}</span>${count === undefined ? "" : `<span class="count">${count}</span>`}</label>`;
}

function renderPanels() {
    $("sortPanel").innerHTML = `<fieldset><legend>Sort by</legend>${SORTS.map(([value, label]) => optionHtml("radio", "sort", value, label, state.sort === value)).join("")}</fieldset>`;

    const counted = (key, counts) => counts.map(({ value, count }) => optionHtml("checkbox", key, value, value, state[key].includes(value), count)).join("");
    $("filterPanel").innerHTML = `
        <fieldset><legend>Status</legend>${STATUSES.map(([value, label]) => optionHtml("radio", "status", value, label, state.status === value)).join("")}</fieldset>
        <fieldset><legend>Difficulty</legend>${counted("difficulties", store.difficultyCounts())}</fieldset>
        <fieldset><legend>Platform</legend>${counted("platforms", store.platformCounts())}</fieldset>
        <fieldset><legend>Only show</legend>${FLAGS.map(([value, label]) => optionHtml("checkbox", "flags", value, label, state.flags.includes(value))).join("")}</fieldset>
        <fieldset><legend>With several topics</legend>${optionHtml("radio", "topicMode", "any", "Match any topic", state.topicMode === "any")}${optionHtml("radio", "topicMode", "all", "Match every topic", state.topicMode === "all")}</fieldset>`;
}

/** Reflect state in the panels without rebuilding them, so keyboard focus is kept. */
function syncPanels() {
    document.querySelectorAll("#sortPanel input, #filterPanel input").forEach((input) => {
        const current = state[input.name];
        input.checked = Array.isArray(current) ? current.includes(input.value) : current === input.value;
    });
    document.querySelectorAll("[data-topic]").forEach((el) => el.setAttribute("aria-pressed", state.topics.includes(el.dataset.topic)));
    document.querySelectorAll("[data-language]").forEach((el) => {
        const { language } = el.dataset;
        el.setAttribute("aria-pressed", language ? state.languages.includes(language) : !state.languages.length);
    });
    const inPanel = state.difficulties.length + state.platforms.length + state.flags.length + (state.status ? 1 : 0);
    $("filterBtn").classList.toggle("is-active", inPanel > 0);
    $("sortBtn").classList.toggle("is-active", state.sort !== "multi");
}

function renderActiveFilters() {
    const labels = {
        languages: getLanguageLabel,
        flags: (value) => labelFor(FLAGS, value),
    };
    const chips = LIST_FILTERS.flatMap((key) => state[key].map((value) => [key, value, (labels[key] || String)(value)]));
    if (state.status) chips.push(["status", "", labelFor(STATUSES, state.status)]);

    const bar = $("activeFilters");
    bar.hidden = !chips.length && !state.query;
    bar.innerHTML = `<span>${results.length} ${results.length === 1 ? "match" : "matches"}</span>`
        + chips.map(([key, value, label]) => `<button type="button" class="chip" data-remove="${key}" data-value="${escapeHtml(value)}" aria-label="Remove filter: ${escapeHtml(label)}">${escapeHtml(label)} ${ICONS.close}</button>`).join("")
        + `<button type="button" class="text-btn" data-clear>Clear all</button>`;
}

function rowHtml(problem) {
    const mainFor = (language) => problem.solutions.find((s) => s.language === language);
    // With a language filter on, the title should open that language's solution.
    const preferred = state.languages.map(mainFor).find(Boolean) || problem.solutions[0];
    const shown = problem.languages.slice(0, VISIBLE_LANGUAGES);
    const hidden = problem.languages.slice(VISIBLE_LANGUAGES);
    const languages = shown.map((l) => `<a href="${escapeHtml(problemHref(mainFor(l).path))}">${escapeHtml(getLanguageLabel(l))}</a>`).join(", ")
        + (hidden.length ? ` <span title="${escapeHtml(hidden.map(getLanguageLabel).join(", "))}">+${hidden.length}</span>` : "");
    const platform = problem.platform === "Unspecified" ? "" : problem.platform;
    const source = isSafeHttpUrl(problem.source)
        ? `<a href="${escapeHtml(problem.source)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(`${problem.title} on ${platform}`)}">${escapeHtml(platform)}</a>`
        : escapeHtml(platform);

    return `
        <li class="problem">
            <input type="checkbox" class="solved-box" data-solved="${escapeHtml(problem.id)}" aria-label="Mark ${escapeHtml(problem.title)} as solved" ${solved.has(problem.id) ? "checked" : ""}>
            <a class="problem-title" href="${escapeHtml(problemHref(preferred.path))}">${escapeHtml(problem.title)}</a>
            <span class="problem-languages">${languages}</span>
            <span class="problem-source">${source}</span>
            ${difficultyHtml(problem, { short: true })}
        </li>`;
}

function renderList() {
    const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
    state.page = Math.min(state.page, pages);
    const start = (state.page - 1) * PAGE_SIZE;

    $("problemList").innerHTML = results.length
        ? results.slice(start, start + PAGE_SIZE).map(rowHtml).join("")
        : `<li class="message">No problems match. <button type="button" class="text-btn" data-clear>Clear all filters</button></li>`;

    const nav = $("pagination");
    nav.hidden = pages === 1;
    if (pages === 1) return;
    const pageBtn = (page, label, disabled) => `<button type="button" data-page="${page}" ${page === state.page && label === page ? 'aria-current="page"' : ""} ${disabled ? "disabled" : ""}>${label}</button>`;
    nav.innerHTML = pageBtn(state.page - 1, "Previous", state.page === 1)
        + Array.from({ length: pages }, (_, i) => pageBtn(i + 1, i + 1)).join("")
        + pageBtn(state.page + 1, "Next", state.page === pages);
}

function renderProgress() {
    const count = store.problems.filter((p) => solved.has(p.id)).length;
    $("progress").innerHTML = `<strong>${count}</strong>/${store.problems.length} solved`;
}

function render() {
    results = store.filter(state, solved);
    renderActiveFilters();
    renderList();
    renderProgress();
    syncPanels();
    $("randomBtn").disabled = !results.length;
    $("resultStatus").textContent = `${results.length} problems`;
}

function bindTopicsToggle() {
    const list = $("topicList");
    const button = $("topicsToggle");
    button.addEventListener("click", () => {
        const expanded = list.classList.toggle("is-expanded");
        button.textContent = expanded ? "Collapse" : "Expand";
        button.setAttribute("aria-expanded", String(expanded));
    });
    // A topic picked in a shared link must be visible.
    if (state.topics.length) button.click();
}

function bindEvents() {
    $("searchInput").addEventListener("input", (e) => update({ query: e.target.value }));
    $("topicList").addEventListener("click", (e) => {
        const button = e.target.closest("[data-topic]");
        if (button) toggle("topics", button.dataset.topic);
    });
    $("languageList").addEventListener("click", (e) => {
        const button = e.target.closest("[data-language]");
        if (!button) return;
        if (button.dataset.language) toggle("languages", button.dataset.language);
        else update({ languages: [] });
    });
    for (const id of ["sortPanel", "filterPanel"]) {
        $(id).addEventListener("change", ({ target }) => {
            if (target.type === "radio") update({ [target.name]: target.value });
            else toggle(target.name, target.value);
        });
    }
    $("activeFilters").addEventListener("click", (e) => {
        const chip = e.target.closest("[data-remove]");
        if (!chip) return;
        if (chip.dataset.remove === "status") update({ status: "" });
        else toggle(chip.dataset.remove, chip.dataset.value);
    });
    $("problemList").addEventListener("change", (e) => {
        const id = e.target.dataset.solved;
        if (!id) return;
        solved = setSolved(id, e.target.checked);
        // Leave the row in place even when a status filter no longer matches it, so a slip can be undone.
        renderProgress();
    });
    $("pagination").addEventListener("click", (e) => {
        const button = e.target.closest("[data-page]");
        if (!button) return;
        update({ page: Number(button.dataset.page) }, { push: true, resetPage: false });
        $("problemList").scrollIntoView();
    });
    $("randomBtn").addEventListener("click", () => {
        const pick = results[Math.floor(Math.random() * results.length)];
        window.location.href = problemHref(pick.solutions[0].path);
    });
    document.addEventListener("click", (e) => {
        if (e.target.closest("[data-clear]")) clearFilters();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.target.closest("input, textarea, select")) {
            e.preventDefault();
            $("searchInput").focus();
        }
    });
    window.addEventListener("popstate", () => {
        state = readStateFromUrl();
        $("searchInput").value = state.query;
        render();
    });
    // Coming back from a problem page can restore this page from memory with old checkmarks.
    window.addEventListener("pageshow", (e) => {
        if (!e.persisted) return;
        solved = loadSolved();
        render();
    });
    bindPopover($("sortBtn"), $("sortPanel"));
    bindPopover($("filterBtn"), $("filterPanel"));
}

async function init() {
    updateRepoLinks();
    try {
        await store.loadIndex();
    } catch (error) {
        console.error(error);
        $("problemList").innerHTML = `<li class="message">The problem list did not load. Refresh the page to try again.</li>`;
        return;
    }
    $("heading").textContent = `Browse ${store.problems.length} solved problems in ${store.languageCounts().length} languages`;
    $("searchInput").value = state.query;
    renderTopics();
    renderLanguages();
    renderPanels();
    bindTopicsToggle();
    bindEvents();
    render();
}

init();
