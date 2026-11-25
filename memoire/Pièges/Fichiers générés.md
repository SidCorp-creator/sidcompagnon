---
type: piège
statut: actif
tags: [piege, build]
---
# Fichiers générés

Ne jamais éditer `site/app.js`, `site/react/`, ni les `39b-`/`39c-` : modifier `app/src/…` puis `cd app && npm run build`. Nouveau worktree : `npm ci` d'abord (sinon « tsc: not found »).
