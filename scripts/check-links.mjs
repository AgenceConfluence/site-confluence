/**
 * Vérifie que chaque lien interne, image, vidéo, police ou script de dist/ pointe
 * vers un fichier qui existe, et que chaque ancre « #id » existe dans sa page.
 */
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve("dist");
const exists = (p) => stat(p).then(() => true, () => false);
async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(full); else if (e.name.endsWith(".html")) yield full;
  }
}

const errors = [];
let count = 0;
for await (const file of walk(ROOT)) {
  const html = await readFile(file, "utf8");
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const refs = [
    ...[...html.matchAll(/\s(?:href|src|poster)="([^"]*)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/url\('([^']+)'\)/g)].map((m) => m[1]),
  ];
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(ref) || ref === "") continue;
    count++;
    const [target, hash] = ref.split("#");
    if (!target) {
      if (hash && !ids.has(hash)) errors.push(`${path.relative(ROOT, file)} : ancre introuvable #${hash}`);
      continue;
    }
    const clean = target.split("?")[0];
    let p = clean.startsWith("/") ? path.join(ROOT, clean) : path.resolve(path.dirname(file), clean);
    if (clean.endsWith("/") || (await stat(p).then((s) => s.isDirectory(), () => false))) p = path.join(p, "index.html");
    if (!(await exists(p))) errors.push(`${path.relative(ROOT, file)} : « ${ref} » introuvable`);
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  console.error(`\n✘ ${errors.length} lien(s) cassé(s) sur ${count} vérifiés`);
  process.exit(1);
}
console.log(`✔ ${count} liens et fichiers internes vérifiés, aucun cassé`);
