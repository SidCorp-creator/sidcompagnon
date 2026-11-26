---
type: accueil
mis_a_jour: 2026-11-25
tenu_par: intégrateur (une seule personne modifie cette note par version)
---

# Sid'Compagnon — accueil de la mémoire

À lire **seul** en début de session, puis seulement les notes utiles au lot. Vérifier d'abord branche, `git log --oneline -3` et le journal du lot : cette note peut dater de `main`.

## État
- **En ligne** : v89 (25 nov. 2026, avec la 88.1 ; branche `v89-claude` envoyée sur `main`, aucune fonction redéployée). https://sidcompagnon.com (Vercel).
- Worktrees v89 : Claude `~/sidcompagnon-v89`, Codex `~/sidcompagnon-v89-codex`.
- **Prête en local : v90** (contient 89.1 : accueil public + confidentialité anglaise ; Sid'Mail sur invitation, [contrat](Relais/contrat-acces-mail.md)). Attend Sid : Resend, migration `mail-access.sql`, déploiement de `mail-access`, envoi sur main.
- **Attend Sid** : notifications Sid'Mail ([proposition](Propositions/notifications-sidmail.md), possibles seulement app ouverte).
- Gmail : validation Google en préparation (26 nov.), choix Sid'Bot A/B à faire : [Ouverture de Sid'Mail](Décisions/Ouverture%20de%20Sid'Mail.md).

## Règles d'or
1. [Rien d'irréversible sans Sid](Décisions/Rien%20d'irréversible%20sans%20Sid.md) : main, données, chiffrement, migration, fonction Supabase, Google Cloud.
2. Ne jamais casser les données existantes ni le connecteur Claude `mcp`.
3. Répondre à Sid en français simple : il n'est pas développeur.
4. [Fichiers générés](Pièges/Fichiers%20générés.md) : modifier `app/src/`, puis `cd app && npm run build`.
5. [Version : quatre endroits](Pièges/Version%20-%20quatre%20endroits.md).
6. Tests smartphone (390/320) et ordinateur (1280) avant « fini » : [Tests](Architecture/Tests.md).
7. [Noms de marque](Décisions/Noms%20de%20marque.md), FR + EN, charte `docs/refonte/charte.md` (skill `sid-charte`).
8. [Dépôt public](Pièges/Dépôt%20public.md) : aucun secret ni donnée personnelle, ici non plus.
9. Lectures ciblées, relais ≤ 10 lignes (skills `sid-relais`, `gestion-contexte-tokens`).
10. Une décision, un piège → une petite note (modèles dans `Modèles/`), pas un long message.

## Carte
- Architecture : [Stack et commandes](Architecture/Stack%20et%20commandes.md) · [Arborescence](Architecture/Arborescence.md) · [Données et synchro](Architecture/Données%20et%20synchro.md) · [Supabase](Architecture/Supabase.md) · [Déploiement](Architecture/Déploiement.md) · [Sécurité](Architecture/Sécurité.md) · [Tests](Architecture/Tests.md)
- Fonctions : [Sid'Mail](Architecture/Sid'Mail.md) · [Focus](Architecture/Focus.md) · [Sid'Bot et nutrition](Architecture/Sid'Bot%20et%20nutrition.md) · [Notes, PDF et temps](Architecture/Notes,%20PDF%20et%20temps.md)
- Dossiers : `Décisions/` (choix de Sid) · `Pièges/` (vérifiés) · `Journal/` (un fichier par version **et** par agent : `v89-claude.md`, `v89-codex.md`) · `Relais/` · `Propositions/` · `Historique/` (ancien CLAUDE.md complet, à chercher par motif).

## Comment s'en servir
- Début : cette note → notes liées au lot (`grep -rl '#focus' memoire/` ou par étiquette `tags`).
- Pendant : nouvelle décision ou nouveau piège → nouvelle note ; une décision remplacée garde sa note avec `statut: remplacé`.
- Fin de lot : entrée dans son propre `Journal/vNN-<agent>.md`. L'intégrateur met à jour cette note.
- Sid ouvre le coffre dans Obsidian : « Ouvrir un dossier comme coffre » → `\\wsl.localhost\Ubuntu\home\sidki\sidcompagnon\memoire`.
