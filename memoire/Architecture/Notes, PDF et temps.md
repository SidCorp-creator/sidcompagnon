---
type: architecture
statut: actif
tags: [architecture, notes, pdf, temps]
---

# Notes, lecteur PDF et feuille de temps (Sid'Note)

- Notes : puces en `::before`, jamais les marqueurs natifs. v92 : une feuille continue + repères « page N » (`.note-break`), Annuler/Rétablir maison (`38a-annuler-notes.js`), affichage compact sur téléphone. Tests `notes-puces`, `notes-pages`, `notes-annuler`, `notes-v81`. Décision : [[Notes v92 - feuille continue]].
- Lecteur PDF : couche de texte `pvTextLayer`, Annuler `pv.hist`, zone de texte transparente (`.pv-txt`). Tests `pdf-*`.
- Feuille de temps (v87) : `29d-temps.js`, `data.timeProjects/timeLog/timeRun`. Contrat `docs/v87/contrat-temps.md`. Tests `temps`, `temps-sync`.
- Un nouveau fichier shell va dans `ORDER.txt` **et** `app/tsconfig.shell.json`.
- Détail : [[Versions v76-v89]].
