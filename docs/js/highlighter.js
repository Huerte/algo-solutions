import { escapeHtml } from "./languages.js";

const KEYWORDS_BY_FAMILY = {
    hash: new Set([
        "and", "as", "assert", "async", "await", "break", "class", "continue",
        "def", "del", "do", "elif", "else", "end", "elsif", "except", "False",
        "false", "finally", "fn", "for", "from", "func", "global", "if",
        "import", "in", "is", "lambda", "local", "match", "module", "nil",
        "None", "nonlocal", "not", "or", "pass", "proc", "raise", "require",
        "return", "self", "then", "True", "true", "try", "unless", "until",
        "use", "when", "while", "with", "yield", "case", "defmodule", "defp"
    ]),
    js: new Set([
        "async", "await", "break", "case", "catch", "class", "const", "continue",
        "default", "delete", "do", "else", "export", "extends", "false",
        "finally", "for", "function", "if", "import", "in", "instanceof", "let",
        "new", "null", "of", "return", "static", "super", "switch", "this",
        "throw", "true", "try", "typeof", "undefined", "var", "void", "while",
        "interface", "type", "readonly", "implements", "Record"
    ]),
    clike: new Set([
        "auto", "break", "case", "catch", "class", "const", "continue", "default",
        "delete", "do", "else", "enum", "explicit", "export", "extern", "false",
        "final", "finally", "fn", "for", "friend", "fun", "if", "impl",
        "implements", "import", "in", "inline", "interface", "let", "match",
        "mut", "namespace", "new", "nullptr", "null", "operator", "override",
        "package", "private", "protected", "pub", "public", "return", "static",
        "struct", "switch", "template", "this", "throw", "throws", "trait",
        "true", "try", "typedef", "typename", "using", "val", "var", "virtual",
        "while", "include", "define"
    ]),
    php: new Set([
        "abstract", "and", "array", "as", "break", "callable", "case", "catch",
        "class", "clone", "const", "continue", "declare", "default", "do",
        "echo", "else", "elseif", "empty", "extends", "false", "final",
        "finally", "fn", "for", "foreach", "function", "global", "if",
        "implements", "include", "instanceof", "interface", "isset", "match",
        "namespace", "new", "null", "or", "private", "protected", "public",
        "readonly", "require", "return", "static", "switch", "throw", "trait",
        "true", "try", "unset", "use", "var", "while", "xor"
    ]),
    go: new Set([
        "break", "case", "chan", "const", "continue", "default", "defer", "else",
        "fallthrough", "false", "for", "func", "go", "goto", "if", "import",
        "interface", "map", "nil", "package", "range", "return", "select",
        "struct", "switch", "true", "type", "var", "make", "len", "append"
    ]),
    dash: new Set([
        "and", "begin", "case", "class", "data", "default", "deriving", "do",
        "else", "elseif", "end", "false", "for", "forall", "from", "function",
        "if", "import", "in", "infix", "infixl", "infixr", "instance", "let",
        "local", "module", "newtype", "not", "of", "or", "otherwise", "qualified",
        "repeat", "return", "select", "then", "true", "type", "until", "where",
        "while", "True", "False"
    ]),
};

const TYPES = new Set([
    "int", "long", "float", "double", "char", "bool", "boolean", "void",
    "string", "String", "str", "list", "dict", "set", "tuple", "vector",
    "unordered_map", "Deque", "ArrayDeque", "List", "Map", "Set", "Int",
    "number", "rune", "byte", "size_t", "uint", "usize", "i32", "i64",
    "u32", "u64", "f64", "Solution"
]);

const HASH_LANGUAGES = new Set([
    "python", "ruby", "elixir", "r", "perl", "bash", "sh", "powershell",
    "nim", "julia", "crystal", "coffeescript", "gdscript"
]);
const DASH_LANGUAGES = new Set(["haskell", "lua", "sql", "elm", "ada"]);
const PERCENT_LANGUAGES = new Set(["erlang", "prolog", "matlab"]);
const SEMI_LANGUAGES = new Set(["clojure", "lisp", "scheme", "racket", "assembly"]);

/** The line comment of a known language, or "" when it is not listed here. */
export function knownCommentPrefix(language) {
    if (HASH_LANGUAGES.has(language)) return "#";
    if (DASH_LANGUAGES.has(language)) return "--";
    if (PERCENT_LANGUAGES.has(language)) return "%";
    if (SEMI_LANGUAGES.has(language)) return ";";
    return "";
}

