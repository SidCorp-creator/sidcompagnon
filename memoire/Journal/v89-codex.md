---
type: journal
version: 89
qui: Codex
---

# v89 — journal Codex

### 2026-11-25 — Codex — Sid’Mail
Décision : proposer une alerte locale toutes les cinq minutes pendant la connexion Gmail active.
Preuve : documentation officielle Google consultée le 25 novembre 2026, liens dans la proposition.
Fichier : docs/v89/notifications-sidmail.md.

### 2026-11-25 — Codex — Focus
Décision : plafonner chaque bloc au temps de travail configuré. Le préréglage de 60 min en 25/5 produit 55 min de programme.
Preuve : le dernier bloc faisait 30 min dans buildSegs avec la configuration 25/5/60 avant correction.
Fichiers : app/src/shell/15-pomodoro.js, tests/elan-lot-a.cjs.
Vérifié : build isolé `cd app && npm run build`, 4 préréglages et 4 bornes, puis `ELAN_LOT_A_ONLY=1 ELAN_CASE=390-light-react-fr,1280-light-react-fr node tests/elan.js` sur faux backend : les deux passent.
Prochaine étape : relecture Claude, puis rebuild des fichiers générés à l’intégration. Smartphone émulé. Synchro entre comptes/appareils réels non vérifiée.

### 2026-11-25 — Codex — relecture Sid’Mail
Vérifié : diff 9e6e4b9 et ses tests. Le chemin lu/non lu limite le POST aux IDs présents dans gmItems et à UNREAD. Les autres mutations conservent la confirmation.
Suivi : pendant une requête Gmail, une nouvelle sélection pouvait être effacée au retour. Claude a corrigé gmMark pour retirer uniquement les IDs traités.

### 2026-11-26 — Codex — confidentialité FR/EN
Fichiers : site/privacy.html et site/confidentialite.html, avec mention Limited Use dans les deux langues.
Vérifié : 15 sections et 21 lignes d’inventaire par langue. Navigation locale à 320, 390 et 1280 px, clair et sombre, avec la CSP de site/vercel.json. Vercel documente la route sans extension via cleanUrls.
