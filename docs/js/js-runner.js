/** Runs a repository JavaScript or TypeScript test without Node, on an in-memory copy of its files. */

/** The test needs something a browser cannot do, so its result says nothing about the solution. */
export class UnsupportedError extends Error {}

class AssertionError extends Error {
    constructor(message) {
        super(message);
        this.name = "AssertionError";
    }
}

class ExitSignal extends Error {
    constructor(code) {
        super(`Exited with code ${code}`);
        this.code = code;
    }
}

export function format(value) {
    if (typeof value === "string") return JSON.stringify(value);
    if (typeof value === "function") return `[Function ${value.name || "anonymous"}]`;
    if (typeof value === "bigint") return `${value}n`;
    if (Object.is(value, -0)) return "-0";
    if (value instanceof Error) return value.stack || String(value);
    if (value instanceof Map) return `Map ${format([...value])}`;
    if (value instanceof Set) return `Set ${format([...value])}`;
    if (Array.isArray(value)) return `[${value.map(format).join(", ")}]`;
    if (value && typeof value === "object") {
        try {
            return JSON.stringify(value);
        } catch {
            return "[Object]";
        }
    }
    return String(value);
}

function isDeepEqual(a, b, strict) {
    if (strict ? Object.is(a, b) : a == b || Object.is(a, b)) return true; // eslint-disable-line eqeqeq
    if (typeof a !== "object" || typeof b !== "object" || !a || !b) return false;
    if (strict && Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
    const same = (x, y) => isDeepEqual(x, y, strict);
    if (a instanceof Map && b instanceof Map) {
        return a.size === b.size && [...a].every(([key, value]) => b.has(key) && same(value, b.get(key)));
    }
    if (a instanceof Set && b instanceof Set) {
        const rest = [...b];
        return a.size === b.size && [...a].every((item) => {
            const at = rest.findIndex((other) => same(item, other));
            if (at >= 0) rest.splice(at, 1);
            return at >= 0;
        });
    }
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every((key) => Object.hasOwn(b, key) && same(a[key], b[key]));
}

function createAssert(isStrictModule) {
    const check = (passed, message, fallback) => {
        if (passed) return;
        if (message instanceof Error) throw message;
        throw new AssertionError(message === undefined ? fallback() : `${message}\n${fallback()}`);
    };
    const compare = (test, word) => (actual, expected, message) => check(
        test(actual, expected), message, () => `Expected ${word}${format(expected)}\nbut got ${format(actual)}`,
    );
    const ok = (value, message) => check(value, message, () => `Expected a truthy value but got ${format(value)}`);
    const matches = (error, expected) => {
        if (expected instanceof RegExp) return expected.test(String(error));
        if (typeof expected !== "function") {
            return !expected || typeof expected !== "object" || Object.entries(expected).every(([key, value]) => (
                value instanceof RegExp ? value.test(error?.[key]) : isDeepEqual(error?.[key], value, true)));
        }
        return expected.prototype !== undefined && error instanceof expected
            || !(expected === Error || Error.isPrototypeOf(expected)) && expected(error) === true;
    };

    const assert = (value, message) => ok(value, message);
    assert.ok = ok;
    assert.strictEqual = compare(Object.is, "");
    assert.notStrictEqual = compare((a, b) => !Object.is(a, b), "anything except ");
    assert.deepStrictEqual = compare((a, b) => isDeepEqual(a, b, true), "");
    assert.notDeepStrictEqual = compare((a, b) => !isDeepEqual(a, b, true), "anything except ");
    assert.equal = isStrictModule ? assert.strictEqual : compare((a, b) => a == b || Object.is(a, b), ""); // eslint-disable-line eqeqeq
    assert.notEqual = isStrictModule ? assert.notStrictEqual : compare((a, b) => a != b, "anything except "); // eslint-disable-line eqeqeq
    assert.deepEqual = isStrictModule ? assert.deepStrictEqual : compare((a, b) => isDeepEqual(a, b, false), "");
    assert.match = compare((text, pattern) => pattern.test(text), "text matching ");
    assert.fail = (message = "Failed") => check(false, message, () => "");
    assert.throws = (run, expected, message) => {
        let caught;
        try {
            run();
        } catch (error) {
            caught = { error };
        }
        check(caught, typeof expected === "string" ? expected : message, () => "Expected an error, but none was thrown");
        check(typeof expected === "string" || matches(caught.error, expected), message, () => `Got a different error: ${caught.error}`);
    };
    assert.doesNotThrow = (run) => run();
    assert.AssertionError = AssertionError;
    if (!isStrictModule) assert.strict = createAssert(true);
    else assert.strict = assert;
    assert.default = assert;
    return assert;
}

function normalize(path) {
    const parts = [];
    for (const part of path.split("/")) {
        if (part === "..") parts.pop();
        else if (part && part !== ".") parts.push(part);
    }
    return `/${parts.join("/")}`;
}

const pathModule = {
    sep: "/",
    join: (...parts) => normalize(parts.join("/")),
    resolve: (...parts) => normalize(parts.reduce((base, part) => (part.startsWith("/") ? part : `${base}/${part}`), "/")),
    dirname: (path) => normalize(path).replace(/\/[^/]*$/, "") || "/",
    basename: (path, suffix = "") => {
        const name = path.split("/").pop();
        return suffix && name.endsWith(suffix) ? name.slice(0, -suffix.length) : name;
    },
};
pathModule.default = pathModule;

/** One Node-like program: its own modules, output, and standard input. */
class Program {
    constructor(files, compile, input = "") {
        this.files = files;
        this.compile = compile;
        this.input = String(input);
        this.output = [];
        this.modules = new Map();
        const print = (...args) => this.write(`${args.map((arg) => (typeof arg === "string" ? arg : format(arg))).join(" ")}\n`);
        this.console = { log: print, info: print, warn: print, error: print, debug: print, table: print, assert() {}, time() {}, timeEnd() {} };
        this.process = {
            argv: ["node"],
            env: {},
            execPath: "node",
            platform: "linux",
            exitCode: 0,
            stdin: {},
            stdout: { write: (text) => this.write(text) },
            stderr: { write: (text) => this.write(text) },
            exit: (code = 0) => { throw new ExitSignal(code); },
            on() {},
        };
    }

    write(text) {
        this.output.push(String(text));
        return true;
    }

    read(path) {
        const found = this.files[normalize(path)];
        if (found === undefined) throw new Error(`Cannot find file '${path}'`);
        return found;
    }

    builtin(name) {
        const fs = {
            readFileSync: (path) => (path === 0 || path === "/dev/stdin" ? this.input : this.read(path)),
            existsSync: (path) => normalize(path) in this.files,
        };
        const runFile = (command, args, options = {}) => {
            if (command !== "node") throw new UnsupportedError(`This test starts another program (${command}).`);
            const child = new Program(this.files, this.compile, options.input);
            child.main(args.find((arg) => !arg.startsWith("-")));
            return child.output.join("");
        };
        const readline = {
            // Input is known up front, so every line can be delivered at once.
            createInterface: () => {
                const lines = this.input.split(/\r?\n/);
                if (lines.at(-1) === "") lines.pop();
                const rl = {
                    question: (prompt, ...rest) => {
                        this.write(prompt);
                        if (lines.length) rest.at(-1)(lines.shift());
                    },
                    on: (event, callback) => {
                        if (event === "line") lines.splice(0).forEach((line) => callback(line));
                        if (event === "close") callback();
                        return rl;
                    },
                    close() {},
                    setPrompt() {},
                    prompt() {},
                };
                return rl;
            },
        };
        const modules = {
            assert: () => createAssert(false),
            "assert/strict": () => createAssert(true),
            path: () => pathModule,
            fs: () => ({ ...fs, default: fs }),
            child_process: () => ({ execFileSync: runFile, default: { execFileSync: runFile } }),
            readline: () => ({ ...readline, default: readline }),
            process: () => this.process,
        };
        if (!Object.hasOwn(modules, name)) throw new UnsupportedError(`This code uses the Node module '${name}'.`);
        return modules[name]();
    }

    load(path) {
        const resolved = ["", ".js", ".ts"].map((ext) => normalize(path) + ext).find((name) => name in this.files);
        if (!resolved) throw new Error(`Cannot find module '${path}'`);
        if (this.modules.has(resolved)) return this.modules.get(resolved).exports;

        const module = { exports: {} };
        this.modules.set(resolved, module);
        const dir = pathModule.dirname(resolved);
        const requireFrom = (name) => (/^[./]/.test(name)
            ? this.load(name.startsWith("/") ? name : `${dir}/${name}`)
            : this.builtin(name.replace(/^node:/, "")));
        requireFrom.main = module;
        const code = this.compile(this.read(resolved).replace(/^\uFEFF/, ""), resolved);
        const run = new Function("require", "module", "exports", "__dirname", "__filename", "process", "console", `${code}\n//# sourceURL=${resolved.slice(1)}`);
        run.call(module.exports, requireFrom, module, module.exports, dir, resolved, this.process, this.console);
        return module.exports;
    }

    /** Run a file the way `node file` would, and fail when it exits with an error code. */
    main(path) {
        let code = 0;
        try {
            this.load(path);
            code = this.process.exitCode;
        } catch (error) {
            if (!(error instanceof ExitSignal)) throw error;
            code = error.code;
        }
        if (code) throw new Error(`${this.output.join("")}Exited with code ${code}`);
    }
}

/**
 * @param {{solutionPath: string, testPath: string, code: string, test: string}} job
 * @param {(code: string, path: string) => string} compile Turns a file into a CommonJS script.
 * @returns {Promise<{status: "passed" | "failed" | "unsupported", output: string}>}
 */
export async function runJsTest({ solutionPath, testPath, code, test }, compile) {
    const program = new Program({ [`/${solutionPath}`]: code, [`/${testPath}`]: test }, compile);
    let late;
    const onRejection = (event) => {
        event.preventDefault?.();
        late ||= event.reason ?? event;
    };
    globalThis.addEventListener?.("unhandledrejection", onRejection);
    try {
        program.main(testPath);
        // Give promises in the test a moment to settle.
        await new Promise((resolve) => { setTimeout(resolve, 50); });
        if (late) throw late;
        if (program.process.exitCode) throw new Error(`Exited with code ${program.process.exitCode}`);
        return { status: "passed", output: program.output.join("").trim() };
    } catch (error) {
        const status = error instanceof UnsupportedError ? "unsupported" : "failed";
        const reason = error instanceof Error ? `${error.name}: ${error.message}` : format(error);
        return { status, output: `${program.output.join("")}${reason}`.trim() };
    } finally {
        globalThis.removeEventListener?.("unhandledrejection", onRejection);
    }
}

/** Node's module syntax as a CommonJS script, using Sucrase for types and imports. */
export function createCompiler(transform) {
    return (code, path) => {
        const isTypeScript = path.endsWith(".ts");
        if (!isTypeScript && !/^\s*(?:import|export)\b/m.test(code)) return code;
        const result = transform(code, { transforms: isTypeScript ? ["typescript", "imports"] : ["imports"], disableESTransforms: true });
        return result.code.replaceAll("import.meta.dirname", "__dirname").replaceAll("import.meta.filename", "__filename");
    };
}
