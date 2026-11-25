---
type: architecture
statut: actif
tags: [architecture, supabase]
---

# Supabase (backend)
- Projet : `https://eloeoaidgbkygazwjwiu.supabase.co`. La clé publique (publishable) est dans `index.html`, ce qui est normal. **Ne jamais mettre la clé secrète ou service_role dans le site.**
- Organisation Supabase : « SidCorp », offre gratuite. Région de la base : **eu-central-1 (Francfort)**. Un connecteur Supabase peut être relié à Claude (SQL, fonctions, journaux) ; il ne gère pas les réglages Auth (Site URL, SMTP, mots de passe compromis) : ceux-là se font dans le tableau de bord. La confirmation par e-mail est désactivée.
- Pas de supabase-js : tout passe par `fetch` (fonction `api()`).
  - Auth GoTrue : `/auth/v1/signup`, `token?grant_type=password|refresh_token`, `/auth/v1/user`, `/auth/v1/logout`.
  - Données : table `user_data(user_id, data jsonb, updated_at)`, en upsert PostgREST (`Prefer: resolution=merge-duplicates`). Toutes les données d'un utilisateur tiennent dans un seul JSON.
  - Storage : bucket privé `documents`, chemin `<uid>/<docId>.pdf`, 50 Mo max. Règles par dossier dans `supabase/sql/documents.sql`.
  - Fonction `horaire` : relaie le lien iCal (UMons/HyperPlanning), car le navigateur ne peut pas le lire directement. Elle vérifie que l'utilisateur est connecté. Réglage Supabase : « Verify JWT with legacy secret » est sur OFF.
  - Fonction `nutrition` (v20) : relais vers l'API Claude (`claude-opus-5-5`, sorties JSON structurées, `fallbacks: "default"`). Trois demandes : `profil` (métabolisme, besoins, macros), `aliment` (calories de ce qu'on mange), `menu`. Secret Supabase `ANTHROPIC_API_KEY` obligatoire (jamais dans le site). Limite : 60 appels par personne et par jour (`NUTRITION_DAILY_LIMIT`), compteur `nutrition_hit()` de `nutrition.sql`.
  - Fonction `rappels` (v22) : appelée toutes les 5 min par pg_cron (`notifications.sql`). Pour chaque personne abonnée (`push_subscriptions`), lit `data.prefs.notif.leads` (minutes avant, défaut 1440 = la veille) et `data.tasks` (heure de Bruxelles ; sans heure = 8 h ; ni faites, ni annulées, ni cours iCal). Anti-doublon : table `push_sent`. Secrets Supabase `VAPID_PUBLIC` / `VAPID_PRIVATE` (valeurs de `secrets/vapid.json`) ; le secret du cron est généré par le SQL dans Vault (`sidnote_cron`, lu par `sidnote_cron_secret()`), rien à recopier. Verify JWT : OFF.
- Comptes historiques : les anciens comptes « pseudo » utilisent `slug@sidnote.netlify.app`. Une migration vers l'e-mail est proposée dans Réglages.

Fonctions déployées avec `npx supabase@2.48.3 functions deploy <nom> --no-verify-jwt --use-api --project-ref eloeoaidgbkygazwjwiu` — **toujours avec l'accord de Sid**. Voir [[Rien d'irréversible sans Sid]].
