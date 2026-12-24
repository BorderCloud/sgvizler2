import fs from "node:fs";
import path from "node:path";

const mappings = [
    {
        pkg: "bootstrap-select",
        from: "node_modules/bootstrap-select",
        to: "lib/bootstrap-select",
    },
    {
        pkg: "c3",
        from: "node_modules/c3",
        to: "lib/c3",
    },
    {
        pkg: "d3",
        from: "node_modules/d3",
        to: "lib/d3",
    },
    {
        pkg: "jquery-ui",
        from: "node_modules/jquery-ui",
        to: "lib/jquery-ui",
    },
    // {
    //     pkg: "jquery-ui.touch-punch",
    //     from: "node_modules/jquery-ui.touch-punch",
    //     to: "lib/jquery-ui.touch-punch",
    // },
    {
        pkg: "leaflet",
        from: "node_modules/leaflet",
        to: "lib/leaflet",
    },
    {
        pkg: "leaflet.markercluster",
        from: "node_modules/leaflet.markercluster",
        to: "lib/leaflet.markercluster",
    },
    {
        pkg: "pivottable",
        from: "node_modules/pivottable",
        to: "lib/pivottable",
    },
    {
        pkg: "plotly.js",
        from: "node_modules/plotly.js/dist/plotly.min.js",
        to: "lib/plotly.js/plotly.min.js",
    },

    // Core DataTables + Bootstrap 5
    {
        pkg: "datatables.net",
        from: "node_modules/datatables.net/js",
        to: "lib/datatables.net/js",
    },
    {
        pkg: "datatables.net-bs5",
        from: "node_modules/datatables.net-bs5/css",
        to: "lib/datatables.net-bs5/css",
    },
    {
        pkg: "datatables.net-bs5",
        from: "node_modules/datatables.net-bs5/js",
        to: "lib/datatables.net-bs5/js",
    },

    // Responsive
    {
        pkg: "datatables.net-responsive",
        from: "node_modules/datatables.net-responsive/js",
        to: "lib/datatables.net-responsive/js",
    },
    {
        pkg: "datatables.net-responsive-bs5",
        from: "node_modules/datatables.net-responsive-bs5/css",
        to: "lib/datatables.net-responsive-bs5/css",
    },
    {
        pkg: "datatables.net-responsive-bs5",
        from: "node_modules/datatables.net-responsive-bs5/js",
        to: "lib/datatables.net-responsive-bs5/js",
    },

    // Buttons
    {
        pkg: "datatables.net-buttons",
        from: "node_modules/datatables.net-buttons/js",
        to: "lib/datatables.net-buttons/js",
    },
    {
        pkg: "datatables.net-buttons-bs5",
        from: "node_modules/datatables.net-buttons-bs5/css",
        to: "lib/datatables.net-buttons-bs5/css",
    },
    {
        pkg: "datatables.net-buttons-bs5",
        from: "node_modules/datatables.net-buttons-bs5/js",
        to: "lib/datatables.net-buttons-bs5/js",
    },

    // ColReorder (optionnel si utilisé)
    {
        pkg: "datatables.net-colreorder",
        from: "node_modules/datatables.net-colreorder/js",
        to: "lib/datatables.net-colreorder/js",
    },
    {
        pkg: "datatables.net-colreorder-bs5",
        from: "node_modules/datatables.net-colreorder-bs5/js",
        to: "lib/datatables.net-colreorder-bs5/js",
    },

    // Exports
    {
        pkg: "jszip",
        from: "node_modules/jszip/dist",
        to: "lib/jszip",
    },
    {
        pkg: "pdfmake",
        from: "node_modules/pdfmake/build",
        to: "lib/pdfmake",
    },
];

const libRoot = path.resolve("lib");
const manifestPath = path.join(libRoot, ".versions.json");
const oldRoot = path.resolve("libold");
const runStamp = new Date().toISOString().replace(/[:.]/g, "-");

// Ensure the base lib directory exists before reading or writing anything
fs.mkdirSync(libRoot, { recursive: true });

// Load previously recorded package versions from the manifest
const manifest = fs.existsSync(manifestPath)
    ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
    : {};

function readPkgVersion(pkgName) {
    const pkgPath = path.resolve("node_modules", pkgName, "package.json");
    if (!fs.existsSync(pkgPath)) {
        throw new Error(`Missing package.json for package: ${pkgName}`);
    }
    return JSON.parse(fs.readFileSync(pkgPath, "utf8")).version;
}

function getArchivePath(targetPath, versionTag, isDirectory) {
    const relToLib = path.relative(libRoot, targetPath);
    const parsed = path.parse(relToLib);

    if (isDirectory) {
        return path.join(
            oldRoot,
            parsed.dir,
            `${parsed.base}.${versionTag}.${runStamp}`
        );
    }

    return path.join(
        oldRoot,
        parsed.dir,
        `${parsed.name}.${versionTag}.${runStamp}${parsed.ext}`
    );
}

for (const { pkg, from, to } of mappings) {
    const src = path.resolve(from);
    const dest = path.resolve(to);

    if (!fs.existsSync(src)) {
        throw new Error(`Missing source path: ${from}`);
    }

    const nextVersion = readPkgVersion(pkg);
    const prevVersion = manifest[pkg] ?? null;
    const destExists = fs.existsSync(dest);

    // Skip copy and archival when the semver version is unchanged and target exists
    if (destExists && prevVersion === nextVersion) {
        continue;
    }

    const srcStat = fs.statSync(src);
    const versionTag = prevVersion ?? "unknown";

    // Back up the previous file or directory before replacing it
    if (destExists) {
        const destStat = fs.statSync(dest);
        const archivePath = getArchivePath(dest, versionTag, destStat.isDirectory());

        fs.mkdirSync(path.dirname(archivePath), { recursive: true });
        fs.cpSync(dest, archivePath, {
            recursive: destStat.isDirectory(),
            force: true,
        });

        // Remove stale files when replacing a directory so old artifacts do not linger
        if (destStat.isDirectory()) {
            fs.rmSync(dest, { recursive: true, force: true });
        }
    }

    // Create the target directory (or parent directory for a file target) if missing
    if (srcStat.isDirectory()) {
        fs.mkdirSync(dest, { recursive: true });
    } else {
        fs.mkdirSync(path.dirname(dest), { recursive: true });
    }

    fs.cpSync(src, dest, {
        recursive: srcStat.isDirectory(),
        force: true,
    });

    manifest[pkg] = nextVersion;
}

// Persist updated package versions for future runs
fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
