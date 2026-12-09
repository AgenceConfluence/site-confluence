/**
 * Contrôle qualité avant mise en ligne (lancé par `npm run check`, après le build) :
 *  1. HTML valide (balises fermées, identifiants uniques, attributs, accessibilité de base…)
 *  2. Aucun lien interne ni fichier (image, vidéo, police) cassé
 * Si quelque chose échoue, la commande s'arrête avec une erreur : on ne met pas en ligne.
 */
import { execSync } from "node:child_process";

const run = (label, cmd) => {
  console.log(`\n▶ ${label}`);
  execSync(cmd, { stdio: "inherit" });
};

run("Validation HTML", 'npx html-validate "dist/**/*.html"');
run("Liens et fichiers internes", "node scripts/check-links.mjs");
console.log("\n✔ Tout est bon : le site peut être mis en ligne.");
