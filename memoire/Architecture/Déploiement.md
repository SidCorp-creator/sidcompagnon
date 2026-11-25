---
type: architecture
statut: actif
tags: [architecture, deploiement]
---

# Déploiement (Vercel depuis fin oct. 2026)
- **Tout le travail se fait sur `main`** (fusion du 29 oct. 2026, ticket #2). Projet Vercel `sidcorp1/sidcompagnon` (id `prj_zQFW4UrGAU8kpUiH8oorFY5UeFRX`, équipe `team_R2NHYA30VihYPbhWibvUKXmE`), relié au dépôt GitHub `SidCorp-creator/sidcompagnon` (ancien nom `sidnote`, redirigé). **Production Branch = `main`** (réglé par Claude le 29 oct. 2026) : **une mise en ligne = un `git push origin main`** (plus de crédits Netlify). Les autres branches ont un aperçu protégé par la connexion Vercel. Après chaque envoi, vérifier `https://sidcompagnon.com/sw.js` (et le relais : `POST /mcp/<faux>` → « Clé inconnue »).
- Réglages Vercel : **Root Directory = `site`**, donc le seul fichier de réglages est **`site/vercel.json`** (en-têtes de sécurité, `sw.js` en `no-cache`, `cleanUrls`, relais `/mcp/*` → fonction Supabase `mcp`) ; `tests/serve.js` le lit aussi. Aucune variable d'environnement (la clé publique Supabase est dans le code, normal). Domaines : `sidcompagnon.com` (principal), `www` → redirige, `sidcompagnon.vercel.app`. Accès Vercel par la CLI (`npx vercel login`, lien à faire valider par Sid) puis API REST avec le jeton de `~/.local/share/com.vercel.cli/auth.json` (ne jamais l'afficher).
- Agents spécialisés dans `.claude/agents/` (19, un domaine chacun : architecte, migration, frontend, design-system, ux-mobile, supabase, securite, connecteur-claude, nutrition, musculation, agenda, notes-documents, traductions, redaction, seo, qa-tests, revue-code, deploiement, tickets).
- Connecteur `mcp` : v14 (« 1.7.0 ») déployée le 30 oct. 2026 ; v16 (« 1.8.0 », 74.5) déployée le 4 nov. 2026 (révision Supabase 15) (v13 : liste d'exercices lue sur `https://sidcompagnon.com/exercices.js` ; v14 : intensité, RPE, tempo, paramètres de référence par objectif, repos moyen).
- Sid a quitté Netlify : `sidcompagnon.com` est servi par **Vercel** (vérifié le 29 oct. 2026 : en-têtes `server: Vercel`). `site/_headers` et `site/_redirects` sont supprimés, remplacés par `site/vercel.json` (voir plus haut ; il n'y a pas de `vercel.json` à la racine).
- Suivi : tickets GitHub n° 1 à 20 (labels `app:*` et `type:*`, choix de Sid : GitHub Issues + Projects plutôt que GitLab). Chaque commit cite son ticket (`#n`).
- Stack cible validée : TypeScript + React + Vite (PWA), migration écran par écran (ticket #3).

Mise en ligne = `git push origin main` (Vercel). Voir [[Rien d'irréversible sans Sid]] et [[Version - quatre endroits]].
