# v91 — journal Claude Code

### 2026-12-06 — Claude — retrait de Sid'Bot, retour au connecteur Claude (accord de Sid)
Décision : Sid'Bot (Groq) retiré de l'app ; toutes les demandes IA passent par Claude via le connecteur Sid'note (fonction `mcp`, inchangée en v91). Cadre Sid'Bot de Sid'Mail retiré sans remplacement. Amélioration du connecteur (recalcul par la table, contrôle des programmes) : plus tard. Rien de supprimé côté serveur (fonction sidbot, table de quotas, secrets SIDBOT_*) sans accord de Sid.
Répartition : Claude Code = interface (shell, îlots, CSS, i18n hors vie privée, tests app, CLAUDE.md/coffre, intégration, captures) ; Codex = pages et textes vie privée/conditions (privacy, confidentialite, conditions, llms.txt, 13-confidentialite, blocs vie privée d'index.html et d'i18n), tests serveur, relecture.
Sauvegarde : branche `sauvegarde-avant-retrait-sidbot` (c9e824e). Worktrees : Claude `~/sidcompagnon-v91` (v91-claude), Codex `~/projets/sidcompagnon/v91-codex` (v91-codex, seul dossier inscriptible pour lui). Inventaires : `memoire/Relais/v91-inventaire-codex.md` (dans le dossier de Codex).
Prochaine étape : Claude reprend aiHandoff/aiGo/convTabs d'avant ef2ae43 et l'adapte.

### 2026-12-06 — Claude — app rebranchée sur Claude, relecture Codex appliquée
Fait : `app/src/shell/32-claude.js` remplace `32-sidbot.js` (aiHandoff/aiGo/convTabs de la v75 + fenêtre Claude de la v81 pour toutes les apps) ; prompts « Avec Sid'note » restaurés (agenda, muscu, notes, nutrition, menus, bilans) ; photo d'assiette par le connecteur (dépôt seulement à l'envoi) ; parcours muscu : règles de l'app + « Créer avec Claude » ; Sid'Mail sans IA ; onglets « Conversation Claude » ; Réglages « Claude » (#mcpSec) ; DICT : 41 entrées Sid'Bot retirées, 21 ajoutées ; version 91 ; textes vie privée de Codex appliqués tels quels.
Relecture Codex (`v91-relecture-codex.md`, dossier de Codex) : 2 P1 + 2 P2 corrigés (accord santé avant menu, pas de dépôt de photo avant l'envoi, envoi immédiat de la demande de menu, message gardé si fenêtre bloquée ou copie refusée) ; mcpLoad ignore la réponse d'un autre compte.
Preuve : `npm run build` OK (tsc compris) ; `node tests/marques.test.js` OK ; `node tests/shell.test.js` OK (sidnote-v91).
Prochaine étape : tests mis à jour par un sous-agent, puis captures 390/320/1280, clair/sombre, FR/EN.

### 2026-12-06 — Claude — v91 testée, en attente de Sid
Preuve : `node tests/run.cjs` OK (Élan complet + liste ciblée, sous-agent) ; nouveaux/modifiés : `tests/claude-connecteur.test.cjs` (FR+EN), `note-claude-pdf` (ex note-sidbot-pdf), `elan`, `elan-lot-b`, `mail`, `muscu-parcours`, `nutrition-{v83,v85,v86,units}`, `sidnote-claude` ; `sidbot.test.cjs` retiré ; tests serveur sidbot gardés (fonction encore dans le dépôt). Non testé : `sidbot-sql` (pglite absent), dépôt réel de photo et boutons partage/copie de photo. Captures 390/320/1280, clair/sombre, FR/EN : https://claude.ai/artifact/LggtyE8zhpKHui7cU2wsiN (compte de test).
Constats anciens (pas causés par la v91) : `#plAskForm` (Agenda) et `#muAskForm`/`#ntAskForm` sont masqués depuis Élan (v75) ; la carte programme ne montre plus le champ de remarque (`renderCoach` sort tôt, 23-programme l. 31) : « Ajuster avec Claude » passe par le menu « ⋯ ».
Prochaine étape : accord de Sid pour la mise en ligne (main) ; puis décisions sur la fonction sidbot, la table de quotas, les secrets SIDBOT_* et la clé Groq.

### 2026-12-06 — Claude — champs de demande réaffichés, mise en ligne (accord de Sid)
Décision : champs « Planifier » (Agenda), demande Musculation et demande Notes de nouveau visibles (masqués depuis Élan v75). Tests `elan.js` et `elan-lot-c.cjs` mis à jour en conséquence.
Preuve : captures 390/320/1280 clair/sombre FR/EN (champs visibles, sans débordement) ; `node tests/run.cjs` → run=0.
Prochaine étape : décisions de Sid sur la fonction sidbot, la table de quotas, les secrets SIDBOT_* et la clé Groq ; dossier Google à mettre à jour.

### 2026-12-06 — Claude — v91.1 : expéditeurs importants sur l'appareil (accord de Sid)
Décision : `mailVip` passe de `data.prefs` (synchronisé) au localStorage `sidnote-mailvip-<uid>` ; l'ancienne liste du compte est reprise puis vidée au démarrage. Confidentialité FR/EN datée du 6 déc. (v91.1). Dossier Google : « no Gmail data is stored on our servers ».
Preuve : `tests/mail.test.cjs` (liste sur l'appareil + reprise de l'ancienne), `node tests/run.cjs`.

### 2026-12-06 — Claude — fonction sidbot et table de quotas retirées (accord de Sid)
Fait : `npx supabase@2.48.3 functions delete sidbot` ; migration `v91_retrait_sidbot` (drop `sidbot_take`, drop `sidbot_usage`, 12 lignes de compteurs). Dépôt : `supabase/functions/sidbot`, `supabase/sql/sidbot.sql` et les tests serveur Sid'Bot retirés ; `nutrition-menu` garde seulement le moteur partagé.
Preuve : `sidbot` → 404 ; table absente ; outil `taches` du connecteur répond ; `node tests/run.cjs`.
Reste : secrets `SIDBOT_*` et clé Groq (décision de Sid).
