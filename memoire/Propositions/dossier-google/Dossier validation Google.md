---
type: proposition
date: 2026-11-26
statut: en attente de Sid
tags: [sidmail, google]
---

# Dossier de validation Google pour Sid'Mail

But : que n'importe quelle adresse Gmail puisse se connecter, sans être ajoutée à la main. Décision de Sid du 26 nov. 2026 (remplace « rester en mode Test » du 25 nov.).

## 0. Choix de Sid (26 nov. 2026) : **option A, Sid'Bot garde les mails** (« c'est la plus-value »)

Conséquence : l'audit de sécurité CASA est presque sûrement demandé par Google après l'examen. On ne le commande **pas** avant : Google indique le niveau exigé (souvent niveau 2), puis Sid demande des devis aux laboratoires agréés.

Rappel du contexte :

Google : « If you store or transmit restricted scope data on servers, then you need to complete a security assessment » (https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification).

Aujourd'hui, la liste des mails reste dans le navigateur, SAUF quand on pose une question à Sid'Bot sur ses mails : jusqu'à 20 extraits (expéditeur, objet, date, 300 caractères) passent par la fonction Sid'Bot (Supabase) puis par Groq.

| Option | Audit de sécurité (CASA) | Ce qu'on perd |
|---|---|---|
| **A. Garder Sid'Bot sur les mails** | Presque sûrement exigé, payant, chaque année (prix à demander à un laboratoire agréé : https://www.appdefensealliance.org/standards/casa) | rien |
| **B. Retirer Sid'Bot de l'onglet Mails** (recommandé) | Probablement pas exigé : aucune donnée Gmail ne quitte le navigateur. Google décide quand même. | « Demander à Sid'Bot » dans Mails |



## 1. Ce que Claude et Codex préparent dans l'app (une version, avec ton accord)

1. Version **anglaise** de la page de confidentialité (les examinateurs de Google lisent l'anglais), avec la phrase exacte demandée par Google (texte en § 3).
2. Sur la page d'accueil publique (avant connexion) : une phrase qui décrit Sid'Mail et un lien visible vers la confidentialité. Google refuse une page d'accueil qui n'est qu'un écran de connexion sans explication.

## 2. Ce que tu fais toi (je te guide clic par clic, après la nouvelle version)

1. **Prouver que sidcompagnon.com est à toi** : Google Search Console (https://search.google.com/search-console) → Ajouter une propriété → « Domaine » → sidcompagnon.com → ajouter le code TXT chez **Hostinger** (ton domaine y est géré : hPanel → Domaines → sidcompagnon.com → DNS / Nameservers → ajouter un enregistrement TXT). À faire avec le **même compte Google** que le projet `sidcompagnon-mail`.
2. **Google Cloud → projet `sidcompagnon-mail` → Google Auth Platform** :
   - *Branding* : nom « Sid'Compagnon », logo `logo-120.png` (dans ce dossier), e-mail d'assistance, page d'accueil `https://sidcompagnon.com`, confidentialité `https://sidcompagnon.com/privacy` (version anglaise, v89.1), conditions `https://sidcompagnon.com/conditions`, domaine autorisé `sidcompagnon.com`, e-mail de contact développeur.
   - *Data access* : garder uniquement `https://www.googleapis.com/auth/gmail.modify`, coller la justification (§ 3).
   - *Audience* : « Publish app » (seulement à ce moment-là), puis « Prepare for verification » / envoyer.
3. **Vidéo** (§ 4) sur YouTube en « Non répertoriée », lien collé dans la demande.
4. Répondre aux e-mails de Google (ils écrivent souvent pour demander une précision ; sans réponse, la demande est fermée).

Durée : 2-3 jours pour la marque, puis environ 6 semaines pour le scope restreint, sans garantie. À refaire chaque année. Pendant ce temps, les utilisateurs de test continuent comme avant.

## 3. Textes à coller (en anglais)

**Justification du scope `gmail.modify`**
> Sid'Compagnon is a personal organiser (calendar, tasks, notes) used by its author and his family and friends. Its "Mails" tab is a lightweight Gmail client that lets the signed-in user triage their own inbox: it lists recent messages (sender, subject, date, snippet), and on the user's explicit action marks messages as read or unread, archives them, marks them as important, reports them as spam, or moves them to the trash (recoverable for 30 days). These actions modify message labels (messages.batchModify) and move messages to the trash (messages.trash), which requires gmail.modify; gmail.metadata and gmail.labels do not allow modifying messages, and gmail.readonly does not allow any change. The app never sends, drafts, imports or permanently deletes email, never reads message bodies or attachments, and every archive, spam, important or trash action is confirmed by the user in a dialog listing the affected messages. Gmail data is fetched directly by the user's browser with a short-lived access token kept in memory only (about one hour); it is never stored by Sid'Compagnon. Optionally, when the user explicitly asks the built-in assistant (Sid'Bot) a question about their inbox, the metadata of at most 20 listed messages (sender, subject, date, 300-character snippet — never bodies or attachments) is sent over HTTPS to our Supabase Edge Function (EU, Frankfurt) and to our AI inference provider Groq under a zero-data-retention agreement, used only to answer that question, not stored, not used for advertising and not used to train any AI model. The assistant can only suggest actions; the user must confirm each one.

**Phrase obligatoire (page de confidentialité, anglais)**
> Sid'Compagnon's use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.

**Description courte de l'app**
> Sid'Compagnon is a free personal organiser (calendar, tasks, notes, workouts and nutrition) with an optional Gmail inbox view to triage one's own email.

## 4. Scénario de la vidéo (2 à 3 minutes, sur ordinateur, interface en anglais)

1. Ouvrir `https://sidcompagnon.com`, se connecter, montrer la page d'accueil et le lien de confidentialité.
2. Aller dans Sid'Journée → Mails → « Connect my Gmail inbox ».
3. **Montrer l'écran de consentement Google en entier, avec la barre d'adresse visible** (Google veut voir le `client_id` dans l'adresse) et le nom « Sid'Compagnon ».
4. Accepter, montrer la liste des mails.
5. Montrer chaque action : cocher un mail → Mark read / Mark unread ; « Select all » ; Archive → fenêtre de confirmation → Confirm ; Important ; Spam ; Trash (montrer que les mails sont dans la corbeille de Gmail, récupérables).
6. Montrer qu'il n'existe aucun bouton pour envoyer, répondre ou supprimer définitivement.
7. « Disconnect my inbox from this device », puis montrer où retirer l'accès dans le compte Google (Security → Third-party apps).

## 5. Après la validation

- Retirer de l'app le message « Sid'Mail est en essai… demande à Sid de t'ajouter ».
- Rappel annuel de revalidation (à noter dans l'agenda de Sid).

Sources lues le 25-26 nov. 2026 : https://support.google.com/cloud/answer/13463817 · https://support.google.com/cloud/answer/13464323 · https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification · https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.messages/modify
