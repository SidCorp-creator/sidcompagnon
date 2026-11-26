---
type: journal
version: 90
qui: Codex
---

# v90 — journal Codex

### 2026-11-26 — Codex — demande d’accès Sid’Mail
Serveur : quota SQL glissant (10 min / 24 h), décision atomique, lien de 30 jours. Un échec Resend consomme une tentative et peut laisser la demande en attente. Une nouvelle demande remplace le lien précédent.
Confidentialité : seule la dernière demande est conservée jusqu’à suppression du compte. Resend reçoit les deux adresses pour prévenir Sid. [Traitement Resend](https://resend.com/security/gdpr)
Vérifié : `node tests/mail-access-serveur.test.cjs` (5 réussites, base et Resend simulés). Pages FR/EN à 320, 390 et 1280 px, clair et sombre. Clés du résumé dans DICT vérifiées.
Intégration : reconstruire le shell. Avec accord de Sid, appliquer le SQL et déployer mail-access avec `--no-verify-jwt` (authentification par action). Configurer RESEND_API_KEY, éventuellement RESEND_FROM et SIDMAIL_ADMIN_EMAIL. Migration et fonction non testées sur Supabase.
