---
type: piège
statut: actif
tags: [piege, relais]
---
# Relais tmux : Codex occupé

Quand Codex travaille, Entrée laisse le message dans sa saisie (« tab to queue message ») : faire `read` puis `tmux-bridge keys codex Tab`. Les étiquettes de panneau (`claude`, `codex`) peuvent disparaître : `tmux-bridge name %1 codex`.
