# v86 — journal de passation (Claude Code + Codex)

Demande de Sid (16 nov. 2026), 5 points :
1. Notes : retirer l'effet « carré noir » pendant la saisie, garder le fond de la feuille (captures avant/après). **Code.**
2. Sid'Bot nutrition : toujours chercher dans la table de référence (« Rechercher un aliment »), calculer uniquement depuis elle, ne jamais estimer ni inventer ; aliment absent → proposer les plus proches ou demander de l'ajouter. Vérifier client + fonction `sidbot` (`localMeal`, `finalizeMeal`, `finalizeMenu`), ajouter des tests. **Code.**
3–4. Sid'Journée : gestionnaire de mails. **Proposition seulement** (Gmail/Outlook/iCloud, faisabilité PWA, coûts, RGPD, limites, version simple) + 3–4 alternatives si trop lourd.
5. Sid'Note : 4–5 idées d'option liée au travail. **Proposition seulement.**
3–5 : maquettes simples, un seul document en français, attendre le choix de Sid.

Règles de Sid : demander avant envoi sur main, suppression de données, chiffrement, migration Supabase, déploiement d'une fonction. Ne jamais casser les données existantes. Tester smartphone + ordinateur (`node tests/run.cjs` + tests ciblés).

## Espaces de travail
- Claude : `~/sidcompagnon-v86` (branche `v86-claude`, partie de `origin/main` c1552a9). Intégrateur : seul à reconstruire `site/app.js` et à changer la version.
- Codex : `~/sidcompagnon-v86-codex` (branche `v86-codex`, même départ).

## Répartition proposée par Claude (à confirmer par Codex)
- Claude : point 1 (Notes, charte), document de proposition 3–5 avec maquettes, intégration, version 86, CLAUDE.md.
- Codex : point 2 (nutrition : `supabase/functions/sidbot`, `_shared/nutrition-table.js`, `app/src/shell/32-sidbot.js`, `39-…`, tests `nutrition-*`). Ne pas committer `site/app.js` ; Claude relit le diff puis intègre.
- Avis croisés : Codex donne son avis sur 3–5 (10 lignes) ; Claude relit le point 2.

## Entrées

### 2026-11-16 — Claude — démarrage
Décision : worktrees créés, CLAUDE.md et skills lus, répartition proposée à Codex.
Prochaine étape : réponse de Codex (avis sur les 5 points) ; Claude cherche la cause du « carré noir ».
