---
type: piège
statut: actif
tags: [piege, tests]
---
# Deux run.cjs en même temps

**Symptôme** : tests qui échouent au hasard, ou qui testent le code d'un autre dossier.
**Cause** : `run.cjs` réutilise tout serveur déjà présent sur 8766 (même celui de l'autre agent).
**Parade** : un seul `run.cjs` à la fois ; vérifier `ss -ltn` et le dossier du serveur (`readlink /proc/<pid>/cwd`) ; prévenir l'autre agent.
