const DEFAULT_SORT = "multi";

function parseList(raw) {
    return raw ? raw.split(",").map((s) => s.trim()).filter(Boolean) : [];
}

export function readStateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const page = Number.parseInt(params.get("page") || "1", 10);
    const flags = parseList(params.get("has"));
    // Links shared before the redesign used multi=1.
    if (params.get("multi") === "1" && !flags.includes("multi")) flags.push("multi");
    // Links shared while these were called improvements used has=improved.
    const old = flags.indexOf("improved");
    if (old !== -1) flags[old] = "community";
    const status = params.get("status");

    return {
        query: params.get("q") || "",
        languages: parseList(params.get("langs") || params.get("lang")),
        topics: parseList(params.get("topics") || params.get("topic")),
        topicMode: params.get("topicMode") === "all" ? "all" : "any",
        platforms: parseList(params.get("platforms") || params.get("platform")),
        difficulties: parseList(params.get("difficulties") || params.get("difficulty")),
        flags,
        status: status === "solved" || status === "todo" ? status : "",
        sort: params.get("sort") || DEFAULT_SORT,
        page: page > 0 ? page : 1,
    };
}

export function writeStateToUrl(state, { push = false } = {}) {
    const params = new URLSearchParams();
    const set = (key, value) => value && params.set(key, value);
    set("q", state.query);
    set("langs", state.languages.join(","));
    set("topics", state.topics.join(","));
    set("topicMode", state.topicMode === "all" && state.topics.length > 1 ? "all" : "");
    set("platforms", state.platforms.join(","));
    set("difficulties", state.difficulties.join(","));
    set("has", state.flags.join(","));
    set("status", state.status);
    set("sort", state.sort === DEFAULT_SORT ? "" : state.sort);
    set("page", state.page > 1 ? String(state.page) : "");

    const query = params.toString();
    const url = query ? `${window.location.pathname}?${query}` : window.location.pathname;
    window.history[push ? "pushState" : "replaceState"](null, "", url);
}
