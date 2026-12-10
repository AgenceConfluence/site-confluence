/**
 * Cloudflare Pages Function : reçoit le formulaire de contact (POST /api/contact)
 * et l'envoie par e-mail via Resend (https://resend.com).
 *
 * Variables à définir dans Cloudflare (Pages → Settings → Variables and secrets) :
 *   RESEND_API_KEY  clé API Resend (secret)
 *   CONTACT_TO      adresse qui reçoit les demandes, ex. confluence.agence@gmail.com
 *   CONTACT_FROM    expéditeur vérifié chez Resend, ex. "Site Confluence <site@agence-confluence.com>"
 *   TURNSTILE_SECRET  (optionnel) clé secrète Cloudflare Turnstile : active la vérification anti-robot
 *
 * Sécurité : origine vérifiée (seul le site peut envoyer), taille limitée, champs nettoyés,
 * aucun paramètre caché (pas de « admin=true » ou équivalent : rien dans la requête ne donne de droits).
 */
const NEEDS = { rs: "Réseaux sociaux", site: "Nouveau site", webflow: "Site Webflow existant", autre: "Autre chose" };
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const ALLOWED = /^https:\/\/(www\.)?agence-confluence\.(com|fr)$|^https:\/\/([a-z0-9-]+\.)?site-confluence\.pages\.dev$/;

export async function onRequestPost({ request, env }) {
  // Seules les pages du site peuvent envoyer le formulaire
  const origin = request.headers.get("Origin") || "";
  if (!ALLOWED.test(origin)) return json({ ok: false, error: "origine" }, 403);
  if (Number(request.headers.get("Content-Length") || 0) > 20000) return json({ ok: false, error: "taille" }, 413);
  let data;
  try { data = await request.formData(); } catch { return json({ ok: false, error: "format" }, 400); }

  // Anti-spam : champ piège invisible rempli, ou envoi en moins de 3 s après l'affichage
  if (clean(data.get("site_web"), 200)) return json({ ok: true });
  const started = Number(data.get("t") || 0);
  if (started && Date.now() - started < 3000) return json({ ok: true });

  const nom = clean(data.get("nom"), 120);
  const email = clean(data.get("email"), 160);
  const telephone = clean(data.get("telephone"), 40);
  const message = String(data.get("message") ?? "").trim().slice(0, 5000);
  const besoin = NEEDS[clean(data.get("besoin"), 20)] || "Non précisé";
  const page = clean(data.get("page"), 200);
  if (!nom || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: "champs" }, 422);

  // Vérification anti-robot Cloudflare Turnstile (si activée)
  if (env.TURNSTILE_SECRET) {
    const token = clean(data.get("cf-turnstile-response"), 2048);
    const v = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, remoteip: request.headers.get("CF-Connecting-IP") || "" }) }).then((r) => r.json()).catch(() => ({ success: false }));
    if (!v.success) return json({ ok: false, error: "robot" }, 403);
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) return json({ ok: false, error: "config" }, 500);

  const lines = [["Nom", nom], ["E-mail", email], ["Téléphone", telephone || "—"], ["Besoin", besoin], ["Page", page || "—"]];
  const html = `<h2>Nouvelle demande depuis le site</h2><table>${lines.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table><p style="white-space:pre-wrap">${esc(message)}</p>`;
  const text = `${lines.map(([k, v]) => `${k} : ${v}`).join("\n")}\n\n${message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.CONTACT_FROM, to: [env.CONTACT_TO], reply_to: email, subject: `Demande site : ${besoin} · ${nom}`, html, text }),
  });
  if (!res.ok) return json({ ok: false, error: "envoi" }, 502);
  return json({ ok: true });
}

