---
type: architecture
statut: actif
tags: [architecture, sidbot, nutrition]
---

# Sid'Bot et nutrition

- Sid'Bot : `app/src/shell/32-sidbot.js`, fonction Supabase `sidbot` (Groq, ZDR activé), secrets `SIDBOT_*`. Il propose, la personne valide.
- Nutrition : **la table, rien que la table** ([[Nutrition - la table seulement]]). Table `supabase/functions/_shared/nutrition-table.js`, catalogue Ciqual, copies générées par `app/scripts/build-muscu-engine.mjs`.
- Tests : `tests/nutrition-{table,sidbot,v83,v85,v86,menu,mcp,units}`, `sidbot`, `sidbot-serveur`.
- Détail : [[Versions v76-v89]] (§ v85, v86).
