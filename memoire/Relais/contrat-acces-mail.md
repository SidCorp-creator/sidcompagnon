---
type: relais
version: 90
statut: en cours
tags: [sidmail, contrat]
---

# Contrat — demande d'accès à Sid'Mail (v90)

Choix de Sid (26 nov. 2026) : Sid'Mail visible mais **verrouillé** ; bouton « Demander l'accès » ; la personne saisit l'adresse Gmail qu'elle veut connecter ; **mail automatique** à `sidcorp.contact@gmail.com` (compte demandeur + adresse demandée) ; Sid ajoute l'adresse dans Google (utilisateurs de test) puis touche **« Accès ajouté »** → Sid'Mail se déverrouille chez la personne. La validation Google continue en parallèle ([[Dossier validation Google]]).

Le verrou est un confort d'écran : la vraie barrière reste la liste des utilisateurs de test de Google.

## Serveur — Codex
- SQL `supabase/sql/mail-access.sql` (migration **non appliquée** sans accord de Sid) : table `public.mail_access` (`user_id uuid pk → auth.users on delete cascade`, `gmail text not null`, `status text check in ('pending','approved','refused')`, `token_hash text` (SHA-256 du jeton, jamais le jeton en clair), `requested_at`, `decided_at`). RLS activée ; `select` de sa propre ligne seulement ; aucune écriture directe par le client.
- Fonction Edge `mail-access` (**non déployée** sans accord), CORS `https://sidcompagnon.com` + localhost de test :
  - `POST {action:"status"}` (JWT) → `{status:"none"|"pending"|"approved"|"refused", gmail?, requested_at?}`.
  - `POST {action:"request", gmail}` (JWT) → adresse normalisée (minuscules, trim, ≤ 254, regex e-mail ; `@gmail.com`/`@googlemail.com` **ou** autre domaine accepté — Google Workspace possible), refuse si `approved` ; limite : 1 envoi de mail par compte / 10 min et 5 / jour → `429 rate_limited`. Nouveau jeton aléatoire 32 octets (base64url) ; mail via Resend → `{status:"pending"}`.
  - `POST {action:"decide", token, decision:"approve"|"refuse"}` (sans JWT, jeton seul, comparaison du hachage en temps constant, jeton à usage unique, expire après 30 jours) → `{ok:true, gmail, decision}`. Jamais d'action par GET (les lecteurs de mail ouvrent les liens tout seuls).
  - Le compte de Sid n'a pas de cas spécial côté serveur.
- Mail (Resend, secret `RESEND_API_KEY` saisi par Sid dans Supabase ; expéditeur `onboarding@resend.dev`, destinataire fixe `SIDMAIL_ADMIN_EMAIL` = sidcorp.contact@gmail.com, jamais l'adresse fournie par le client) : objet « Sid'Mail : demande d'accès » ; corps texte : e-mail du compte Sid'Compagnon, adresse Gmail demandée, date, étapes « 1. Ajoute l'adresse dans Google Cloud → Audience → Utilisateurs de test. 2. Touche : https://sidcompagnon.com/acces-mail#t=<jeton> ». Contenu échappé (aucune injection d'en-tête ni HTML).
- Tests Node `tests/mail-access-serveur.test.cjs` (fetch Resend et base simulés) : validation, limites, jeton haché, usage unique, expiration, aucun GET qui décide, destinataire fixe.

## Client — Claude Code
- `29e-mail.js` : à l'ouverture de Mails, `status`. `approved` → écran actuel. Sinon carte verrouillée « Sid'Mail sur invitation » + « Demander l'accès » → fenêtre `#mailAskSheet` (champ adresse, rempli avec l'e-mail du compte s'il est Gmail) → `request` → « Demande envoyée le … ». `refused` → message + nouvelle demande possible. Mode essai / hors ligne : message clair.
- Ne casse personne : une personne qui a déjà donné son accord Sid'Mail sur cet appareil (`data.prefs.mailConsent`) n'est pas verrouillée. Le compte de Sid est déverrouillé par sa ligne `approved` (posée par Sid via le lien, ou par la migration avec son accord).
- Page publique `site/acces-mail.html` (FR/EN) : lit `#t=` (puis efface le fragment ; `?t=` accepté aussi), affiche deux boutons « Accès ajouté » / « Refuser » → `decide` en POST ; résultat affiché.
- Confidentialité FR/EN : Resend (États-Unis) reçoit l'e-mail du compte et l'adresse demandée, pour prévenir Sid ; durée de conservation de `mail_access`.
- Tests `tests/mail-acces.test.cjs` (fonction simulée), 390/320/1280, clair/sombre, FR/EN.

## Ajouts acceptés (Codex, 26 nov.)
- Quota réservé et jeton consommé **atomiquement en SQL** ; un échec Resend compte dans le quota.
- `select` client limité aux colonnes publiques (jamais `token_hash`).
- Jeton dans le fragment `#t=` (hors journaux HTTP).
- `RESEND_FROM` configurable ; destinataire fixe côté serveur.
