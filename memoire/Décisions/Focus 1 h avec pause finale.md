---
type: décision
date: 2026-11-25
statut: actif
tags: [decision, focus]
---
# Focus : 1 h avec une pause finale

Bug : le dernier bloc faisait 30 min (le reste ≤ une pause était ajouté au travail). Choix de Sid : garder la durée choisie, aucun bloc de travail au-dessus de `work`, le reste devient une pause finale (1 h en 25/5 = 25+5+25+5). Code : `buildSegs` ([[Focus]]).
