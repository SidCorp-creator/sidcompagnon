---
type: architecture
statut: actif
tags: [architecture, tests]
---

# Stack et commandes

- **Stack** : PWA sans framework pour le shell (`app/src/shell/*.js` assemblés dans `site/app.js`, ordre dans `ORDER.txt`), îlots React/TypeScript/Vite (`app/src/*.tsx` → `site/react/`), fonctions Edge Deno (`supabase/functions`), données dans `user_data` (un JSON par compte). Déploiement : Vercel sur `git push origin main` (racine `site/`) ; fonctions : `npx supabase@2.48.3 functions deploy <nom> --no-verify-jwt --use-api --project-ref eloeoaidgbkygazwjwiu`.
- **Commandes** : `cd app && npm ci && npm run build` (ne jamais éditer `site/app.js` ni les fichiers `39b-`/`39c-` générés) ; tests : `node tests/run.cjs` (ports 8766/8790 ; pour un test isolé : `SID_SITE_PORT=89xx SID_MOCK_PORT=89xx node tests/serve.js` puis `node tests/<nom>.test.cjs`, avec `LD_LIBRARY_PATH=~/.local/share/refonte-libs/usr/lib/x86_64-linux-gnu`). Seul Chromium est installé pour Playwright : rien n'est vérifié sur Safari.
- **À chaque version** : `APP_V` (`04-…js`), `BUILD` (`46-demarrage.js`), `CACHE` (`site/sw.js`) et le texte « version N » de `site/index.html`, puis build ; `node tests/shell.test.js` le contrôle.
- **Binôme Codex** : `codex exec --sandbox danger-full-access "…"` ; pour un diff long, l'écrire dans un fichier et donner le chemin (un diff en argument dépasse la taille permise).

Tests : [[Tests]].
