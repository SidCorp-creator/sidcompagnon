---
type: architecture
statut: actif
tags: [architecture, sidmail]
---

# Sid'Mail (Gmail dans Sid'Journée)

- Source `app/src/shell/29e-mail.js`, vue `#v-mail`, fenêtres `#mailConfirm` et `#mailConsent`. Contrat : `docs/v88/contrat-mail.md`.
- Connexion Google Identity Services, scope unique `gmail.modify`, jeton ~1 h **en mémoire seulement**. Projet Google `sidcompagnon-mail` en **mode Test** : voir [[Gmail en mode Test]].
- Liste fermée `GM_ALLOW` : lister, en-têtes, `batchModify`, `trash`. Jamais d'envoi, de brouillon ni de suppression définitive.
- Actions : archive / important / spam / corbeille → toujours `#mailConfirm` (vrai toucher `isTrusted`, `gmRun` appelé à un seul endroit). Lu / non lu (v89) → `gmMark`, étiquette `UNREAD` seule, vrai toucher, sans fenêtre. Case « Tout sélectionner » `#mlAll`.
- v91 : plus aucune IA ne lit les mails (cadre Sid'Bot retiré, [[Retour au connecteur Claude]]).
- Notifications « N nouveaux mails » : proposition dans [[notifications-sidmail]] (pas codée).
- **Sur invitation (v90)** : verrou `#mlLock`, demande `#mailAsk` → fonction `mail-access` (table `mail_access`, mail Resend à Sid), page `site/acces-mail.html` (« Accès ajouté »). Jamais verrouillé si `data.prefs.mailUsed`. Tests `mail-acces`, `mail-access-serveur`.
- Ouverture à tous : voir [[Ouverture de Sid'Mail]].
- Tests : `tests/mail.test.cjs`, `tests/sidbot-mail.test.cjs`.
- Détail d'origine : [[Versions v76-v89]] (§ v88, v89).