function inferCommentPrefixFromCode(code, language) {
    if (language === "php") return "php";
    const known = knownCommentPrefix(language);
    if (known) return known;
    if (KEYWORDS_BY_FAMILY.clike && ["c", "cpp", "java", "javascript", "typescript", "go", "rust", "kotlin", "swift", "csharp", "dart", "scala", "zig"].includes(language)) {
        return "//";
    }
    const firstComment = String(code || "").split(/\r?\n/).slice(0, 10).find((l) => /^\s*(#|\/\/|--|;|%)/.test(l));
    if (firstComment) {
        const m = /^\s*(#|\/\/|--|;|%)/.exec(firstComment);
        if (m) return m[1];
    }
    return "//";
}

function getFamily(language, commentPrefix) {
    if (language === "javascript" || language === "typescript") return "js";
    if (language === "php") return "php";
    if (language === "go") return "go";
    if (commentPrefix === "#" || HASH_LANGUAGES.has(language)) return "hash";
    if (commentPrefix === "--" || DASH_LANGUAGES.has(language)) return "dash";
    return "clike";
}

function getLineCommentRegex(commentPrefix) {
    if (commentPrefix === "#") return /^#.*$/;
    if (commentPrefix === "--") return /^--.*$/;
    if (commentPrefix === "%") return /^%.*$/;
    if (commentPrefix === ";") return /^;.*$/;
    if (commentPrefix === "php") return /^(?:\/\/|#).*$/;
    return /^\/\/.*$/;
}

function highlightLine(line, family, lineCommentRe, state) {
    const keywords = KEYWORDS_BY_FAMILY[family] || KEYWORDS_BY_FAMILY.clike;
    let out = "";
    let i = 0;

    while (i < line.length) {
        if (state.inBlockComment) {
            const endIdx = line.indexOf("*/", i);
            if (endIdx === -1) {
                out += `<span class="tok-comment">${escapeHtml(line.slice(i))}</span>`;
                return out;
            }
            out += `<span class="tok-comment">${escapeHtml(line.slice(i, endIdx + 2))}</span>`;
            state.inBlockComment = false;
            i = endIdx + 2;
            continue;
        }

        const rest = line.slice(i);
        if (rest.startsWith("/*")) {
            const endIdx = rest.indexOf("*/", 2);
            if (endIdx === -1) {
                out += `<span class="tok-comment">${escapeHtml(rest)}</span>`;
                state.inBlockComment = true;
                return out;
            }
            out += `<span class="tok-comment">${escapeHtml(rest.slice(0, endIdx + 2))}</span>`;
            i += endIdx + 2;
            continue;
        }

        const lcMatch = lineCommentRe.exec(rest);
        if (lcMatch) {
            out += `<span class="tok-comment">${escapeHtml(lcMatch[0])}</span>`;
            return out;
        }

        const ch = line[i];
        if (ch === '"' || ch === "'" || ch === "`") {
            let j = i + 1;
            while (j < line.length) {
                if (line[j] === "\\") {
                    j += 2;
                    continue;
                }
                if (line[j] === ch) {
                    j += 1;
                    break;
                }
                j += 1;
            }
            out += `<span class="tok-string">${escapeHtml(line.slice(i, j))}</span>`;
            i = j;
            continue;
        }

        const numMatch = /^(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?)/.exec(rest);
        if (numMatch && (i === 0 || !/[A-Za-z0-9_$]/.test(line[i - 1]))) {
            out += `<span class="tok-number">${escapeHtml(numMatch[0])}</span>`;
            i += numMatch[0].length;
            continue;
        }

        const idMatch = /^[A-Za-z_][A-Za-z0-9_]*/.exec(rest);
        if (idMatch) {
            const word = idMatch[0];
            if (keywords.has(word)) {
                out += `<span class="tok-keyword">${escapeHtml(word)}</span>`;
            } else if (TYPES.has(word)) {
                out += `<span class="tok-type">${escapeHtml(word)}</span>`;
            } else {
                out += escapeHtml(word);
            }
            i += word.length;
            continue;
        }

        out += escapeHtml(ch);
        i += 1;
    }

    return out;
}

export function renderHighlightedCode(code, language) {
    const commentPrefix = inferCommentPrefixFromCode(code, language);
    const family = getFamily(language, commentPrefix);
    const lineCommentRe = getLineCommentRegex(commentPrefix);
    const lines = String(code ?? "").split(/\r?\n/);
    const state = { inBlockComment: false };
    const rows = lines.map((line, idx) => {
        const rendered = highlightLine(line, family, lineCommentRe, state) || " ";
        return `<tr><td class="code-ln">${idx + 1}</td><td class="code-line">${rendered}</td></tr>`;
    }).join("");
    return `<table class="code-table" aria-label="Source code"><tbody>${rows}</tbody></table>`;
}
