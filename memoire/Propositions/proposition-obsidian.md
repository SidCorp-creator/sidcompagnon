# Proposition — coffre Obsidian « mémoire du projet » (acceptée par Sid le 25 nov. 2026, coffre créé)

Compris : une mémoire du projet en notes Markdown pour Claude Code et Codex (pas de lien Sid'Note ↔ Obsidian).

## Où
`memoire/` à la racine du dépôt (versionné, sauvegardé sur GitHub à chaque mise en ligne). Attention : le dépôt est PUBLIC → jamais de secret, de donnée personnelle ni d'adresse e-mail dans le coffre (comme CLAUDE.md aujourd'hui).
Sid l'ouvre dans Obsidian (Windows) : « Ouvrir un dossier comme coffre » → `\\wsl.localhost\Ubuntu\home\sidki\sidcompagnon\memoire` (la copie de `main`, mise à jour après chaque version).

## Dossiers
- `00 Accueil.md` — la seule note lue à chaque début : état en ligne, 10 règles d'or, liens vers tout le reste (≤ 60 lignes).
- `Architecture/` — une note par partie : Shell, React, Supabase, Synchro et fusion, Sid'Bot, Sid'Mail, Focus, Nutrition, Notes, Tests, Déploiement.
- `Décisions/` — une note par décision de Sid (date, ce qui est décidé, pourquoi, lien). Ex. « 2026-11-17 Gmail mode Test ».
- `Pièges/` — une note par piège vérifié (symptôme, cause, parade, test). Ex. « Deux run.cjs en même temps », « BUILD et CACHE ensemble ».
- `Journal/` — une note par version ET par agent (`v89-claude.md`, `v89-codex.md`), pour éviter les conflits ; remplace docs/vNN/journal*.md.
- `Relais/` — messages Claude ↔ Codex plus longs que 10 lignes.
- `Modèles/` — gabarits Décision, Piège, Journal.

## Liens
Liens Obsidian `[[Nom de note]]`, étiquettes `#décision #piège #sidmail #focus`, propriétés en tête (`date`, `version`, `statut: actif|remplacé`, `qui`). Une décision remplacée n'est pas effacée : `statut: remplacé` + lien vers la nouvelle.

## Comment Claude et Codex l'utilisent
1. Début de session : lire `00 Accueil.md` seulement, puis la ou les notes liées au lot (grep sur les étiquettes) — au lieu des 475 lignes de CLAUDE.md.
2. Pendant : une décision, un piège → une petite note (pas de copie dans les messages).
3. Fin de lot : entrée dans `Journal/vNN.md`, mise à jour de `00 Accueil.md` si l'état change.
4. Créer `AGENTS.md` (Codex) versionné, puis CLAUDE.md et AGENTS.md deviennent courts : consignes impératives gardées dedans, (règles + « lis memoire/00 Accueil.md »). Migration une fois : le contenu actuel de CLAUDE.md est découpé en notes (rien n'est perdu ; l'ancien texte reste dans l'historique git).
5. Conflits limités : une note par sujet, un journal par agent, `00 Accueil.md` tenu par l'intégrateur seul. Chaque agent lit le coffre de SON worktree et vérifie branche, HEAD et journal du lot (l'accueil peut dater de main).
6. Dans l'accueil, liens Markdown relatifs explicites (`[Focus](Architecture/Focus.md)`), lisibles aussi par Codex ; `[[wikiliens]]` entre notes seulement s'ils sont sans ambiguïté.

## Skills
Proposé : `kepano/obsidian-skills` (auteur : le PDG d'Obsidian ; syntaxe Obsidian, propriétés, Canvas) — à installer après accord.
