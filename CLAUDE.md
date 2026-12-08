# Sid'Compagnon — consignes pour Claude Code

PWA perso de Mohamed « Sid » Sidki (éditeur SidCorp), partagée avec ses proches ; chacun a son compte et ses données. Adresse : https://sidcompagnon.com (Vercel, `main` = production).

## Mémoire du projet : le coffre `memoire/`
- **Début de session : lire `memoire/00 Accueil.md` (état, règles d'or, carte), puis seulement les notes liées au lot.** Ne pas lire `memoire/Historique/` en entier (ancien CLAUDE.md complet : chercher par motif).
- Une décision de Sid → `memoire/Décisions/`, un piège vérifié → `memoire/Pièges/` (modèles dans `memoire/Modèles/`, skill `obsidian-markdown`).
- Journal : `memoire/Journal/vNN-claude.md` (Codex : `vNN-codex.md`), entrée courte à chaque étape. L'intégrateur seul met à jour `00 Accueil.md`.
- Le dépôt est **public** : jamais de secret ni de donnée personnelle dans le coffre.

## Règles impératives
- **Demander à Sid avant** : envoi sur `main` (= mise en ligne), suppression de données, changement de chiffrement, migration Supabase, déploiement d'une fonction Supabase, changement dans Google Cloud. Ne jamais casser les données existantes ni le connecteur Claude `mcp`. Si une demande paraît risquée, le dire avant.
- Répondre **en français**, simplement : Sid n'est pas développeur. Regrouper les changements en une version.
- Tester smartphone (390/320 px) et ordinateur (1280 px), clair et sombre, avant de dire « fini » (`memoire/Architecture/Tests.md`).
- `site/app.js` et `site/react/` sont générés : modifier `app/src/`, puis `cd app && npm ci && npm run build`.
- Nouvelle version : `APP_V`, `BUILD`, `CACHE` et « version N » ensemble (`node tests/shell.test.js`).
- Noms de marque (Sid'Compagnon, Sid'Journée, Sid'Forme, Sid'Note), FR + EN seulement, toute chaîne visible a sa traduction EN dans `DICT` ; interface : skill `sid-charte` et `docs/refonte/charte.md`.
- IA = le Claude de la personne, par le connecteur « Sid'note » (fonction `mcp`, v91 : Sid'Bot retiré) ; messages « Avec Sid'note… », liens vers claude.ai autorisés. Jamais de mot de passe, document ni note secrète dans un message ; aucune bascule vers un service payant.
- Secrets dans `~/sidcompagnon/secrets/` : jamais lus à l'écran, jamais committés.

## Éditeur de notes (Sid'Note, v92)
- Une seule feuille continue `.note-sheet` qui s'arrête après le texte ; repères « page N » (`.note-break`, format A4) posés entre deux lignes par `notePagesSchedule` (`29-notes-libres.js`). Plus de feuilles séparées ni de « 1 / N ». Tests `notes-pages`, `notes-v81`, `notes-puces`.
- Annuler/Rétablir : historique propre (`38a-annuler-notes.js`, en mémoire, par note) ; boutons `#rtUndo`/`#rtRedo` en tête de `#rtBar`, Ctrl/Cmd+Z ; tout changement du texte passe par `noteInput()` (qui l'enregistre dans l'historique). Une mise à jour venue d'un autre appareil remet l'historique à zéro. Test `notes-annuler`.
- Téléphone (≤ 600 px) : feuille seule (pas de carte autour), marges 8/16 px, bandeau et heure cachés clavier ouvert (`html.kb-open`, accord de Sid). Le texte d'une note n'est jamais traduit (`.note-rt` dans `NOTR`).

## Travail à deux (Claude Code + Codex)
- Skills `sid-relais` et `gestion-contexte-tokens` ; relais par tmux-bridge ≤ 10 lignes (piège : `memoire/Pièges/Codex occupé - Tab.md`).
- Un worktree par agent et par version ; un seul `node tests/run.cjs` à la fois.
