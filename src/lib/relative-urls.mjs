/**
 * Intégration Astro : après la génération, transforme les liens « /chemin »
 * en liens relatifs (« ../chemin »). Le site fonctionne ainsi aussi bien
 * en ligne que sur un ordinateur en ouvrant index.html (double-clic).
 * La page 404 garde des liens absolus : elle peut s'afficher à n'importe quelle adresse.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith(".html")) yield full;
  }
}

export function toRelative(html, prefix) {
  const fix = (url) => {
    if (url === "/") return prefix || "./";
    if (url.startsWith("/#")) return (prefix || "./") + url.slice(1);
    return prefix + url.slice(1);
  };
  return html
    .replace(/\b(href|src|poster|srcset)="(\/(?!\/)[^"]*)"/g, (_, attr, url) => `${attr}="${fix(url)}"`)
    .replace(/url\('(\/(?!\/)[^']*)'\)/g, (_, url) => `url('${fix(url)}')`);
}

export default function relativeUrls() {
  return {
    name: "relative-urls",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        let count = 0;
        for await (const file of htmlFiles(root)) {
          const rel = path.relative(root, file).split(path.sep);
          if (rel[0] === "404.html" || rel[0] === "jeu-pornic") continue;
          const prefix = "../".repeat(rel.length - 1);
          await writeFile(file, toRelative(await readFile(file, "utf8"), prefix));
          count++;
        }
        logger.info(`${count} pages converties en liens relatifs`);
      },
    },
  };
}
