---
type: architecture
statut: actif
tags: [architecture, synchro]
---

# Données et synchro

- **Données locales d'abord** : cache `localStorage["sidnote-u-<uid>"] = {data, rev, base, dirty}`.
  - `save()` envoie au serveur (push différé de 1,2 s). `saveUI()` enregistre les préférences d'affichage propres à l'appareil (`data.ui`, jamais synchronisées).
  - `push()` relit la ligne serveur et fusionne avec `mergeData()` si un autre appareil a écrit entre-temps.
  - `mergeData` fait l'union par `id` pour todos, tasks, todoCats, docs, notes, pwds et muscu.sessions (pour notes et pwds, en cas de conflit, l'élément avec le plus grand `upd` gagne), avec des pierres tombales (`data.del`, via `tomb(id)`, gardées 90 jours). Les types sont fusionnés par nom, les prefs par clé.
  - **Toute nouvelle liste d'objets doit être ajoutée dans `mergeData` et `applyRemote`, sinon elle sera écrasée entre appareils.**
  - `renderAllSafe()` diffère le rendu tant qu'un champ est en cours de saisie (sinon le clavier iPhone se ferme).

- Feuille de temps (v87) : `arrU` pour `timeProjects`/`timeLog`, `timeRun` indivisible (`M3_ATOM`), le plus grand `upd` gagne, l'arrêt gagne à égalité.

Suite détaillée : [[Repères v1-v75]] (chercher « mergeData », « push »).
