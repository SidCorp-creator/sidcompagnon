---
type: décision
date: 2026-12-06
statut: actif
tags: [decision, claude, connecteur, sidbot]
---
# Retour au connecteur Claude (Sid'Bot retiré)

**Décidé par** : Sid, le 2026-12-06 (v91).
**Quoi** : Sid'Bot (Groq) est retiré de l'app. Toutes les demandes d'IA (agenda, nutrition, musculation, notes) partent chez le Claude de la personne par le connecteur **Sid'note** (fonction Supabase `mcp`), comme avant la v76 : fenêtre « Claude » (`app/src/shell/32-claude.js`), onglet « Conversation Claude » dans chaque app (`data.prefs.aiConv`). Les messages commencent par « Avec Sid'note ». Liens vers claude.ai de nouveau autorisés.
**Ce qui reste sans IA** : table de référence des aliments, Ciqual, Open Food Facts (`aliments`), calcul du profil, création de programme par les règles de l'app.
**Sid'Mail** : plus aucune IA ne lit les mails (cadre Sid'Bot retiré sans remplacement).
**Plus tard** : recalcul des repas du connecteur par la table, contrôle des programmes écrits par le connecteur (redéploiement de `mcp`, accord de Sid).
**Fait le 6 déc. 2026 (accord de Sid)** : fonction Supabase `sidbot` supprimée (`supabase functions delete`), table `sidbot_usage` et fonction SQL `sidbot_take` supprimées (migration `v91_retrait_sidbot`, 12 compteurs, aucun message), code serveur et tests Sid'Bot retirés du dépôt (v91.2). Connecteur `mcp` vérifié après coup.
**En attente de Sid** : secrets `SIDBOT_*` chez Supabase et clé Groq (`secrets/groq.txt`, et chez Groq).
**Remplace** : le choix Sid'Bot de la v76 ; [[Nutrition - la table seulement]] ne vaut plus que pour les calculs locaux (Claude estime lui-même les repas qu'on lui confie).
