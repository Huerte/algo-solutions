import { knownCommentPrefix } from "./highlighter.js";
import { REPO_ROOT_URL } from "./languages.js";

// Must match PLACEHOLDER_AUTHOR in scripts/solution_files.py, which CI rejects.
const PLACEHOLDER_AUTHOR = "your-github-username";
const NOTE_PLACEHOLDER = "<explain how your solution works>";
// GitHub rejects very long URLs.
const MAX_URL_LENGTH = 7500;
const USERNAME = /^[a-z0-9](?:[a-z0-9-]{0,38})$/i;

// Languages whose function lines can be copied as they are. Others start from the comments alone.
const SKELETON_LANGUAGES = new Set(["python", "javascript", "typescript", "php"]);

function buildDraft(mainPath, language, extra = []) {
    // OCaml only has block comments.
    const isBlock = language === "ocaml";
    const prefix = isBlock ? " *" : knownCommentPrefix(language) || "//";
    const lines = [
        `${prefix} Note: ${NOTE_PLACEHOLDER}`,
        prefix,
        `${prefix} Write your own solution below.`,
        `${prefix} Keep the same function or class names as ${mainPath}`,
        ...extra.map((line) => `${prefix} ${line}`),
        ...(isBlock ? [" *)"] : []),
        "",
        "",
    ];
    if (isBlock) lines.unshift("(*");
    // PHP comments only count after the opening tag.
    if (language === "php") lines.unshift("<?php");
    return lines.join("\n");
}

/** Empty versions of the functions and classes the test calls. */
function skeleton(language, mainCode, testCode) {
    if (!SKELETON_LANGUAGES.has(language) || !testCode) return "";
    const isUsed = (name) => new RegExp(`\\b${name.replace(/\$/g, "\\$")}\\b`).test(testCode);
    const lines = mainCode.replace(/^\uFEFF/, "").split(/\r?\n/);
    const parts = [];

    if (language === "python") {
        let inClass = false;
        for (const line of lines) {
            const top = /^(class|(?:async )?def)\s+(\w+).*:\s*(?:#.*)?$/.exec(line);
            const method = /^\s+def\s+(\w+)\s*\(.*:\s*(?:#.*)?$/.exec(line);
            if (top) {
                inClass = top[1] === "class" && isUsed(top[2]);
                if (inClass) parts.push(line);
                else if (top[1] !== "class" && isUsed(top[2])) parts.push(`${line}\n    pass\n`);
            } else if (/^\S/.test(line)) {
                inClass = false;
            } else if (inClass && method && /^(?: {4}|\t)def/.test(line) && (method[1] === "__init__" || isUsed(method[1]))) {
                parts.push(`${line}\n${/^\s+/.exec(line)[0].repeat(2)}pass\n`);
            }
        }
        // A class whose methods were not recognised still needs a body.
        return [...new Set(parts)].map((part, i, all) => (part.startsWith("class") && !/^\s/.test(all[i + 1] || "") ? `${part}\n    pass\n` : part)).join("\n");
    }

    for (const line of lines) {
        const named = /^(?:export\s+)?(?:async\s+)?function\s*\*?\s*([\w$]+).*\{\s*$/.exec(line);
        const assigned = /^(?:export\s+)?(?:const|let|var)\s+([\w$]+)\s*=.*(?:=>|function).*\{\s*$/.exec(line);
        const name = (named || assigned)?.[1];
        if (name && isUsed(name)) parts.push(`${line}\n  \n}${assigned ? ";" : ""}\n`);
        else if (/^module\.exports\s*=.*;?\s*$/.test(line) && !/\{\s*$/.test(line)) parts.push(`${line}\n`);
    }
    return parts.join("\n");
}

/** What the editor opens with. */
export function starterCode({ mainPath, language, mainCode, testCode }) {
    const body = skeleton(language, mainCode, testCode);
    const isScript = !body && testCode && SKELETON_LANGUAGES.has(language);
    const extra = !isScript ? [] : ["The test runs your whole file and checks what it prints, so read the test first."];
    return buildDraft(mainPath, language, extra) + body;
}

/** One final newline and no Windows line endings, so every editor saves the same file. */
export function normalizeCode(code) {
    return `${code.replace(/\r\n?/g, "\n").trimEnd()}\n`;
}

export function isUsername(value) {
    return USERNAME.test(value) && value.toLowerCase() !== PLACEHOLDER_AUTHOR;
}

function codeOnly(code, language) {
    const line = knownCommentPrefix(language) || "//";
    const prefixes = line === "//" ? ["//", "/*", "* ", "*/"] : [line];
    return code.replace(/^\uFEFF/, "").split(/\r?\n/)
        .filter((text) => !prefixes.some((prefix) => text.trim().startsWith(prefix)))
        .join("").replace(/\s+/g, "");
}

/** What the header check would reject, in the reader's words. */
export function findProblems({ code, username, language, mainCode, starter }) {
    const note = new RegExp(`^\\s*(?://|#|--|\\*|/\\*+)\\s*Note\\s*:\\s*(.*?)\\s*(?:\\*/)?\\s*$`, "i");
    const notes = code.split(/\r?\n/).slice(0, 30).map((line) => note.exec(line)?.[1]).filter(Boolean);
    return [
        !notes.some((text) => !text.startsWith("<")) && "Explain your approach in the Note: line at the top.",
        codeOnly(code, language) === codeOnly(starter, language) && "Write your solution in the editor.",
        codeOnly(code, language) === codeOnly(mainCode, language) && "This is the same code as the main solution. Write your own.",
        !isUsername(username) && "Enter your GitHub username.",
    ].filter(Boolean);
}

/** Folder where community solutions for a main solution live. */
export function communityFolder(mainPath) {
    const [root, language, filename] = mainPath.split("/");
    return `${root}/${language}/community/${filename.replace(/\.[^.]+$/, "")}`;
}

/** GitHub's "new file" page, filled in, or null when the code does not fit in a link. GitHub forks for visitors who cannot push. */
export function newFileUrl(mainPath, username, code) {
    const params = new URLSearchParams({ filename: `${username}.${mainPath.split(".").pop()}`, value: code });
    const url = `${REPO_ROOT_URL}/new/main/${communityFolder(mainPath)}?${params}`;
    return url.length <= MAX_URL_LENGTH ? url : null;
}

export function editUrl(path) {
    return `${REPO_ROOT_URL}/edit/main/${path.split("/").map(encodeURIComponent).join("/")}`;
}

export function writeHref(mainPath) {
    return `write.html?file=${encodeURIComponent(mainPath)}`;
}
