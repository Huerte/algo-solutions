/** Runs one test per message, away from the page, so stuck code can be stopped by ending the worker. */
import { createCompiler, runJsTest } from "./js-runner.js";
import { runPythonTest } from "./python-runner.js";

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.mjs";
const SUCRASE_URL = "https://cdn.jsdelivr.net/npm/sucrase@3.35.0/+esm";

let pyodidePromise;

self.onmessage = async ({ data: job }) => {
    const onReady = () => self.postMessage({ type: "running" });
    try {
        let result;
        if (job.language === "python") {
            pyodidePromise ||= import(PYODIDE_URL).then(({ loadPyodide }) => loadPyodide());
            result = await runPythonTest(await pyodidePromise, job, onReady);
        } else {
            const { transform } = await import(SUCRASE_URL);
            onReady();
            result = await runJsTest(job, createCompiler(transform));
        }
        self.postMessage({ type: "done", ...result });
    } catch (error) {
        self.postMessage({ type: "error", message: String(error?.message || error) });
    }
};
