import * as esbuild from "esbuild";

const isMin = process.argv.includes("--minify");

await esbuild.build({
    entryPoints: ["src/index.ts"],
    bundle: true,
    format: "iife",
    globalName: "sgvizler2",
    footer: { js: "globalThis.sgvizler2 = sgvizler2;" },
    sourcemap: true,
    minify: isMin,
    outfile: isMin ? "dist/sgvizler2.min.js" : "dist/sgvizler2.js",
});
