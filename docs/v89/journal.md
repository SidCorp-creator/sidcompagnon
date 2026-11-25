# v89 — journal Claude

### 2026-11-25 — Claude — départ
Décision : base b5d411a (88.1 locale, pas en ligne ; main = 7572edc). Worktrees ~/sidcompagnon-v89 (Claude) et ~/sidcompagnon-v89-codex (Codex). Répartition acceptée par Codex : Claude 1 (Obsidian), 2 (sélection Sid'Mail), 4 (recherche ouverture) ; Codex 3 (notifications, proposition) et 5 (bug Focus 30/25).
Fichiers : docs/v89/relais-claude-01.md.

### 2026-11-25 — Claude — point 2, sélection multiple Sid'Mail
Décision : case « Tout sélectionner » (#mlAll, état partiel), boutons « Marquer lu / non lu » (gmMark : batchModify sur la seule étiquette UNREAD, vrai toucher exigé, pas de fenêtre car réversible) ; archiver / important / spam / corbeille passent toujours par #mailConfirm (règle v88 gardée, plus stricte que la demande). Rien ne permet d'envoyer.
Preuve : `node tests/mail.test.cjs` (SID_SITE_PORT=8971) → « mail OK » en 390/320/1280 clair et sombre.
Fichiers : app/src/shell/29e-mail.js, site/index.html (#mlAll, data-mlmark), site/i18n.js (5 chaînes EN), site/app.css (.ml-all), tests/mail.test.cjs.
Prochaine étape : relecture sécurité par Codex.

### 2026-11-25 — Claude — point 4, ouverture de Sid'Mail (recherche, aucun changement)
Preuve : docs Google support.google.com/cloud/answer/13463817, 13464323, developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification, …/gmail/api/reference/rest/v1/users.messages/modify ; Microsoft learn.microsoft.com/…/graph/permissions-reference#mailreadwrite et …/publisher-verification-overview (lus le 25 nov. 2026 par un sous-agent).
Décision proposée à Sid : rester en mode Test pour les proches ; Outlook (Graph Mail.ReadWrite, SPA + PKCE) gratuit et ouvert aux comptes perso ; vérification Gmail possible si Sid le veut (≈ 6 semaines, chaque année ; audit CASA peut-être évité car rien ne passe par un serveur, sinon ≈ 540-720 $/an non confirmé). IMAP / mot de passe d'application écartés (serveur avec secrets).
