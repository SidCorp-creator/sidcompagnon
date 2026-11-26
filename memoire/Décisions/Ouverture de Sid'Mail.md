---
type: décision
date: 2026-11-25
statut: actif
tags: [decision, sidmail]
---
# Ouverture de Sid'Mail à tous — validation Google demandée

**26 nov. 2026** : Sid veut que n'importe qui puisse se connecter → préparer la validation Google : [Dossier validation Google](../Propositions/dossier-google/Dossier%20validation%20Google.md). Outlook écarté pour l'instant (tenant Azure + carte, maintien après l'essai non garanti par écrit). *(25 nov. : « rester en mode Test », remplacé.)*

Recherche du 25 nov. 2026 (docs officielles, liens dans [[v89-claude]]) :
- Gmail : aucune autorisation plus légère que `gmail.modify` ne permet lu / archive / spam / corbeille. Publication = vérification de la marque + du scope restreint (≈ 6 semaines, chaque année) ; audit CASA peut-être évité car rien ne passe par un serveur (Google décide), sinon ≈ 540-720 $/an (non confirmé).
- Outlook : Graph `Mail.ReadWrite` en SPA + PKCE, gratuit, ouvert aux comptes perso ; comptes pro → vérification d'éditeur gratuite.
- IMAP / mot de passe d'application : écarté (serveur qui garde des secrets).
Recommandation donnée : rester en mode Test, ajouter Outlook si Sid le veut.
