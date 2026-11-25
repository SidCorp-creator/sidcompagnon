---
type: architecture
statut: actif
tags: [architecture]
---

# Arborescence
```
site/                 ← exactement ce qui est mis en ligne sur Netlify
  index.html          ← la page (HTML seulement) ; depuis la v38 l'app est découpée, toujours sans framework ni build :
  app.css             ← tous les styles
  design.css          ← v42 : direction « Éditorial de précision » (jetons, polices, surcharges), chargé après app.css
  favicon.svg, maskable-512.png ← v42 : logo Sid'home
  fonts.css + fonts/  ← v43 : polices hébergées ici (plus de Google Fonts) ; lib/pdfjs/ : pdf.js 3.11.174 hébergé ici (plus de cdnjs)
  confidentialite.html, conditions.html, cookies.html, legal.css ← v43 : pages légales publiques (FR, champs [À COMPLÉTER])
  robots.txt, sitemap.xml, llms.txt ← v43
  exercices.js        ← v44 : liste des exercices proposés par sid'fit (seule source, modifiable ; le connecteur la relit en ligne)
  exercices-aide.js   ← 44.7 : fiche « comment faire » de chaque exercice (FR/EN/NL)
  icons/              ← 44.7 : icônes des apps (home, agenda, fit, note) ; v45 : <app>-128.png pour le connecteur
  exercices/          ← v45 : photos des exercices (départ / arrivée)
  i18n.js             ← traductions DICT/PATS (EN) et DICT_NL/PATS_NL (NL), chargé avant app.js
  app.js              ← tout le programme (les `const` de i18n.js sont visibles car scripts classiques). **Depuis la v71 : fichier GÉNÉRÉ** à partir de `app/src/shell/*.js` (47 sources, ordre dans `ORDER.txt`, `app/scripts/build-shell.mjs`) : ne jamais le modifier à la main, changer les sources puis `npm run build` dans `app/` ; `node tests/shell.test.js` le vérifie
  sw.js               ← service worker (réseau d'abord ; cache pdf.js à part)
  _headers            ← en-têtes de sécurité Netlify (CSP…) ; tests/serve.js les applique aussi en local
  manifest.webmanifest, icônes
supabase/functions/   ← fonctions Edge (Deno) : horaire (relais iCal ; v4 en v45 : calendrier privé avec identifiant), nutrition (v39 : mémoire des aliments seulement), rappels (notifications), delete-account (v35, suppression du compte), mcp (v38, connecteur Claude ; v11 en 44.7, v12 préparée en v45)
supabase/sql/         ← SQL : v37.sql (sauvegarde quotidienne, erreurs, listes partagées — à exécuter par Sid), documents.sql (déjà exécuté), nutrition.sql (v20, compteur d'appels Claude, exécuté), food_memory.sql (v21, mémoire des aliments), notifications.sql (v22, cron 5 min + anti-doublon)
secrets/              ← clés VAPID, secret cron, version complète de rappels : NE JAMAIS publier ni committer
tests/                ← serve.js (aperçu local + faux Supabase), smoke.js (test Playwright), mock-supabase.js, memory.test.js (mémoire des aliments, `node tests/memory.test.js`), rappels.test.js (calcul des rappels)
assets/               ← logo
```
