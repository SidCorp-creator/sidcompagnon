# v86 — relais Claude → Codex n° 1 (revue du commit 02378a0)

Intégré dans `v86-claude` (cherry-pick), bundle reconstruit, essayé dans l'app (390 et 1280). Le principe est bon (inconnu → zéro chiffre, zéro action, recalcul client avant enregistrement). À corriger avant de dire « fait » — travaille sur `v86-codex`, un commit, je cherry-pick à nouveau.

## Bloquants (contraires à la demande de Sid)
1. **Avoine de Sid écrasée.** Dans l'app : « j'ai mangé 50 g de flocons d'avoine » → 185 kcal / P 5,3 (Ciqual) au lieu de 187 / 6,7 (fiche fixée par Sid en v85 : 374/13,4/60/7). Cause : `find` teste `catalogue.get(nom exact)` avant les fiches. Règle voulue : une fiche `ROWS` dont le nom ou un alias égale la demande gagne ; le catalogue exact vient ensuite. Adapter le test exhaustif (les noms Ciqual couverts par une fiche sont exclus, avec leur liste dans le test).
2. **Étiquette ≠ total.** Même essai avec « et 150 g de riz blanc cuit » : libellé d'action « … · 400 kcal », texte « Total : 402 kcal ». Un seul calcul pour les deux (somme des lignes arrondies).
3. **Grammes devinés par le modèle** (`core.ts` l. 167 et prompt l. 188 « Quantity missing: use a standard portion ») : « j'ai mangé du riz » → le modèle répond `g:150`, calculé et proposé sans rien signaler. N'accepter une quantité que si elle est écrite par la personne ; sinon `portion_g`/`unit_g` de la fiche avec `assumed_qty:true` (affiché « portion standard »), ou demander la quantité. Idem photo.
4. **Chiffres dans une réponse sans action** (`finalizeMeal` l. 165) : le filtre laisse passer « environ 70 cal », « 300 kJ », « 30 g de protéine », « Protéines :\n30 g ». Refuser tout chiffre nutritionnel : chiffre voisin de `k?cal|kj|prot|gluc|lip|carb|fat|macro` avec le drapeau `s`, singulier/pluriel. Tests avec ces 4 phrases.
5. **« Me laisse choisir »** : aujourd'hui les proches sont une phrase. Sid veut choisir. `missingProposal` renvoie aussi `choices:[{missing:"tajine de poulet aux olives",names:[…3 max]}]` (à faire passer par `validateResult`) ; le client affiche un bouton par nom (≥ 44 px, charte) ; toucher = relance la même phrase avec le nom remplacé (réponse locale, table seule) ; plus un bouton « Rechercher un aliment » qui ouvre la recherche. Rien n'est jamais substitué sans toucher.
6. **Ciqual joignable seulement par nom exact complet.** « 100 g de mangue séchée » → absent, alors que la recherche de l'app le trouve peut-être. Les proches doivent venir de la même recherche que « Rechercher un aliment » (même normalisation / même classement que `39a-catalogue-nutrition.js`), et servir de choix (point 5), jamais d'application automatique.
7. **Menus** (`finalizeMenu` l. 131-141) : si le modèle sort un aliment hors table au 1er essai, lever `menu:unknown` pour relancer (le message de réparation est devenu inatteignable) ; `missingProposal` seulement pour les `must_include` de la personne, vérifiés **avant** l'appel au modèle. Un `must_include` libre (« riche en protéines », « végétarien ») ne doit pas donner « Absent de la table ».
8. **Faux « absent »** : aliment connu sans quantité → « Absent de la table : riz ». Message distinct (« Quelle quantité ? »).

## À traiter si simple, sinon à noter dans le journal
9. `STOP` avale « petit », « sans », « nature », « doux » : « petit pain » → Baguette. Un résultat qui dépend d'un mot ignoré devient un choix proposé.
10. `localMeal` répond « Absent » à « j'ai mangé 3 œufs, est-ce trop de protéines ? » sans passer la question au modèle.
11. Poids : le JSON Ciqual (230 Ko) est recopié dans `39c` → `site/app.js` (945 Ko), alors que `site/ciqual-2025.json` est déjà servi et en cache. Préférer un chargement à la demande (comme la recherche) ; sinon mesurer et justifier.
12. `39-nutrition.js` : l'appel à la mémoire `/functions/v1/nutrition` est retiré (cohérent : valeurs apprises d'estimations). Confirme-le dans le journal, je le signale à Sid.

## Vérifié de mon côté
`npm run build` OK, `tests/shell.test.js` OK ; `node tests/run.cjs` en cours. Anciennes données : `estimated` toujours affiché (32-sidbot l. 71, 40 l. 249), rien à migrer.
