---
type: architecture
statut: actif
tags: [architecture, notes, pdf, temps]
---

# Notes, lecteur PDF et feuille de temps (Sid'Note)

- Notes : puces en `::before`, jamais les marqueurs natifs ; feuilles `.note-sheet` « 1 / N ». Tests `notes-puces`, `notes-pages`.
- Lecteur PDF : couche de texte `pvTextLayer`, Annuler `pv.hist`, zone de texte transparente (`.pv-txt`). Tests `pdf-*`.
- Feuille de temps (v87) : `29d-temps.js`, `data.timeProjects/timeLog/timeRun`. Contrat `docs/v87/contrat-temps.md`. Tests `temps`, `temps-sync`.
- Un nouveau fichier shell va dans `ORDER.txt` **et** `app/tsconfig.shell.json`.
- Détail : [[Versions v76-v89]].
