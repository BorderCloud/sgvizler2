import fs from "node:fs";
import path from "node:path";

const projectRoot = path.resolve(".");
const scanRoots = [
    { name: "src", dir: path.resolve("src") },
    { name: "jsdoc_template", dir: path.resolve("jsdoc_template") },
];

// Match paths such as lib/datatables.net/js/dataTables.min.js while avoiding substrings like build/lib/...
const libPathRegex =
    /(?:^|[\s('"`/])(lib\/[A-Za-z0-9_./@-]+\.(?:js|mjs|cjs|css|map|json|woff2?|ttf|eot|svg|png))(?=$|[\s)'"`])/g;
const sourceExtensions = new Set([
    ".js",
    ".mjs",
    ".cjs",
    ".ts",
    ".jsx",
    ".tsx",
    ".html",
    ".htm",
    ".tmpl",
]);

// Directories and filename patterns excluded from lib import verification
const ignoredTestDirs = new Set([
    "__tests__",
    "test",
    "tests",
    "spec",
    "specs",
]);
const ignoredTestFileRegex = /\.(?:test|spec)\.[cm]?[jt]sx?$/i;
const externalImportRegex = /^\s*import\s+.*\s+from\s+["'][^"']+["']\s*;?/;

function isTestFile(rootDir, fullPath) {
    const relParts = path.relative(rootDir, fullPath).split(path.sep);
    if (relParts.slice(0, -1).some((part) => ignoredTestDirs.has(part))) {
        return true;
    }
    return ignoredTestFileRegex.test(path.basename(fullPath));
}

function collectFiles(rootDir, dir = rootDir) {
    if (!fs.existsSync(dir)) {
        return [];
    }

    const results = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            results.push(...collectFiles(rootDir, fullPath));
        } else if (
            entry.isFile() &&
            sourceExtensions.has(path.extname(entry.name)) &&
            !isTestFile(rootDir, fullPath)
        ) {
            results.push(fullPath);
        }
    }
    return results;
}

const files = scanRoots.flatMap(({ dir }) => collectFiles(dir));
const missing = [];
let checkedCount = 0;

for (const filePath of files) {
    const content = fs.readFileSync(filePath, "utf8");
    const lines = content.split(/\r?\n/);

    lines.forEach((line, index) => {
        // Skip external ES module imports (e.g. testyts/build/lib/...)
        if (externalImportRegex.test(line) && !line.includes("lib/")) {
            return;
        }

        const matches = line.matchAll(libPathRegex);
        for (const match of matches) {
            const relLibPath = match[1];
            const resolvedPath = path.resolve(projectRoot, relLibPath);
            checkedCount += 1;

            if (!fs.existsSync(resolvedPath)) {
                missing.push({
                    sourceFile: path.relative(projectRoot, filePath),
                    line: index + 1,
                    libPath: relLibPath,
                    resolvedPath,
                });
            }
        }
    });
}

if (missing.length > 0) {
    console.error(`Missing ${missing.length} referenced lib file(s):\n`);
    for (const item of missing) {
        console.error(
            `- [${item.sourceFile}:${item.line}] Missing file: ${item.libPath}`
        );
    }
    process.exitCode = 1;
} else {
    console.log(
        `OK: all ${checkedCount} referenced lib file(s) in src/ and jsdoc_template/ exist.`
    );
}
