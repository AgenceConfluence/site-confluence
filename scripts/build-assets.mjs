/**
 * Minifie src/styles/site.css et src/scripts/site.js vers public/assets/,
 * puis enregistre une empreinte (hash) de chaque fichier pour le cache navigateur
 * (« site.css?v=xxxx » change à chaque modification).
 * Lancé automatiquement par `npm run dev` et `npm run build`.
 */
import { transform } from "esbuild";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const jobs = [
  { key: "css", src: "src/styles/site.css", out: "public/assets/css/site.css", loader: "css" },
  { key: "js", src: "src/scripts/site.js", out: "public/assets/js/site.js", loader: "js" },
];

const versions = {};
for (const { key, src, out, loader } of jobs) {
  const { code } = await transform(await readFile(src, "utf8"), { loader, minify: true, target: "es2019", legalComments: "none" });
  await mkdir(out.slice(0, out.lastIndexOf("/")), { recursive: true });
  await writeFile(out, code);
  versions[key] = createHash("md5").update(code).digest("hex").slice(0, 8);
}
await mkdir("src/generated", { recursive: true });
await writeFile("src/generated/asset-versions.json", JSON.stringify(versions, null, 2) + "\n");
console.log("assets minifiés :", versions);
