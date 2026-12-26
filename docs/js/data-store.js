import { REPO_RAW_BASE } from "./languages.js";

const DIFFICULTIES = ["Easy", "Medium", "Hard", "Unspecified"];
const FALLBACK_TOPIC = "General";

function slugify(title) {
    return String(title || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function countBy(groups, getValues) {
    const counts = new Map();
    for (const group of groups) {
        for (const value of getValues(group)) counts.set(value, (counts.get(value) || 0) + 1);
    }
    return Array.from(counts, ([value, count]) => ({ value, count }))
        .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));
}

/** Every readable version of a problem: each language's main solution, then community ones. */
function listVersions(solutions) {
    return solutions.flatMap((sol) => [
        { ...sol, author: "", mainPath: sol.path },
        ...sol.community.map((item) => ({
            ...sol,
            ...item,
            note: item.note || "",
            mainPath: sol.path,
        })),
    ]);
}

export class SolutionStore {
    constructor() {
        this.problems = [];
        this.codePromise = null;
    }

    async loadIndex() {
        const res = await fetch("data.json");
        if (!res.ok) throw new Error(`Failed to load solution index (${res.status})`);
        const raw = await res.json();
        if (!Array.isArray(raw)) throw new Error("Invalid solution index format");

        const solutions = raw.map((item) => ({
            ...item,
            topics: (item.topics || []).filter((topic) => topic !== FALLBACK_TOPIC),
            platform: item.platform || "Unspecified",
            difficulty: DIFFICULTIES.includes(item.difficulty) ? item.difficulty : "Unspecified",
            difficultyLabel: item.difficultyLabel || "",
            note: item.note || "",
            community: Array.isArray(item.community) ? item.community : [],
        }));
        this.problems = this.groupByProblem(solutions);
    }

    /** One entry per problem: the same source page, or the same title on another platform. */
    groupByProblem(solutions) {
        const groups = new Map();
        const keyByTitle = new Map();
        const aliases = new Map();

        for (const sol of solutions) {
            const slug = slugify(sol.problem);
            let key = sol.problemKey || `title:${slug}`;
            key = aliases.get(key) || key;
            if (!groups.has(key) && keyByTitle.has(slug)) {
                // Later solutions with this source belong here too, even under another title.
                aliases.set(key, keyByTitle.get(slug));
                key = keyByTitle.get(slug);
            }
            if (!groups.has(key)) groups.set(key, []);
            if (!keyByTitle.has(slug)) keyByTitle.set(slug, key);
            groups.get(key).push(sol);
        }

        return Array.from(groups, ([id, members]) => {
            const rated = members.find((s) => s.difficulty !== "Unspecified");
            const sourced = members.find((s) => s.source) || members[0];
            const versions = listVersions(members);
            return {
                id,
                title: members.reduce((best, s) => (s.problem.length < best.length ? s.problem : best), members[0].problem),
                source: sourced.source,
                platform: sourced.platform,
                platforms: [...new Set(members.map((s) => s.platform))],
                difficulty: rated ? rated.difficulty : "Unspecified",
                difficultyLabel: rated ? rated.difficultyLabel : "",
                topics: [...new Set(members.flatMap((s) => s.topics))],
                languages: [...new Set(members.map((s) => s.language))].sort(),
                solutions: members,
                versions,
                hasTest: members.some((s) => s.hasTest),
                hasCommunity: versions.length > members.length,
                averageLines: members.reduce((sum, s) => sum + (s.lines || 0), 0) / members.length,
                searchText: [
                    members.map((s) => `${s.problem} ${s.filename} ${s.language} ${s.note}`).join(" "),
                    members.map((s) => `${s.platform} ${s.difficultyLabel} ${s.topics.join(" ")}`).join(" "),
                ].join(" ").toLowerCase(),
            };
        });
    }

    findByPath(path) {
        for (const problem of this.problems) {
            const version = problem.versions.find((v) => v.path === path);
            if (version) return { problem, version };
        }
        return null;
    }

    async getCode(path) {
        this.codePromise ||= fetch("code.json").then((res) => (res.ok ? res.json() : {})).catch(() => ({}));
        const bundle = await this.codePromise;
        if (!Object.hasOwn(bundle, path)) {
            const res = await fetch(`${REPO_RAW_BASE}/${path.split("/").map(encodeURIComponent).join("/")}`);
            if (!res.ok) throw new Error(`Unable to load ${path}`);
            bundle[path] = await res.text();
        }
        return bundle[path];
    }

    languageCounts() {
        return countBy(this.problems, (p) => p.languages);
    }

    topicCounts() {
        return countBy(this.problems, (p) => p.topics);
    }

    platformCounts() {
        return countBy(this.problems, (p) => p.platforms);
    }

    difficultyCounts() {
        const counts = new Map(countBy(this.problems, (p) => [p.difficulty]).map((c) => [c.value, c.count]));
        return DIFFICULTIES.filter((d) => counts.has(d)).map((value) => ({ value, count: counts.get(value) }));
    }

    filter(state, solved) {
        const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
        const overlaps = (selected, values) => !selected.length || selected.some((v) => values.includes(v));
        const topicMatch = (p) => (state.topicMode === "all"
            ? state.topics.every((t) => p.topics.includes(t))
            : overlaps(state.topics, p.topics));

        return this.problems
            .filter((p) => words.every((word) => p.searchText.includes(word))
                && overlaps(state.languages, p.languages)
                && overlaps(state.platforms, p.platforms)
                && overlaps(state.difficulties, [p.difficulty])
                && topicMatch(p)
                && (!state.status || solved.has(p.id) === (state.status === "solved"))
                && (!state.flags.includes("multi") || p.languages.length > 1)
                && (!state.flags.includes("tested") || p.hasTest)
                && (!state.flags.includes("community") || p.hasCommunity)
                && (!state.flags.includes("sourced") || p.source))
            .sort(this.comparator(state.sort));
    }

    comparator(sort) {
        const byTitle = (a, b) => a.title.localeCompare(b.title);
        const rank = (p, unknown) => (p.difficulty === "Unspecified" ? unknown : DIFFICULTIES.indexOf(p.difficulty));
        const orders = {
            alpha: () => 0,
            easiest: (a, b) => rank(a, 9) - rank(b, 9),
            hardest: (a, b) => rank(b, -1) - rank(a, -1),
            "lines-asc": (a, b) => a.averageLines - b.averageLines,
            "lines-desc": (a, b) => b.averageLines - a.averageLines,
            multi: (a, b) => b.languages.length - a.languages.length,
        };
        const primary = orders[sort] || orders.multi;
        return (a, b) => primary(a, b) || byTitle(a, b);
    }
}
