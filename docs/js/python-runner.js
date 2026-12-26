/** Runs a repository Python test in Pyodide, using the same folder layout as the repository. */

// Prints a unittest report and leaves "passed", "failed", or "unsupported" as the result.
const HARNESS = `
import contextlib, importlib, importlib.util, io, os, sys, traceback, unittest

def run_repo_test(root, solution_path, test_path):
    os.chdir(root)
    sys.dont_write_bytecode = True
    for name in [n for n in sys.modules if n.startswith(("practice", "test_practice"))]:
        del sys.modules[name]
    importlib.invalidate_caches()
    before = list(sys.path)
    out = io.StringIO()
    status = "failed"
    try:
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            name = os.path.basename(test_path)[:-3]
            spec = importlib.util.spec_from_file_location(name, os.path.join(root, test_path))
            module = importlib.util.module_from_spec(spec)
            sys.modules[name] = module
            spec.loader.exec_module(module)
            suite = unittest.defaultTestLoader.loadTestsFromModule(module)
            result = unittest.TextTestRunner(stream=out, verbosity=2).run(suite)
            if result.wasSuccessful() and result.testsRun:
                status = "passed"
    except BaseException:
        out.write(traceback.format_exc())
    finally:
        sys.path[:] = before
    text = out.getvalue()
    if status == "failed" and "can't start new thread" in text:
        status = "unsupported"
    return [status, text.strip()]

run_repo_test
`;

function writeFile(fs, path, content) {
    const parts = path.split("/").slice(1, -1);
    parts.reduce((dir, part) => {
        const next = `${dir}/${part}`;
        if (!fs.analyzePath(next).exists) fs.mkdir(next);
        return next;
    }, "");
    fs.writeFile(path, content);
}

/**
 * @param pyodide A loaded Pyodide instance; it can be reused for later runs.
 * @param {{solutionPath: string, testPath: string, code: string, test: string}} job
 * @param {() => void} [onReady] Called after packages are loaded, right before the code runs.
 */
export async function runPythonTest(pyodide, { solutionPath, testPath, code, test }, onReady) {
    pyodide.setStdin({ stdin: () => null });
    writeFile(pyodide.FS, `/repo/${solutionPath}`, code);
    writeFile(pyodide.FS, `/repo/${testPath}`, test);
    try {
        await pyodide.loadPackagesFromImports(code);
    } catch {
        // Code that does not parse is reported by the test run itself.
    }
    const run = pyodide.runPython(HARNESS);
    onReady?.();
    const result = run("/repo", solutionPath, testPath);
    const [status, output] = result.toJs();
    result.destroy();
    run.destroy();
    return { status, output };
}
