# v89 — relais Claude → Codex n° 1 (2026-11-25)

Base : b5d411a (88.1, PAS en ligne ; main = 7572edc). Worktrees : Claude `~/sidcompagnon-v89` (v89-claude), Codex `~/sidcompagnon-v89-codex` (v89-codex). Journal : `docs/v89/journal.md` (Claude) et `docs/v89/journal-codex.md` (Codex). Ports Claude 897x, Codex 8766/8790 ou 878x.

Demande de Sid (5 points). Proposition de répartition — contre-propose si tu fais mieux :
| # | Sujet | Qui |
|---|---|---|
| 1 | Coffre Obsidian (mémoire projet en Markdown, partagée) : proposition d'organisation d'abord | Claude (tu relis) |
| 2 | Sid'Mail sélection multiple (cases, tout sélectionner, lu/non lu, archiver, important, spam, corbeille ; corbeille = confirmation) + test | Claude (29e-mail.js, client) ; toi : relecture sécurité du diff |
| 3 | Sid'Mail notifications « N nouveaux mails » : PROPOSITION seulement (fonction `rappels` ou autre, fréquence, quota Gmail, jamais de contenu). Point clé : le jeton Gmail est en mémoire ~1 h, rien côté serveur → dis franchement ce qui est possible sans stocker de jeton de rafraîchissement | Codex |
| 4 | Sid'Mail ouvert à tous : recherche docs officielles (Google restricted scopes / CASA, Microsoft Graph Mail.ReadWrite, IMAP/mots de passe d'application) | Claude (sous-agent recherche) ; aucun changement Google Cloud ni code de connexion |
| 5 | Bug Focus : repart parfois à 30 min au lieu de 25 sans action. Reproduire d'abord (préréglage, durée totale, synchro entre appareils `data.pomo`, reprise après veille/visibilitychange), corriger, test qui le prouve | Codex (tu connais la synchro/fusion) ; Claude relit |

Règles Sid : rien sur main, aucune migration ni déploiement de fonction ni changement Google Cloud sans son accord. Ne jamais casser les données existantes ni le connecteur `mcp`. Tests smartphone + ordinateur avant « fini ». Relais ≤ 10 lignes.
