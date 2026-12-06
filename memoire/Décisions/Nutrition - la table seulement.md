---
type: décision
date: 2026-11-17
statut: actif (calculs locaux seulement depuis la v91)
tags: [decision, nutrition]
---
# Nutrition : la table, rien que la table

Sid'Bot ne demande jamais calories ni macros et n'en invente pas : valeurs uniquement depuis la table de référence (Ciqual 2025 puis USDA ; avoine 374/13,4/60/7 fixée par Sid). Aliment absent → proposer des proches, jamais de substitution automatique. Exception non tranchée : le connecteur `mcp` (`noter_repas`).
