---
type: architecture
statut: actif
tags: [architecture, claude, connecteur, nutrition]
---

# Claude (connecteur Sid'note) et nutrition

- v91 : [[Retour au connecteur Claude]]. Client : `app/src/shell/32-claude.js` (`aiHandoff`, `aiGo`, `convTabs`, fenêtre `#ncSheet`, raccourci du connecteur, adresses `mcp_tokens`). Serveur : fonction `mcp` (Sid'note 1.9.0), inchangée en v91.
- Point d'entrée unique : `aiHandoff(prompt, topic)` avec topic `agenda|nutri|muscu|note`. Conversation reliée (`data.prefs.aiConv[topic]`) : projet → message pré-écrit, conversation → message copié.
- Photo d'assiette : déposée dans Storage `documents/<uid>/repas-…`, renommée `envoi-…` à l'envoi, lue puis effacée par `mcp` (`photo_repas`, `nutrition_journee`). Seulement si le connecteur est confirmé (`data.prefs.aiOk`).
- Menus : demande gardée dans `NU().menuRequest`, montrée par `nutrition_journee`, contrôlée par `enregistrer_menu`.
- Nutrition locale (sans IA) : table `supabase/functions/_shared/nutrition-table.js`, Ciqual, Open Food Facts (`aliments`) ([[Nutrition - la table seulement]]).
- Ancien Sid'Bot : fonction `sidbot` encore dans le dépôt et en ligne, plus appelée par l'app ; retrait sur décision de Sid.
- Tests : `tests/claude-connecteur`, `sidnote-claude`, `nutrition-{table,v83,v85,v86,menu,mcp,units}`.
