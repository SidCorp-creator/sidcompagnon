---
type: historique
statut: référence
tags: [historique]
---

# Netlify, Sid'home et anciens états

## Ancien déploiement (Netlify, jusqu'au 24 oct. 2026)
- Site Netlify : `sidnote.netlify.app` (équipe à renommer « SidCorp » dans Team settings → General → Team details ; **ne pas changer l'adresse du site**, l'app installée chez les proches casserait).
- Jusqu'ici, Sid déposait un zip du dossier `site/` par glisser-déposer (Netlify Drop) : 15 crédits par dépôt, 300 crédits par mois (renouvelés vers le 5 du mois).
- **Depuis le 21 oct. 2026 (v37), Claude publie lui-même** via le connecteur Netlify (Sid a connecté Netlify et donné l'accès réseau complet à l'environnement cloud). Site `sidnote` : id `e7fe294f-7d4e-4c67-a69a-c0f5ae4f5ff2` ; site de test `sidnote-test` : id `5c61415f-50cc-49da-8f96-86c245428f64`. Méthode : copier `site/` dans un dossier vide du scratchpad + `netlify.toml` (`[build] publish = "." command = ""`), appeler l'outil `deploy-site`, lancer la commande `npx -y @netlify/mcp@latest …` qu'il renvoie depuis ce dossier avec `NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt`, puis vérifier `https://sidnote.netlify.app/sw.js`.
- **À chaque version** :
  1. Changer le numéro dans le texte « Sid'home · version N » et `APP_V` (depuis la v71 : dans `app/src/shell/04-…js`, puis `npm run build`) (Réglages, en bas de index.html) et la constante `CACHE` dans `sw.js` (`sidnote-vN`), **et `BUILD` dans app.js (même valeur que `CACHE`)**. Les retouches d'une même version s'affichent « version 43.9 » (= `sidnote-v43-9`) dans Réglages. Sans ce changement, les iPhone gardent l'ancienne version. Depuis la v43 (`updCheck`), l'app relit `sw.js` au retour au premier plan et se recharge toute seule si `CACHE` ≠ `BUILD` (sauf fenêtre ouverte, saisie, note ouverte, chrono/minuteur/Focus en cours).
  2. Lancer `node tests/smoke.js`.
  3. Mettre en ligne le dossier `site/`, et rien d'autre.
- Piste d'amélioration (à proposer à Sid) : passer par Git, un dépôt GitHub privé et Netlify CLI ou un déploiement automatique, plus un site de prévisualisation (`sidnote-test`) pour tester avant les proches. Vérifier le coût en crédits avant.

## Sid'home et ses 3 apps (fait en v42, 22 oct. 2026)
- Application mère : **Sid'home** (garde l'adresse `sidnote.netlify.app`).
- **Sid'agenda** = Organisation (agenda, tâches) · **Sid'fit** = Santé (musculation, nutrition, graphiques) · **Sid'note** = Coffre (notes, documents, mots de passe).
- Une seule app (option 1) : Sid'home en accueil avec les 3 logos ; voir « v42 ».

## État et prochaines étapes
- La v18 a été livrée le 9 oct. 2026 et le SQL Storage a été exécuté avec succès.
- v19 préparée : phrase d'accueil, onglets Notes et Mots de passe, tri des documents, catégories repliables, scanner plus net.
- v20 mise en ligne le 9 oct. 2026 (Nutrition branchée sur Supabase avec la clé Claude).
- v21 préparée (pas encore mise en ligne) : voir « v21 » ci-dessus. **Recoller le nouveau code de la fonction `nutrition` dans Supabase** (photo, emojis, rythme, bilans, accès réservé, mémoire) et **exécuter `supabase/sql/food_memory.sql`**.
- Ancien plan v20 : catégories d'onglets, couleurs et thème, réglages repliables, dictée, Nutrition avec Claude.
  - Pour que Nutrition marche, Sid doit : créer une clé API Claude (console.anthropic.com, payant à l'usage), l'ajouter en secret Supabase `ANTHROPIC_API_KEY`, exécuter `supabase/sql/nutrition.sql`, déployer la fonction `nutrition` (Verify JWT : OFF, comme `horaire`).
- À vérifier sur l'iPhone de Sid :
  - l'ouverture d'un PDF dans le lecteur (pdf.js n'a pas pu être testé dans Cowork) ;
  - la synchronisation d'un document entre deux appareils.
- v22 préparée (pas encore mise en ligne) : voir « v22 ». Côté Supabase : recoller `nutrition` (sports_kcal, repas), créer les secrets `VAPID_PUBLIC`/`VAPID_PRIVATE`, déployer `rappels` (Verify JWT OFF), exécuter `supabase/sql/notifications.sql`.
- Historique rapide :
  - v1–v10 : planning, à faire, pomodoro, comptes Supabase, réglages ;
  - v11–v14 : e-mail, heures, Spotify, recherche, vue jour ;
  - v15–v17 : musculation, chrono et minuteur, horaire iCal UMons ;
  - v22 : code pour tout Documents, glisser vers les classeurs, menus par repas et modifiables, sport par semaine, vue année, présentation interactive, notifications, vie privée ;
  - v21 : récupération des codes, classeurs de documents, graphiques et bilans, photo des plats, styles de couleur, pastilles par fonction ;
  - v20 : catégories d'onglets, couleurs, réglages repliables, dictée, nutrition avec Claude ;
  - v19 : notes, mots de passe chiffrés, tri des documents, catégories repliables, nouvelle phrase d'accueil ;
  - v18 : documents et scanner, catégories et ordre des tâches, fractionné, tours, langue EN, page d'accueil, présentation, rester connecté, compte test, SidCorp.
