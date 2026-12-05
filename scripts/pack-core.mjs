// Builds packages/core and stages a publishable copy in packages/core/.publish.
// The workspace keeps importing the TypeScript sources; only the staged copy points at dist/.
//
//   npm run core:pack                      # build + stage
//   npm publish packages/core/.publish     # publish (needs `npm login`)
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const core = join(root, "packages/core");
const out = join(core, ".publish");

rmSync(join(core, "dist"), { recursive: true, force: true });
execSync("npx tsc -p tsconfig.build.json", { cwd: core, stdio: "inherit" });

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(core, "dist"), join(out, "dist"), { recursive: true });
cpSync(join(core, "README.md"), join(out, "README.md"));
cpSync(join(root, "LICENSE"), join(out, "LICENSE"));

const pkg = JSON.parse(readFileSync(join(core, "package.json"), "utf8"));
pkg.name = "@phoenix2203/acan-core"; // npm name (the workspace keeps @acan/core)
delete pkg.private;
delete pkg.scripts;
pkg.main = "./dist/index.js";
pkg.types = "./dist/index.d.ts";
pkg.exports = {
  ".": { types: "./dist/index.d.ts", default: "./dist/index.js" },
  "./browser": { types: "./dist/browser.d.ts", default: "./dist/browser.js" },
};
pkg.files = ["dist", "README.md", "LICENSE"];
pkg.publishConfig = { access: "public" };
writeFileSync(join(out, "package.json"), JSON.stringify(pkg, null, 2) + "\n");

console.log(`Staged ${pkg.name}@${pkg.version} in ${out}`);
console.log("Publish with: npm publish packages/core/.publish");
