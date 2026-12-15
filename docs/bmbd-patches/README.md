# Correctifs préparés pour takatakca/BMBD.CA (l'app qui sert popoulet.ca) — Taktak (Claude)

Cette session n'a pas d'accès en écriture à `takatakca/BMBD.CA` (accès refusé le 2026-12-12). Les correctifs
sont donc livrés ici sous forme de patch `git`, à appliquer par l'agent ou le développeur de BMBD.

## 2026-12-12-alias-brand-residue.patch

- Base : `main` de BMBD `8908e5521e9ed7910f884c521c1562fa53b697b7`; `git apply --check` propre.
- Contenu : 5 fichiers. Sur les marques autres que `bmbd` (dont Po Poulet) :
  1. `home/need-help.tsx` : « Appeler Po Poulet » au lieu de « Appeler BMBD ».
  2. `home/locations-section.tsx` : itinéraire et carte par adresse seule, sans le nom « Bin Molle & Bin Dure »
     ni la fiche Google de BMBD.
  3. `home/what-people-say.tsx` : la bande d'avis Google de BMBD n'apparaît que sur BMBD.
  4. `routes/locations.index.tsx` : titre `/locations` au nom de la marque visitée (« Po Poulet Locations »).
  5. `home/__tests__/alias-brand-residue.test.ts` : verrouille les quatre points.
- Vérifié localement sur la copie de BMBD : `tsc` propre, 343 tests réussis / 14 ignorés, build Nitro OK.
  Rendu serveur avec `Host: popoulet.ca` : 0 « Bin Molle », 0 « Appeler BMBD », 0 lien de fiche Google BMBD,
  titre `/locations` = « Po Poulet Locations ». Avec `Host: bmbd.ca` : rendu identique à avant (titres inclus).
- Appliquer : `git checkout -b fix/alias-brand-residue origin/main && git am < 2026-12-12-alias-brand-residue.patch`
  puis CI, PR, et redéploiement de l'app Coolify `td7hwku7bjyfq5gb82fotapc` (jeton Coolify : Matt).

## Laissé volontairement (décision du propriétaire)

La commande en ligne de BMBD n'a **qu'un point de préparation : NDG** (`src/data/menu.ts`, `locations`). Le sélecteur
affiche donc « PO POULET NDG » alors que la config de la marque dit « Saint-Léonard seulement ». Afficher
Saint-Léonard sans changer le point de préparation enverrait des clients au mauvais comptoir. → Matt : quelle
cuisine prépare les commandes Po Poulet en ligne, et Po Poulet NDG doit-il apparaître ?
