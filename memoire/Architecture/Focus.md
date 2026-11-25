---
type: architecture
statut: actif
tags: [architecture, focus]
---

# Focus (Pomodoro, Sid'Journée)

- Source `app/src/shell/15-pomodoro.js`. Données `data.pomo = {cfg:{work,brk,total,proj}, run, log}`. Préréglages `PRESETS = [60,90,120,180]`.
- `buildSegs` : aucun bloc de travail ne dépasse `work` ; le reste devient la pause finale. Voir [[Focus 1 h avec pause finale]].
- `locate`, `workDone`, `tickPomo`, `finishPomo` → `tmFromFocus` (feuille de temps, temps de travail sans pauses).
- Synchro multi-onglets / appareils : `tests/chrono-persistant.test.cjs`. Parcours Élan : `tests/elan-lot-a.cjs`.
- Piège : [[Focus position ou cycle instable]].
