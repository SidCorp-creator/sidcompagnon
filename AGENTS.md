# Sid'Compagnon — consignes pour Codex

Mêmes règles que `CLAUDE.md` (à lire : section « Règles impératives »). En bref :

- **Début de session : lire `memoire/00 Accueil.md`**, puis seulement les notes liées au lot. Vérifier branche, HEAD et journal du lot : l'accueil peut dater de `main`.
- Journal : `memoire/Journal/vNN-codex.md` (le tien seulement). Décisions et pièges : une note dans `memoire/Décisions/` ou `memoire/Pièges/` (modèles dans `memoire/Modèles/`).
- Demander à Sid avant tout envoi sur `main`, suppression de données, changement de chiffrement, migration ou déploiement Supabase, changement Google Cloud. Ne jamais casser les données existantes ni le connecteur `mcp`.
- Fichiers générés (`site/app.js`, `site/react/`) : reconstruits par l'intégrateur. Un seul `node tests/run.cjs` à la fois.
- Dépôt public : aucun secret ni donnée personnelle.
- Skills : `.agents/skills/` (`sid-relais`, `gestion-contexte-tokens`, `sid-charte`, `obsidian-markdown`, Supabase).
