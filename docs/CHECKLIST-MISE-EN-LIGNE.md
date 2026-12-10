# Checklist de mise en ligne

À suivre pour ce site et pour chaque site client. Cocher au fur et à mesure.

## Bloquant (le site ne part pas en ligne sans)
- [ ] **Formulaire testé en ligne** : variables Resend renseignées dans Cloudflare, un vrai message reçu dans la boîte de l'agence.
- [ ] Identifiant Umami renseigné (`PUBLIC_UMAMI_ID`) et objectifs visibles dans Umami.
- [ ] Mentions légales et politique de confidentialité relues (Cloudflare, Resend, Umami déjà indiqués).
- [ ] `npm run check` passe sans erreur.

## Domaine et référencement
- [ ] Un seul domaine principal (`https://www.agence-confluence.com/`), les autres (.fr, sans www) redirigés en **301**.
- [ ] HTTPS actif.
- [ ] Site déclaré dans **Google Search Console**, `sitemap.xml` soumis.
- [ ] Fiche **Google Business Profile** à jour : zone desservie Pornic (sans adresse de rue), horaires, lien vers le site.
- [ ] Adresse mise à jour sur PagesJaunes, Societe.com, LinkedIn, Instagram, Facebook (elles indiquent encore Saint-Avé / Vannes).
- [ ] Les anciennes adresses du site Webflow qui changent sont redirigées en 301 vers les nouvelles.

## Contrôles visuels (ordinateur + téléphone)
- [ ] Toutes les pages s'affichent, menu mobile compris.
- [ ] Vidéos, animations et option « Animations » du pied de page fonctionnent.
- [ ] Liens vers les réseaux sociaux et sites clients corrects.
- [ ] Page 404 : tester une adresse inexistante.

## Après la mise en ligne
- [ ] Tester le formulaire une fois en ligne.
- [ ] Vérifier l'aperçu du lien partagé (LinkedIn, WhatsApp) : image et titre.
- [ ] Noter la date de mise en ligne et l'adresse du dépôt GitHub dans la fiche client.
