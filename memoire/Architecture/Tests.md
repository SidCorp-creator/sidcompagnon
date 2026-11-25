---
type: architecture
statut: actif
tags: [architecture, tests]
---

# Tests

- Série complète : `LD_LIBRARY_PATH=~/.local/share/refonte-libs/usr/lib/x86_64-linux-gnu node tests/run.cjs` (serveur 8766 + faux Supabase 8790). S'arrête au premier échec : relancer ensuite les tests ciblés un par un.
- Test isolé : `SID_SITE_PORT=89xx SID_MOCK_PORT=89xx node tests/serve.js` puis `node tests/<nom>.test.cjs` (Claude 89xx, Codex 87xx/88xx ; vérifier `ss -ltn`).
- Élan par configuration : `ELAN_LOT_A_ONLY=1 ELAN_CASE=390-light-react-fr,1280-dark-react-fr node tests/elan.js`.
- Version : `node tests/shell.test.js`. Noms : `node tests/marques.test.js`.
- Smartphone = 390 et 320 px, ordinateur = 1280 px, clair et sombre, React et secours. Seul Chromium : Safari jamais vérifié.
- `tests/smoke.js` est obsolète depuis Élan.
- Pièges : [[Deux run.cjs en même temps]], [[Tuer serve.js par PID]], [[Focus position ou cycle instable]].
