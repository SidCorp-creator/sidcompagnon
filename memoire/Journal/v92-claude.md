# Journal v92 — Claude (éditeur de notes)

### 2026-12-08 — Claude — répartition
Décision : Claude = lot 1 (Annuler/Rétablir : historique propre à l'éditeur, barre, Ctrl+Z), captures et maquettes des lots 2-3, intégration, build, tests. Codex = analyse écrite des lots 2 (fin de page) et 3 (téléphone) dans son worktree `~/projets/sidcompagnon/v92-codex` (bac à sable), puis relecture du diff du lot 1.
Branche : `v92-notes` (base 4bcf7c7 + coffre).
Prochaine étape : Claude code le lot 1 ; Codex écrit `memoire/Relais/v92-analyse-codex.md`.

### 2026-12-08 — Claude — lot 1 Annuler/Rétablir fait
Décision : historique propre à l'éditeur (`app/src/shell/38a-annuler-notes.js`, en mémoire, par note, 200 pas) ; boutons #rtUndo/#rtRedo en tête de #rtBar, grisés ; Ctrl/Cmd+Z, Ctrl/Cmd+Maj+Z, Ctrl+Y, historyUndo/Redo ; frappe groupée (pause 1 s), dictée = 1 pas. « Annuler/Rétablir » retirés du menu edit (et « Annuler » y était traduit « Cancel »).
Bogue ancien corrigé : `#noteBody` n'était pas dans NOTR (43-langue l. 13) → en anglais, une ligne égale à une clé du DICT (« Bonjour ») était traduite puis enregistrée.
Preuve : `node tests/notes-annuler.test.cjs` → ok fr, ok en.
Prochaine étape : relecture Codex du lot 1 ; captures lots 2-3.

### 2026-12-08 — Claude — relecture Codex appliquée, lot 3 fait, lot 2 en attente du choix de Sid
Relecture Codex (memoire/Relais/v92-relecture-lot1-codex.md) : P1 mise à jour distante → historique remis à zéro (rtHistNorm) ; P2 historyUndo non annulable laissé au navigateur ; dictée arrêtée avant Annuler ; noteFlush en file (chiffrement des notes secrètes).
Lot 3 (≤ 600 px, fin de site/app.css) : texte 342 px (avant 287), en-tête 182 px (avant 266), 108 px clavier ouvert ; une seule surface (feuille) ; marge feuille 16 px lue par notePagesSchedule ; titre « Notes » du bandeau masqué, bandeau et heure cachés clavier ouvert (écart charte § 1 à signaler à Sid).
Preuve : notes-annuler (fr, en), notes-pages, notes-puces, notes-v81 (seuil lu dans le CSS), note-claude-pdf OK. Captures + propositions A/B/C : https://claude.ai/artifact/5pmCwC6GJvyxwkynzex7S1
Prochaine étape : choix de Sid pour le lot 2 (A recommandée), puis code, tests complets, version 92.

### 2026-12-08 — Claude — lot 2 (choix A) fait, relecture Codex lots 2-3 appliquée
Décision : feuille continue (`notePagesSchedule` réécrit : zones occupées fusionnées une fois, repère « page N » dans un vrai écart ≥ 16 px proche de la limite A4, sinon trait sans étiquette ; pas de doublon). `.note-ed` sans carte partout ; colonne 780 px (≥ 1024) ; barre sur 2 lignes entre 601 et 1023 px. Clavier : revérification au `visualViewport.resize`, marge basse = hauteur du clavier.
Preuve : notes-pages (étiquette ne recouvre aucun texte, bloc continu), notes-v81, notes-puces, notes-annuler OK ; Élan 390 OK (bandeau caché clavier ouvert, test adapté) ; note de 73 pages : ~30 ms par calcul à CPU ÷ 4.
Version 92 ; CLAUDE.md (section Éditeur de notes), charte § 6 (exception), décision `Notes v92 - feuille continue`.
Prochaine étape : `node tests/run.cjs`, captures finales, rapport à Sid ; mise en ligne seulement avec son accord.
