---
type: piège
statut: actif
tags: [piege, deploiement]
---
# Version : quatre endroits ensemble

`APP_V` (`app/src/shell/04-…js`), `BUILD` (`46-demarrage.js`), `CACHE` (`site/sw.js`), texte « version N » (`site/index.html`), puis `cd app && npm run build`. Sinon l'app se recharge au démarrage. Contrôle : `node tests/shell.test.js`.
