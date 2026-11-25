---
type: piège
statut: actif
tags: [piege, tests]
---
# Tuer serve.js par PID

**Symptôme** : la commande se tue elle-même.
**Cause** : `pkill -f tests/serve.js` trouve aussi la commande qui contient ce texte.
**Parade** : garder le PID (`node tests/serve.js & SP=$!` … `kill $SP`).
