---
type: proposition
date: 2026-11-26
mis_a_jour: 2026-12-06 (v91 : plus d'IA sur les mails)
statut: en attente de Sid
tags: [sidmail, google]
---

# Dossier de validation Google pour Sid'Mail

But : que n'importe quelle adresse Gmail puisse se connecter, sans être ajoutée à la main. Décision de Sid du 26 nov. 2026 (remplace « rester en mode Test » du 25 nov.).

## 0. Situation depuis la v91 (6 déc. 2026) : **plus aucune IA ne lit les mails**

Le 26 nov., Sid avait choisi l'option A (Sid'Bot garde les mails, audit CASA presque sûr). Le 6 déc. 2026, Sid a retiré Sid'Bot de toute l'app ([[Retour au connecteur Claude]]) : le cadre « Demander à Sid'Bot » de l'onglet Mails a disparu **sans remplacement**, et le connecteur Claude Sid'note n'a aucun accès aux mails. On est donc de fait dans l'**option B**.

Google : « If you store or transmit restricted scope data on servers, then you need to complete a security assessment » (https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification).

Ce qui passe encore par nos serveurs (vérifié dans le code v91, `app/src/shell/29e-mail.js`) :
- **Rien du contenu des mails** : liste, objets, extraits restent dans le navigateur ; le jeton Google reste en mémoire environ 1 h.
- **Une seule exception : la liste des « expéditeurs importants »** (`data.prefs.mailVip`, adresses e-mail que la personne coche) est gardée dans les réglages du compte, donc chez Supabase. La page de confidentialité le dit déjà (« Only senders you mark as important are saved to your account »).
- La demande d'accès à Sid'Mail (`mail-access`) garde l'adresse Gmail demandée, mais elle est tapée par la personne : elle ne vient pas de l'API Gmail.

Conséquence : l'audit CASA devient **peu probable**, mais Google décide. La liste des expéditeurs importants pourrait être vue comme « des données Gmail stockées sur un serveur ». **Recommandation (à décider par Sid)** : la garder seulement sur l'appareil (petite version 91.1), pour pouvoir écrire sans réserve « no Gmail data is stored on our servers ». Sinon, garder la phrase honnête du § 3 telle quelle.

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
> Sid'Compagnon is a personal organiser (calendar, tasks, notes) used by its author and his family and friends. Its "Mails" tab is a lightweight Gmail client that lets the signed-in user triage their own inbox: it lists recent messages (sender, subject, date, snippet), and on the user's explicit action marks messages as read or unread, archives them, marks them as important, reports them as spam, or moves them to the trash (recoverable for 30 days). These actions modify message labels (messages.batchModify) and move messages to the trash (messages.trash), which requires gmail.modify; gmail.metadata and gmail.labels do not allow modifying messages, and gmail.readonly does not allow any change. The app never sends, drafts, imports or permanently deletes email, never reads message bodies or attachments, and every archive, spam, important or trash action is confirmed by the user in a dialog listing the affected messages. Gmail data is fetched directly by the user's browser with a short-lived access token kept in memory only (about one hour). Message lists, subjects and snippets are never sent to or stored on Sid'Compagnon's servers; the only Gmail-derived data saved to the user's account is the list of sender addresses the user explicitly marks as "important", used solely to sort that user's inbox. No Gmail data is sent to any AI service or third party, used for advertising, or used to train any AI model.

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
6. Montrer qu'il n'existe aucun bouton pour envoyer, répondre ou supprimer définitivement, ni aucune IA dans l'onglet Mails (depuis la v91).
7. « Disconnect my inbox from this device », puis montrer où retirer l'accès dans le compte Google (Security → Third-party apps).

## 5. Après la validation

- Retirer de l'app le message « Sid'Mail est en essai… demande à Sid de t'ajouter ».
- Rappel annuel de revalidation (à noter dans l'agenda de Sid).

Sources lues le 25-26 nov. 2026 (pas relues pour la v91) : https://support.google.com/cloud/answer/13463817 · https://support.google.com/cloud/answer/13464323 · https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification · https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.messages/modify
