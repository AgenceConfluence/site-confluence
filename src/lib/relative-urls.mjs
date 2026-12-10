/**
 * Intégration Astro : après la génération, transforme les liens « /chemin »
 * en liens relatifs (« ../chemin »). Le site fonctionne ainsi aussi bien
 * en ligne que sur un ordinateur en ouvrant index.html (double-clic).
 * La page 404 garde des liens absolus : elle peut s'afficher à n'importe quelle adresse.
 * Au passage, les liens vers d'autres sites reçoivent target="_blank".
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createHash } from "node:crypto";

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

/** Liens vers d'autres sites : ouverts dans un nouvel onglet, pour ne pas faire quitter le site. */
export function externalLinksInNewTab(html) {
  return html.replace(/<a\b([^>]*?)\bhref="(https?:\/\/[^"]+)"([^>]*)>/g, (tag, before, url, after) => {
    if (/agence-confluence\.com/.test(url) || /\btarget=/.test(before + after)) return tag;
    const rel = /\brel="/.test(before + after) ? "" : ' rel="noopener"';
    return `<a${before}href="${url}"${after} target="_blank"${rel}>`;
  });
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
          if (rel[0] === "jeu-pornic") continue;
          let html = externalLinksInNewTab(await readFile(file, "utf8"));
          if (rel[0] !== "404.html") html = toRelative(html, "../".repeat(rel.length - 1));
          await writeFile(file, html);
          count++;
        }
        logger.info(`${count} pages converties en liens relatifs`);
      },
    },
  };
}

/**
 * Politique de sécurité du contenu (CSP) : le navigateur n'exécute que les scripts du site
 * (et Umami / Turnstile). Les scripts écrits dans les pages sont autorisés un par un, par leur empreinte :
 * un script injecté par un tiers serait bloqué.
 */
export function cspIntegration() {
  return {
    name: "confluence-csp",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir), hashes = new Set();
        for await (const file of htmlFiles(root)) {
          const html = await readFile(file, "utf8");
          for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
            const attrs = m[1];
            if (/\bsrc=/.test(attrs) || /application\/(ld\+)?json/.test(attrs) || !m[2].trim()) continue;
            hashes.add(`'sha256-${createHash("sha256").update(m[2], "utf8").digest("base64")}'`);
          }
        }
        const csp = [
          "default-src 'self'",
          `script-src 'self' ${[...hashes].join(" ")} https://cloud.umami.is https://challenges.cloudflare.com`,
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: blob:",
          "media-src 'self' blob:",
          "font-src 'self' data:",
          "connect-src 'self' https://cloud.umami.is https://api-gateway.umami.dev https://challenges.cloudflare.com",
          "frame-src https://challenges.cloudflare.com",
          "worker-src 'self' blob:",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self'",
          "frame-ancestors 'self'",
          "upgrade-insecure-requests",
        ].join("; ");
        const hp = path.join(root, "_headers");
        let h = await readFile(hp, "utf8");
        h = h.replace(/^\/\*\n/m, `/*\n  Content-Security-Policy: ${csp}\n`);
        await writeFile(hp, h);
        logger.info(`CSP : ${hashes.size} script(s) intégrés autorisés par empreinte`);
      },
    },
  };
}
