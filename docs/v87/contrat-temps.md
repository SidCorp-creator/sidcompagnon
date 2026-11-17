# v87 — Feuille de temps (Sid'Note) : contrat partagé Claude ↔ Codex

Plan validé par Sid le 17 nov. 2026 (page https://claude.ai/artifact/BnXAHzKCFjBim2Sx5VJhbc, section « Feuille de temps »).
Branches : Claude `v87-claude` (~/sidcompagnon-v86, base = main 72042f3), Codex `v87-codex` (~/sidcompagnon-v86-codex, à recréer depuis origin/main).

## Données (dans `data`, donc dans `user_data`, synchronisées, sauvegardées, exportées ; aucune migration)
- `data.timeProjects = [{id, name, c?, arch?:true, upd}]` — projets. `arch` = archivé (caché, gardé).
- `data.timeLog = [{id, proj, start, end, manual?:true, src?:"focus", upd}]` — sessions. `start`/`end` en ms (horodatage), `end > start`. Session venue du Focus : `id = "f-" + id de la séance Focus`, `src:"focus"` (idempotent entre appareils).
- `data.timeRun = {proj, start, upd, ack?}` — chrono en cours ; arrêté = `{proj:null, start:0, upd}` (on garde `upd` pour que l'arrêt se propage). `ack` = horodatage du « il tourne encore » (question des 10 h).
- Suppression : `tomb(id)` comme partout (pierres tombales `data.del`), annulable par `undoable`.

## Règles de fusion (Codex)
1. `mergeDataOld` (`app/src/shell/04-…js`) ET `app/src/core/merge.ts` (identiques : `tests/merge.test.js` compare 5000 cas) :
   `out.timeProjects = arrU(...)`, `out.timeLog = arrU(...)` ; `out.timeRun` = le plus grand `upd` (à égalité : celui qui est arrêté, comme `muscuClock`).
2. `M3_ATOM` (les deux fichiers) : ajouter `"timeRun"` (jamais mélangé champ par champ).
3. `applyRemote` : `timeProjects`, `timeLog` toujours des tableaux.
4. `BK_LISTS` (`12-reglages.js`) : `["timeProjects","Projets (temps)"]`, `["timeLog","Sessions de travail"]` ; vérifier que la restauration et l'export complet les gardent (et `timeRun`).
5. Tests (nouveau `tests/temps-sync.test.cjs` + cas dans `tests/merge.test.js`) : deux appareils — ajout des deux côtés gardé ; modification la plus récente gagne ; suppression qui ne revient pas (avec base, `merge3`) ; démarrer sur A puis arrêter sur B ; démarrages concurrents → le plus récent ; restauration d'une sauvegarde ; anciennes données sans ces clés intactes ; `noteProjects` / `focusSessions` inchangés.

## Écran et logique (Claude)
- Onglet `time` (« Temps ») dans Sid'Note (`GROUPS` perso), vue `#v-time`, source `app/src/shell/29d-temps.js`, styles fin de `site/app.css`, traductions EN.
- Lien Focus : projet choisi avant un Focus = `data.pomo.cfg.proj` ; `recordFocusSession` ajoute la session `f-…` au journal si un projet est choisi.

Fichiers : Codex = `04-…js` (fusion, applyRemote), `core/merge.ts`, `12-reglages.js` (BK_LISTS seulement), tests de synchro. Claude = tout le reste, build et version 87.
