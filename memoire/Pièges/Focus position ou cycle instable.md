---
type: piège
statut: actif
tags: [piege, tests, focus]
---
# Focus « position » au lieu de « cycle » (Élan)

**Symptôme** : `tests/elan.js` échoue parfois sur le Focus sous la charge de la série complète.
**Cause** : minutage ; la configuration passe seule (3/3).
**Parade** : relancer la configuration seule avec `ELAN_CASE`. Même chose pour `chrono-persistant` sous charge — mais s'il échoue **seul**, c'est un vrai problème (v89 : il dépendait de l'ancien bloc allongé).
