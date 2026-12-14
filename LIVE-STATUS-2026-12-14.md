# Po Poulet — live status and release handoff

**Checkpoint:** 14 December 2026, 08:11 EST (13:11 UTC)  
**Current verdict:** **NOT 100% LIVE — fixes are in the production source branch, but deployment and exact-SHA production proof have not completed.**

## 1. Production architecture

- Public domain: https://popoulet.ca/
- Brand documentation repository: https://github.com/takatakca/POPOULET.CA
- Actual production runtime repository: https://github.com/takatakca/BMBD.CA
- The public domain is served by a shared multi-brand Coolify application in BMBD.CA. Do not deploy this documentation repo as a runtime, repoint the domain, or change DNS.
- Po Poulet is configured in the shared runtime for Saint-Léonard only: 5839 Rue Jean-Talon E, Montréal, QC H1S 1M4. Do not present the NDG kitchen for Po Poulet.

## 2. Source changes completed

### PR #55 — initial Po Poulet isolation

- PR: https://github.com/takatakca/BMBD.CA/pull/55
- Merged commit: `beb82694f5e6848d0394cd25641eba28e87f2320`
- PR head: `9577e81d550167c71e460e616bf990e52b1d5c5f`
- Exact PR-head CI #358 / run ID `49193576250`: **SUCCESS 2/2** (application build/type/lint/tests and PostgreSQL schema/tenant isolation).
- Work included Po Poulet location allowlist, brand-specific contact and support copy, isolation from BMBD promotions and metadata, disabled unsupported checkout/cart paths and server-side order guards.

### Follow-up main commits

The branch has advanced through these exact commits; the current `main` SHA is **`ea0730f84643012bea1a12ac115064512f0cf053`**.

- `52e9f4291d7209abf4e059a1712e9a63d6741cb4`: aligns category product-card read-only behavior with the actual integrated-cart gate; updates the source-derived menu verifier; extends release proof to Po Poulet apex/www homepage and location index.
- `078bed7fe86898a259e8f88eebf4d9f104251b7f`: adds one shared `brandCanViewLocation` allowlist predicate to the direct location-detail route; adds tests that Po Poulet allows Saint-Léonard but rejects NDG; adds live checks that Po Poulet NDG detail is HTTP 404 and Saint-Léonard detail is Po Poulet-branded HTTP 200.
- `c79be63e153b4a35eba2a2442f053993853388f1`: fixes title-regex escaping in the live proof and adds unknown-location rejection coverage.
- `ea0730f84643012bea1a12ac115064512f0cf053`: fixes raw-string anchors in the Python deployment-safety tests and adds a fail-closed test for a brand with no declared public kitchen.

The current release workflow requires exact `/healthz` commit proof on BMBD apex/www and Po Poulet apex/www, plus Po Poulet homepage/index/detail-route identity checks. It continues to use the existing fail-closed Coolify secret guard.

## 3. Fresh public production evidence — 14 December 2026, ~08:11 EST

Public page reads are successful, but the content is still the old build and does not reflect the merged source fixes.

| URL | Fresh public observation |
|---|---|
| https://popoulet.ca/ | Homepage is readable. Still displays “Po Poulet NDG” in the location selector and mobile app preview, and says pickup/delivery is directly from the NDG/Somerled kitchen. Header also displays Saint-Léonard. |
| https://popoulet.ca/locations | Page title is still “Bin Molle & Bin Dure Locations”. It lists Notre-Dame-de-Grâce / 6280 Av. Somerled and Saint-Léonard / 5839 Rue Jean-Talon E. |
| https://popoulet.ca/locations/ndg | Direct route is still reachable and returns a BMBD-branded NDG page for 6280 Av. Somerled. For Po Poulet this route must be 404. |
| https://popoulet.ca/locations/saint-leonard | Direct route is readable but title/body still say “Bin Molle & Bin Dure — Saint-Léonard”; expected brand is Po Poulet. |
| https://popoulet.ca/menu | Page is readable and advertises 17 categories / 196 products. |
| Homepage counter | Displays 193 products, a three-product discrepancy versus the menu page. |

These are content observations from the public reader, not HTTP-status/health/SHA certification. The production site is reachable; it is simply still serving stale cross-brand content. Do not interpret this as a global site outage.

## 4. CI and deployment state

- Main CI #598 / run ID `49291729756` on `52e9f429...`: **FAILURE** in the offline deployment-safety Python tests because two tests expected the old workflow step name and had incorrectly escaped newline delimiters. The app build, TypeScript and lint passed; the main application test suite passed **401 tests** (54 test files passed, 4 test files / 14 tests skipped); PostgreSQL/schema/tenant-isolation passed, including durable Clover-order and courier-dispatch tests under a limited DB role.
- Main CI #606 and #607 were superseded/cancelled as follow-up changes were pushed.
- Current main CI #608 / run ID `49294035166`, exact SHA `ea0730f84643012bea1a12ac115064512f0cf053`: **PENDING / jobs queued** at this checkpoint. No successful exact-main CI result has been observed for this SHA yet.
- Coolify workflow runs #543–#545 were **SKIPPED** before steps on preceding revisions; they do not prove the current credential state and do not indicate that the deployment was attempted.
- Historical Coolify run #323 / ID `49212454408` had the explicit error: “Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.” This is historical only. Current secret presence is not established until the current successful main-push workflow reaches that step. Do not read, request, copy or bypass any secret.

## 5. Other operational and acceptance gates

- Historical CI test-only run #558 / `49288416942` recorded BMBD health endpoints as HTTP 200 but serving old SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`, mobile catalogue HTTP 200 / 193 items / 17 categories / 18 brands, checkout flags all false, Clover menu HTTP 503, and `/terms` HTTP 404. These observations predate the new source commits; current health/Clover status has not been proven.
- Keep direct card/Interac/online checkout disabled until provider configuration, exact location mapping, durable order store, webhook verification, migrations, backup/restore and rollback are proved. No real order or payment is permitted for testing.
- The 193-vs-196 product discrepancy needs reconciliation against the exact Clover/catalogue source; do not change products or prices just to force matching counts.
- Terms/Loi 25: `/terms` was previously 404. Do not publish draft legal copy as final without approved content and responsible-party signoff.
- A deployment must prove all four host health endpoints serve the exact verified commit; Po Poulet homepage and `/locations` must exclude NDG/BMBD residue; `/locations/ndg` must return 404; `/locations/saint-leonard` must return a Po Poulet title and Saint-Léonard address. Also confirm no regression on BMBD hosts.

## 6. Google Drive

Google Drive connector `google-drive` is `DISABLED_BY_ADMIN`, policy `NOT_AVAILABLE`, `installed=false`. No Drive document could be read, updated, synced or read back. This is an administrator-controlled access blocker; no alternate account or sign-in change was attempted.

## 7. Remaining work / completion accounting

1. Get CI #608 to success on exact SHA `ea0730f84643012bea1a12ac115064512f0cf053`.
2. Verify the official Coolify workflow starts for that successful **main push**. If it reaches the credential guard and the token is missing, record the exact current job/log proof and do not bypass it.
3. Verify actual deployment UUID/status and exact SHA across `bmbd.ca`, `www.bmbd.ca`, `popoulet.ca`, and `www.popoulet.ca`.
4. Verify Po Poulet home/index/detail routes and BMBD non-regression. In particular NDG must be inaccessible on Po Poulet, Saint-Léonard must be branded Po Poulet.
5. Investigate current Clover API/inventory availability, product-count mismatch, legal terms, and full operational readiness without creating an order/payment.
6. When Drive is enabled by the administrator, sync this handoff and perform a Drive read-back.

**Percentage:** no approved weighted acceptance model exists, so a single whole-project completion percentage would be invented. The Po Poulet source corrections are committed on main; production deployment, exact-SHA health proof, provider/checkout readiness, legal acceptance and Drive sync remain unverified. **100% LIVE is not achieved.**

No external email, purchase, customer order, payment, DNS change, manual Coolify mutation, Clover mutation, account reset, sign-out, secret access or secret change was performed.


## Follow-up checkpoint — 14 December 2026, 08:15 EST

- Latest actual production-source branch: `takatakca/BMBD.CA` main = `ef11d255647052bc3abcb5b9a2d224e5212a0e70`.
- Latest code commit fixes the empty-kitchen test fixture in `src/lib/brand/__tests__/selected-location.test.ts`: it now tests `{ kitchens: [] }`, rather than a configured brand. The prior `dejeuner` config legitimately declares both kitchens and was not a valid empty fixture.
- Main CI #609 / run `49294797468` on exact SHA `ef11d255647052bc3abcb5b9a2d224e5212a0e70`: **QUEUED**, both jobs (`Typecheck, lint, tests and server build`, `PostgreSQL schema and tenant isolation`) still queued, no runner steps or failure logs.
- Previous CI #608 on `ea0730f...` was cancelled after the last commit superseded it.
- Coolify workflow #548 / run `49294811812` is **SKIPPED** with a single skipped deploy job. It did not reach credential verification, Coolify sync, deploy request or exact-SHA public proof. No deployment is confirmed.
- Cross-repository Actions inventory across the same `takatakca` account shows numerous queued workflows in `pppmtl`, `takatak-v1`, `foodhubca`, `qmaps`, `takatak` and `Alkao.ca`, as well as Po Poulet's run. Several other jobs are in progress. This is consistent with shared Actions runner/concurrency contention, but the exact account concurrency quota is not exposed and must not be stated as proven.
- GitHub's official status page currently reports all systems operational and no incident on 14 December 2026. Thus a GitHub-wide incident is not supported by current evidence; the per-account job scheduling delay remains unresolved.
- Source branch retains the fixes: Po Poulet only sees its declared Saint-Léonard kitchen; direct location routes use `brandCanViewLocation`; the live release proof requires NDG detail 404 and Saint-Léonard detail Po Poulet-branded 200, on apex and www, plus exact SHA health on both brands' hosts.
- Public pages have not changed since the prior audit: Po Poulet homepage still displays NDG residue; `/locations` and both direct detail pages remain BMBD-branded; homepage 193 vs menu 196. The fix is not LIVE until a deployment and exact-SHA proof complete.
- Current Coolify secret status is unknown. The historical actual failure remains #323 / `49212454408` with exact message that accepted Coolify Actions secret names were missing. Current run #548 did not reach that check.
- Google Drive still `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; no Drive read, write or read-back is possible in this session.

**Current verdict:** source fix commits are pushed, but CI #609 is queued and deployment is skipped. **NOT 100% LIVE.** No percentage is asserted without approved acceptance weighting. No email, order, payment, purchase, DNS change, Coolify mutation, credential/secret access or account/service reset was performed.


## Follow-up checkpoint — 14 December 2026, 08:25 EST (13:25 UTC)

### Latest source commit and CI

- Current production source: `takatakca/BMBD.CA` `main` = `4f41b301fba4bfd8f45cd5dae2527bab2e55dcda`.
- Commit `7502ef606dae11828e0bda13094444d66d0a1bc3` fixed a single Prettier lint error in the `brandCanViewLocation` function signature. CI #610 / `49296146058` then passed server build, TypeScript, lint, and the PostgreSQL schema/tenant-isolation job, but failed one stale regression assertion.
- Exact #610 app test results: 53 test files passed, 1 failed, 4 skipped; 402 tests passed, 1 failed, 14 skipped. Failure: `src/components/home/__tests__/popoulet-brand-isolation.test.ts` expected the previous `brandKitchenOptions(brand)` and `visibleLocationIds` route implementation. The current route correctly calls `brandCanViewLocation(brand, loc.id)`. The test had not been updated with the route refactor.
- Corrected the test and committed `4f41b301fba4bfd8f45cd5dae2527bab2e55dcda`: it now asserts the route uses `brandCanViewLocation`, throws 404 for a non-owned location, accepts `loc-saint-leonard`, and rejects `loc-ndg-somerled`.
- Current exact-main CI #611 / `49296814505` is **QUEUED** on the exact current SHA `4f41b301...`; both app and PostgreSQL jobs are queued, with no runner steps or test results yet.

### Deployment state

- Coolify workflow #550 / `49296579518` for SHA `7502ef60...` is **SKIPPED** because the corresponding source CI #610 failed. It did not reach secret validation, Dockerfile synchronization, Coolify deploy request, or live proof.
- No workflow has yet deployed SHA `4f41b301...`. Current Coolify credential state is not known. Historical #323 missing-token failure remains historical only and is not proof of current secret state.
- The code-only CI fixes and test changes remain on application `main`; the official release workflow remains fail-closed.

### Public evidence / other gates

- The latest public page observations remain the prior crawl: homepage still shows Po Poulet NDG / NDG-Somerled wording; `/locations` still has BMBD title and NDG; NDG direct details and Saint-Léonard detail remain BMBD branded. The production app has not been updated.
- The homepage/menu catalogue count difference (193 vs 196) still needs rechecking after deployment. Source notes explain three BMBD-only phone pickup offers are excluded for franchises, so the post-release expected Po Poulet count should be 193 if no other changes intervene.
- The deployment gate requires exact SHA health for the four brand hosts and checks the Po Poulet root/index/detail routes, with NDG detail 404 and Saint-Léonard title/address proof.
- Po Poulet checkout remains intentionally read-only at Saint-Léonard until a verified ordering provider and durable order configuration exist. Keep checkout disabled; do not create an order/payment to test.
- GitHub test log shows mocked Clover API failures (missing config and 401) inside unit tests; these are **test fixtures**, not production credential evidence. The previous production Clover 503 probe remains old and the current public reader cannot retrieve the feed or health endpoints.
- The shared app design note says each franchise home is a PPP clone with only logo/name changes; the main shared menu catalogue is intentional. Do not shrink/change it to Po Poulet-only items without an explicit owner decision. The Po Poulet-specific menu/store configuration is separate.
- `/terms` remains an earlier HTTP 404 observation; no final legal terms or Loi 25 approval was found. Do not publish draft terms without approved content.
- Google Drive remains `DISABLED_BY_ADMIN`, policy `NOT_AVAILABLE`, `installed=false`. No Drive write/read-back was possible.

**Current verdict:** source fixes are on `main`; exact-main CI #611 is pending; production remains on the old build. **NOT 100% LIVE.** No weighted project percentage is asserted because no approved acceptance weighting exists. No email, order, payment, purchase, DNS edit, manual Coolify change, credential/secret access, account reset, sign-out, or disconnect was performed.


## Angle A — successor slot 3/15 — vérification repository / PR / CI (14 décembre 2026, 08:31 EST)

**Périmètre réservé à cette passe :** notes de projet, dépôt Po Poulet, branches, PR, CI, documentation et dépendance de publication partagée. Aucun déploiement, aucune écriture Coolify, aucun accès secret, aucune commande/paiement, aucun email. Recherche de chevauchement faite dans les notes de passation/queue/worklog et les 37 commentaires de PR #2 : aucun enregistrement explicite antérieur « angle A », « slot 3/15 » ou claim parallèle trouvé dans ces sources. Ceci ne prétend pas inspecter les autres conversations non accessibles.

### Po Poulet brand repository — état frais

- Dépôt : `takatakca/POPOULET.CA`, public, non archivé; default branch `main`.
- À l'instant de ce relevé, `main` = `419e090d2dd057fcdc0581396e6fb7cf56675d8a`. Branche `taktak/site-v1` = `1b0a4b0770989a38c81ce522733cb02e73ae50a5`.
- PR #2 `Clone pppmtl.com rebrandé Po Poulet (brouillon)` : OPEN / DRAFT / non fusionnée, 125 commits et 938 fichiers modifiés dans le relevé API. HEAD = `1b0a4b0770989a38c81ce522733cb02e73ae50a5`. Les métadonnées PR exposent encore la base `e28d883b7e9ee34da5e53a526a07e2fc0db1b134`, alors que main est rendu à `419e090d...`; le compare API n'a pas été accessible (HTTP 400 du connecteur : « GitHub Fetch URL is not an allowed public GitHub repository or search endpoint. »). Ne pas inférer le nombre de commits en avance/retard ni l'absence de conflits; refaire le compare avant toute revue de fusion.
- CI exacte du HEAD PR #2 : push #178 / run `49193343857` et pull_request #179 / run `49193349281`, tous deux COMPLETED / SUCCESS sur `1b0a4b0770989a38c81ce522733cb02e73ae50a5`. Le job `verify` a réussi : Bun install, PostgreSQL 16/migrations/rôle limité, typecheck, tests, intégration commandes durables PostgreSQL, build, build Node/Nitro et smoke test compilé (`/healthz`, `/menu`, support/FAQ, catalogue mobile et livraison WebP). Le endpoint de statuts combinés du commit n'a renvoyé aucun status; les runs et leurs étapes, eux, sont verts.
- Le workflow présent dans la branche PR est `.github/workflows/verify-branch.yml`, limité à validation/test/build/smoke local; il ne déploie pas et ne peut pas certifier la production. Le dépôt contient aussi un Dockerfile candidat, mais le README dit explicitement que ce dépôt est une source de marque/notes et ne doit pas être déployé comme runtime en remplacement de BMBD.
- Inventaire des issues ouvertes : PR #2 est le seul élément ouvert retourné. Deux revues enregistrées sont COMMENTED, pas d'approbation formelle trouvée; aucun thread de revue ouvert. Le flux PR n'a pas de claim documenté d'un autre angle/slot dans les commentaires examinés.
- Releases GitHub : aucune release retournée par l'API consultée. L'endpoint tags et la comparaison de branches n'ont pas été exploités à cause de restrictions du connecteur; ne pas en déduire qu'aucun tag n'existe.

### Réconciliation des notes

- La note racine `LIVE-STATUS-2026-12-14.md` et `README.md` sont les références de tête sur `main`. `README.md` confirme que popoulet.ca utilise l'application multi-marque de `takatakca/BMBD.CA`, que ce dépôt n'est pas le runtime et que la marque ne doit présenter que Saint-Léonard (5839 rue Jean-Talon E) tant qu'aucun autre lieu n'est autorisé.
- Les notes détaillées sur la branche draft — `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/BLOCAGES.md`, `docs/DEPLOYMENT.md`, `docs/FINALISATION-2026-12-13.md` et `WORKLOG.md` — contiennent des instantanés historiques des 10–13 décembre, plusieurs antérieurs à l'état actuel. Elles ne sont pas à recopier comme statut présent : la PR #2, BMBD PR #55 et les statuts Coolify/CI ont changé après ces notes. Le WORKLOG disponible sur cette branche s'arrête aux lignes datées du 10 décembre; aucune entrée « angle A / slot 3/15 » n'y était inscrite.
- Les décisions déjà consignées dans `docs/DECISIONS.md` priment sur les anciens points « à demander » de TASK_QUEUE/BLOCAGES : ordre Matt « oui à tout » du 10 décembre; PP-02 Hochelaga non publié; PP-09 périmètre de 198 fiches; PP-10 libellé « Dès 10,00 $ » lorsqu'aucun format de base n'est établi; PP-17 API mobile conservée dormante/non liée; PP-18 snippet antifraude officiel. PP-11 est résolu selon le dernier statut : 16 desserts, le 17e retiré. Ne pas réinterroger Matt sur les choix déjà consignés.
- Drive : recherches Library sans résultat sur Po Poulet et inventaire Library vide; aucun connecteur Drive n'est exposé dans la session. Le statut déjà confirmé dans la note racine demeure exactement `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`. Lecture, écriture, synchronisation et read-back Drive impossibles ici; aucune synchronisation n'est revendiquée.

### Dépendance runtime BMBD — nouvelle preuve du 14 décembre 08:31 EST

- Dépôt runtime confirmé par README : `takatakca/BMBD.CA`; sa branche par défaut est `main`.
- BMBD PR #55 `fix(popoulet): isolate homepage locations and franchise offers` est maintenant CLOSED / MERGED. `merged_at=2026-12-14T12:49:14Z`; merge commit `beb82694f5e6848d0394cd25641eba28e87f2320`. Ne pas conserver les anciens états OPEN/DRAFT de PR #55 dans les notes comme s'ils étaient actuels.
- BMBD main observé : `187046c6c61ef1856f1e21f04b423d5f8f4ef0e0`. CI #612 / run `49297102635` sur ce SHA : COMPLETED / SUCCESS; jobs PostgreSQL/schema/tenant isolation et typecheck/lint/tests/server build tous SUCCESS. Le CI précédent #611 / `49296814505` sur `4f41b301...` est FAILURE (étape lint); il est supersédé par #612, qui valide le nouveau SHA.
- Workflow de publication BMBD #552 / run `49297518670` (après CI #612) : FAILURE. Le journal établit que « Check Coolify deployment credential » a échoué avec le message exact : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Les étapes « Synchronize BMBD inline Dockerfile… », « Queue forced BMBD deployment » et « Observe Coolify deployment… » sont SKIPPED. Aucun UUID de déploiement n'est établi et aucune requête de déploiement n'a été mise en file par ce run. Aucune valeur de secret n'a été lue ou divulguée.
- Le contrôle public de secours du même run a obtenu pour `bmbd.ca/healthz` `status=ok`, `service=bmbd`, mais commit servi `2d547be0f50e200a4da926d0d208ee5696ef772a`, au lieu du SHA vérifié `187046c6c61ef1856f1e21f04b423d5f8f4ef0e0`. La preuve s'arrête sur cet écart; le run ne démontre pas les routes Po Poulet ni les quatre hôtes sur le nouveau SHA. Aucun HTTP 503 n'a été observé dans ce journal.
- Le test de publication a échoué avant toute synchronisation ou requête de déploiement Coolify; ceci n'est ni une preuve de déploiement ni une validation LIVE. Ne pas tenter de contournement; laisser l'administrateur gérer le secret directement hors du chat, puis l'opérateur autorisé reprendre le CD après les approbations nécessaires.

### File du successeur

1. Refaire uniquement les lectures GitHub de `BMBD.CA/main`, PR #55 et CI #612/`187046c...` au début de la prochaine passe; cette dépendance runtime vient d'évoluer et l'ancien status de 08:25 est dépassé.
2. Garder le blocage credential ci-dessus en attente administrative; aucun accès/copie de secret et aucune action Coolify manuelle.
3. Après rétablissement administratif et autorisation, l'opérateur responsable peut lancer le workflow prévu; exiger l'UUID et le SHA exact servi sur les hôtes BMBD et Po Poulet, puis les contrôles page/index/détail Saint-Léonard et absence NDG. Ne pas déployer `POPOULET.CA` et ne pas basculer de DNS.
4. Refaire le compare PR #2 contre main, la revue de la branche et le relevé CI exact avant toute décision de fusion; PR #2 reste DRAFT et n'est pas le runtime.
5. Rapprocher les notes de branche historiques de cette note racine dans une passe documentaire dédiée, sans écraser le travail d'un autre agent ni modifier le code candidat.
6. Les tâches hors angle A restent attribuées aux propriétaires indiqués : Clover/MFA et portail marchand; 19 articles déjà existants à contrôler sans doublon et 13 variantes/taxes; huit écarts Uber/ID Skip; photos manquantes (dernier chiffre du statut racine à reconfirmer face aux mappings historiques contradictoires); matrice allergènes par la cuisine; fiches Google/Apple; décisions déjà tranchées ne sont pas à reposer.
7. Synchronisation Drive en attente de réactivation par l'administrateur. Ne pas utiliser un autre compte ou un service alternatif.

**Verdict de cette passe : NON FINALIZED.** Les validations de branche PR #2 et BMBD main sont vertes sur leurs SHAs respectifs; la publication partagée BMBD est bloquée au contrôle du secret et le SHA public observé est ancien. Ni PR #2 ni le domaine Po Poulet ne sont certifiés LIVE sur la dernière source. Aucune action de production, de Coolify, de DNS, de marketplace, de compte marchand, de paiement ou d'email n'a été effectuée.


## Addendum final — revalidation dépendance runtime et contrôle de chevauchement (14 décembre 2026, 08:43 EST)

- Après le commit documentaire Po Poulet `9d8ddb95cb387e8e9da128e10fcc2e5c6cf6ea3f`, une dernière lecture de `BMBD.CA/main` a constaté une nouvelle tête `9e1e90b95efbb5cb56e93eb10681da634c9f3863`, commit `docs(bmbd): record successor slot 5 angle A verification`. Son diff ajoute uniquement des notes de handoff; il ne change pas l'application.
- Le CI exact de cette nouvelle tête est run #613 / `49300238535`, PUSH / main, **QUEUED** au dernier contrôle. Le CI #612 / `49297102635` demeure SUCCESS sur le parent `187046c6c61ef1856f1e21f04b423d5f8f4ef0e0`; ce succès ne certifie pas le nouveau SHA documentaire. Aucun résultat de CI exact pour `9e1e90b...` n'est encore disponible.
- Le checkpoint BMBD ajouté dans ce commit se déclare explicitement `successor slot 5/15 — angle A` et couvre BMBD notes/repo/PR/CI/CD, son issue P0 et la file de tâches. C'est un angle parallèle **BMBD**, pas un second angle/claim Po Poulet dans `POPOULET.CA`. Chevauchement identifié et borné : PR #55, runtime partagé BMBD, son gate Coolify et le même GET de preuve publique. L'angle A Po Poulet slot 3/15 reste limité au dépôt `POPOULET.CA`, PR #2, notes Po Poulet et à la consignation de la dépendance runtime; aucune action BMBD n'est dupliquée.
- État BMBD PR #55 inchangé à la dernière lecture : CLOSED / MERGED le `2026-12-14T12:49:14Z`, merge commit `beb82694f5e6848d0394cd25641eba28e87f2320`. BMBD main courant est `9e1e90b...`, donc le blocage de publication exact reste celui du run #552 documenté ci-dessus, sans preuve de publication sur le nouveau tip.
- Le checkpoint initial d'angle A a été publié dans `POPOULET.CA/main` par le commit documentaire `9d8ddb95cb387e8e9da128e10fcc2e5c6cf6ea3f`; le présent addendum de réconciliation est publié par le commit `6d8b33dce70a68d1ef393a39b727270ad3fff882`. Les deux read-back ont confirmé l'angle A, le run #178, la fusion BMBD #55, le chevauchement BMBD slot 5/15 et le message exact du garde-fou Coolify.
- Drive toujours `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune lecture/écriture/read-back. Aucun email, achat, paiement, ordre, reset, secret, changement DNS/Coolify/production, fusion Po Poulet ou déploiement effectué.
- **Statut terminal du checkpoint : NON FINALIZED.** File : relire CI #613 sur `9e1e90b...` avant d'inférer un statut courant BMBD; réévaluer le credential gate via une action administrative autorisée seulement; comparer PR #2 à main (base PR encore `e28d883...` au dernier relevé) avant toute revue de merge; garder PR #2 DRAFT et ne jamais déployer ce dépôt comme runtime.


## Delta de clôture — tête runtime après le checkpoint parallèle BMBD (14 décembre 2026)

- Une dernière relecture de `BMBD.CA/main` a constaté le commit documentaire `7fbf5cc389501649c319b37588fe54b354e2e189` (`docs(bmbd): record post-write angle A verification`), postérieur à `9e1e90b...`. Son diff visible ajoute un relevé post-écriture aux notes BMBD HANDOFF/STATUS/TASK-QUEUE/WORKLOG; aucun changement de code Po Poulet ou d'application n'est revendiqué dans ce commit.
- CI exact de `7fbf5cc...` : run #614 / `49300486839`, PUSH / main, **QUEUED** au dernier relevé. Run #613 / `49300238535` sur le parent `9e1e90b...` est maintenant **CANCELLED** après l'avancement de main. CI #612 vert demeure rattaché au SHA antérieur `187046c...`, pas au tip courant.
- Workflow de déploiement associé au commit documentaire courant : #553 / `49300525899`, **COMPLETED / SKIPPED**; le job `deploy` est SKIPPED. Il n'établit aucune tentative ni publication Coolify. Le dernier échec CD qui a effectivement atteint le garde-fou est #552 / `49297518670`, avec le message exact déjà transcrit dans le bloc précédent; les étapes de synchronisation et de mise en file y sont SKIPPED.
- BMBD PR #55 reste CLOSED / MERGED à `beb82694f5e6848d0394cd25641eba28e87f2320`. La fusion du correctif dans le code source ne prouve pas sa mise en production; le SHA public observé par #552 était toujours `2d547be0f50e200a4da926d0d208ee5696ef772a`.
- Chevauchement confirmé avec le workstream BMBD `successor slot 5/15 — angle A`; aucune action de ce workstream n'a été répétée ici. L'angle Po Poulet reste slot 3/15 et se termine à la mise à jour documentaire de ce dépôt, PR #2 toujours OPEN/DRAFT et CI #178/#179 toujours SUCCESS sur `1b0a4b0...`.
- État des notes après ce delta : Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune synchro possible. Pas de mutation production/Coolify, pas de merge Po Poulet, pas de workflow manuel, email, achat, paiement, commande, reset, accès secret ou changement DNS.
- **Final du checkpoint : NON FINALIZED.** Au prochain passage, lire d'abord `BMBD.CA/main` et le résultat de CI #614 (ou le run du tip courant si main avance encore); garder le déploiement bloqué tant que l'administrateur n'a pas résolu le credential gate par la voie autorisée; ne pas déployer `POPOULET.CA`; relire PR #2 et comparer sa base `e28d883...` à main avant toute décision.


## Dernier delta BMBD observé avant clôture (14 décembre 2026)

- La dernière lecture du runtime partagé a trouvé BMBD.CA/main à 1d514f368af514a1f5084d9b382d7429e353ea7f, commit documentaire « docs(bmbd): clarify superseded mobile PR scope ». Il précise la portée des PR mobiles superseded dans les notes BMBD; aucun code applicatif Po Poulet ni déploiement n'est contenu dans ce diff.
- CI exact du tip 1d514f3... : run #615 / 49300645970, PUSH / main, QUEUED. Les runs #613 / 49300238535 sur 9e1e90b... et #614 / 49300486839 sur 7fbf5cc... sont CANCELLED après les avancées successives de main.
- Workflow release #554 / 49300666478 sur 1d514f3... : COMPLETED / SKIPPED; aucun déploiement. #553 sur le parent documentaire a également été SKIPPED. L'échec exact du gate credential reste celui du run #552 et n'est pas résolu par ces notes.
- BMBD PR #55 reste CLOSED / MERGED (beb82694f5e6848d0394cd25641eba28e87f2320). Aucun résultat de CI n'est encore disponible sur le tip BMBD courant; le seul succès CI #612 cité plus haut est sur un SHA antérieur.
- La branche Po Poulet taktak/site-v1 reste à 1b0a4b0770989a38c81ce522733cb02e73ae50a5; PR #2 demeure OPEN/DRAFT/non fusionnée et ses runs #178/#179 demeurent SUCCESS sur ce HEAD. Le tip de POPOULET.CA/main après cet append sera un commit de documentation uniquement.
- NON FINALIZED. La prochaine lecture doit reprendre sur le tip BMBD exact et attendre CI #615 ou un run du tip qui le remplace; ne pas inférer LIVE du merge BMBD #55, d'un CI précédent, ou d'un workflow de release SKIPPED.


## Successor slot 8/15 — angle B — audit public, sécurité, SEO, accessibilité et performance
**Checkpoint : 14 décembre 2026, ~08:46 EST — Taktak**
**Verdict : NON FINALISÉ.** Contrôles en lecture seule; aucune action sur la production.

### 1. Périmètre et séparation de l'angle A

- Dépôt marque/note : [takatakca/POPOULET.CA](https://github.com/takatakca/POPOULET.CA), branche main. Le relevé d'angle A du slot 3/15 est déjà présent dans cette note, avec son addendum de réconciliation et le correctif de nom de dépôt; cette passe ne le réécrit pas et ne reprend pas ses vérifications de catalogue, médias, marchand, ni la revue de la PR #2.
- PR #2 reste OPEN / DRAFT, branche taktak/site-v1, dernier HEAD observé 1b0a4b0770989a38c81ce522733cb02e73ae50a5; ni fusion ni autorisation de déployer. Aucun changement à la PR.
- Le domaine https://popoulet.ca/ est servi par l'application multi-marque partagée du dépôt [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA). Ne jamais déployer POPOULET.CA comme application, déplacer DNS, ni prendre les changements BMBD pour une décision Po Poulet.
- PR BMBD #55 est CLOSED / MERGED, merge commit beb82694f5e6848d0394cd25641eba28e87f2320. Le dernier commit de code applicatif vérifié au cours de l'inspection est 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0. Les commits BMBD plus récents examinés sont des mises à jour de notes uniquement : main a atteint 1d514f368af514a1f5084d9b382d7429e353ea7f (HANDOFF.md, STATUS.md, TASK-QUEUE.md, WORKLOG.md). Run CI #612 / 49297102635 est SUCCESS sur 187046c6; #613 / #614 annulés lors du remplacement de SHA; #615 / 49300645970 est QUEUED au contrôle courant. Le déploiement #553 / 49300525899 et #554 / 49300666478 sont SKIPPED.

### 2. Cycles de vérification indépendants, en lecture seule

1. Identité et notes : relu le README, LIVE-STATUS-2026-12-14 et les commits de POPOULET.CA; confirmé l'architecture runtime BMBD et l'angle A déjà noté.
2. PR angle A : relu PR #2; OPEN / DRAFT, pas de fusion. Aucun travail existant d'angle A n'est revendiqué comme angle B.
3. Provenance runtime : relu README Po Poulet et main BMBD; confirmé l'application partagée.
4. Source/CI : vérifié main BMBD, le dernier commit applicatif 187046c6 et CI #612 SUCCESS (deux jobs réussite).
5. Déploiement : vérifié le job Coolify #552 / 49297518670; échec au contrôle du secret, étapes de synchronisation / mise en file / observation ignorées. Message exact : "Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret."
6. Santé de version : le journal du même run observe bmbd.ca /healthz avec status=ok mais commit 2d547be0f50e200a4da926d0d208ee5696ef772a, au lieu du SHA attendu 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0. C'est une ancienne version servie, pas une panne globale. Le workflow n'a pas établi le SHA live Po Poulet.
7. Accueil https://popoulet.ca/ : contenu lisible; le titre visible est Po Poulet, mais le sélecteur / contenu de recherche et la prévisualisation mobile comportent encore NDG; l'accueil annonce 193 articles. Le contenu cite encore une cuisine NDG/Somerled.
8. Index https://popoulet.ca/locations : titre de page "Bin Molle & Bin Dure Locations"; les fiches listent NDG et Saint-Léonard.
9. Route NDG https://popoulet.ca/locations/ndg : page directe consultable; titre "Bin Molle & Bin Dure NDG", adresse 6280 Av. Somerled. Elle ne devrait pas être accessible sur le domaine Po Poulet.
10. Route Saint-Léonard https://popoulet.ca/locations/saint-leonard : adresse et téléphone correspondent à Po Poulet Saint-Léonard, mais titre et sous-titre visibles restent "Bin Molle & Bin Dure".
11. Menu https://popoulet.ca/menu : 17 catégories et 196 produits; titre "Full menu | Po Poulet Montréal" alors que le contenu lu est en français. L'accueil annonce 193, écart de 3 articles.
12. Lien d'itinéraire depuis l'accueil : la destination Google Maps porte l'identité Bin Molle & Bin Dure et 6280 Av. Somerled, donc renvoi croisé erroné.
13. Soutien https://popoulet.ca/support : indique que les messages de support et l'historique des commandes ne sont pas encore reliés à cette marque; renvoie vers téléphone / plateforme.
14. FAQ https://popoulet.ca/faq : indique que les réponses propres à la franchise sur commandes, prix, fidélité et cartes-cadeaux ne sont pas encore vérifiées.
15. Cartes-cadeaux https://popoulet.ca/gift-cards : précise que disponibilité et conditions ne sont pas confirmées et qu'aucun achat/émission/envoi n'est possible ici.
16. robots/sitemap/health : lectures directes tentées sur https://popoulet.ca/robots.txt, /sitemap.xml, /healthz et www.popoulet.ca/healthz; l'outil web retourne Internal Error. L'accès direct du conteneur a échoué à la résolution DNS ("curl: (6) Could not resolve host: popoulet.ca"). Ceci décrit une limite de ces outils; ne prouve ni une panne DNS publique ni les statuts HTTP des endpoints.
17. En-têtes HTTP : aucune réponse d'en-têtes réels n'a pu être collectée; aucune conclusion sur les en-têtes edge/CDN ou ceux servis en production.
18. Accessibilité et mobile : lecture du texte public et revue ciblée des composants de source effectuées; aucun test navigateur clavier/tactile, lecteur d'écran, zoom, contraste automatisé ou viewport mobile réel n'a été réalisé.
19. Performance : essai de lecture PageSpeed Insights mobile non accessible dans cet environnement; aucune métrique LCP, INP, CLS, poids total réseau ou score Lighthouse n'est affirmée.
20. Sources sitemap/SEO/sécurité relues dans BMBD.CA au SHA de code 187046c6; ces constats sont des constats de code, pas une preuve que cette version est en production.

### 3. Inspection ciblée du code source (distincte de la preuve LIVE)

- Filtrage des succursales : src/lib/brand/selected-location.ts définit l'allowlist par marque; src/routes/locations.$slug.tsx appelle brandCanViewLocation et retourne notFound quand l'emplacement n'appartient pas à la marque; src/routes/locations.index.tsx filtre ses cartes avec les kitchens déclarées. Le code actuel limite Po Poulet à Saint-Léonard, mais l'ancienne page publique reste visible : correctif source non livré.
- Risque SEO sitemap : src/routes/sitemap[.]xml.ts crée la liste de franchise à partir de toutes les restaurantLocations dont le lifecycleStatus est open, sans filtrer la liste par brandKitchenOptions. Le code source pourrait donc inclure /locations/ndg dans le sitemap Po Poulet alors que le loader de la route détail est conçu pour le refuser. Corriger la sélection brand-scoped avant de revendiquer un sitemap conforme. Réponse publique /sitemap.xml non vérifiée.
- Canonical et titres : le code des routes accueil/index/détail fournit les liens canonical et les meta Open Graph; la lecture publique ne permet pas d'inspecter les balises effectives. src/lib/brand/menu-seo.ts donne un titre anglais générique à la plupart des marques, ce qui concorde avec le titre anglais observé sur le menu français. Localiser le titre et l'Open Graph selon lang.
- Robots : src/routes/robots[.]txt.ts génère un robots.txt dépendant du domaine, avec exclusion des prévisualisations et des chemins sensibles; publication effective et contenu HTTP restent non confirmés.
- Sécurité : src/lib/security/http-response-headers.server.ts applique au niveau de l'application nosniff, Referrer-Policy strict-origin-when-cross-origin, X-Frame-Options SAMEORIGIN, CSP frame-ancestors 'self', no-store pour API/chemins privés et X-Robots-Tag pour chemins privés. HSTS et Permissions-Policy ne sont pas définis dans ce helper; la couche proxy/CDN n'a pas été vérifiée. Pas de scan d'intrusion.
- A11y : le composant PoPouletFraudAlert utilise role=alertdialog, aria-modal, aria-labelledby, une fermeture Escape et un bouton Fermer étiqueté. Aucun verrouillage/restauration du focus n'est visible dans ce composant; un test clavier/lecteur d'écran est requis avant certification.
- Média / performance source : le composant LocationsSection conserve encore storefront = "" comme emplacement réservé à la photo officielle. Les assets source observés incluent logo WebP 17 074 octets, PNG 80 490 octets et image OG JPG 68 200 octets; ils ne prouvent pas les assets réellement servis.
- Aperçu mobile : le texte public contient encore une prévisualisation affichant Po Poulet NDG / panier 0; elle ne doit pas être présentée comme un test de l'application mobile réelle.

Liens de source (code, SHA 187046c6) :
- https://github.com/takatakca/BMBD.CA/blob/187046c6c61ef1856f1e21f04b423d5f8f4ef0e0/src/lib/brand/selected-location.ts
- https://github.com/takatakca/BMBD.CA/blob/187046c6c61ef1856f1e21f04b423d5f8f4ef0e0/src/routes/locations.index.tsx
- https://github.com/takatakca/BMBD.CA/blob/187046c6c61ef1856f1e21f04b423d5f8f4ef0e0/src/routes/locations.$slug.tsx
- https://github.com/takatakca/BMBD.CA/blob/187046c6c61ef1856f1e21f04b423d5f8f4ef0e0/src/routes/sitemap%5B.%5Dxml.ts
- https://github.com/takatakca/BMBD.CA/blob/187046c6c61ef1856f1e21f04b423d5f8f4ef0e0/src/routes/robots%5B.%5Dtxt.ts
- https://github.com/takatakca/BMBD.CA/blob/187046c6c61ef1856f1e21f04b423d5f8f4ef0e0/src/lib/brand/menu-seo.ts
- https://github.com/takatakca/BMBD.CA/blob/187046c6c61ef1856f1e21f04b423d5f8f4ef0e0/src/lib/security/http-response-headers.server.ts
- https://github.com/takatakca/BMBD.CA/blob/187046c6c61ef1856f1e21f04b423d5f8f4ef0e0/src/components/security/po-poulet-fraud-alert.tsx
- https://github.com/takatakca/BMBD.CA/blob/187046c6c61ef1856f1e21f04b423d5f8f4ef0e0/src/components/home/locations-section.tsx
- https://github.com/takatakca/BMBD.CA/blob/187046c6c61ef1856f1e21f04b423d5f8f4ef0e0/src/components/home/app-preview.tsx

### 4. Correctifs préparés — aucun changement de code/production appliqué

Priorité P0 — blocage de release :
1. L'administrateur GitHub/autorité Coolify doit régler le secret requis via le chemin autorisé, sans jamais transmettre ou exposer sa valeur dans un chat. Rejouer seulement le workflow officiel après CI verte et autorisation requise. Le message exact reste : "Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret."
2. Après déploiement autorisé, exiger le SHA exact /healthz sur bmbd.ca, www.bmbd.ca, popoulet.ca et www.popoulet.ca et les preuves de non-régression BMBD. Aucune prétention LIVE avant preuves.

P1 — identité et routes Po Poulet :
3. Exclure NDG de tous les sélecteurs, aperçus mobiles, listes, liens, itinéraires, metadata et surfaces Po Poulet; confirmer le seul local Saint-Léonard.
4. Obtenir HTTP 404 sur /locations/ndg pour Po Poulet; corriger le titre, description, partage social et données structurées de /locations et /locations/saint-leonard afin qu'ils disent Po Poulet, pas Bin Molle & Bin Dure.
5. Corriger le lien Google Maps NDG pour qu'aucun lien NDG ne soit affiché sous Po Poulet; vérifier la destination du seul local approuvé.
6. Réconcilier 193 produits accueil vs 196 menu à partir de la source catalogue autorisée; ne pas supprimer/ajouter d'articles ou changer les prix pour masquer l'écart.
7. Corriger le générateur sitemap pour l'allowlist de chaque marque et valider son XML public; vérifier la canonical et robots sur les hôtes réels.

P2 — SEO, sécurité, accessibilité, performance :
8. Localiser titres/descriptions/Open Graph pour le français, l'anglais et l'espagnol; inspecter canonical, hreflang (si applicable), schema.org, sitemap et robots en HTTP.
9. Mesurer les vrais en-têtes HTTP à la périphérie (HSTS, CSP complète compatible, Permissions-Policy, X-Content-Type-Options, Referrer-Policy, X-Frame-Options) et vérifier le cache privé; ne pas imposer une CSP plus stricte sans valider cartes, polices, iframes et fournisseurs.
10. Tester WCAG 2.2 AA sur mobile et bureau : clavier/focus/piège et restitution du focus dans l'alertdialog, labels et erreurs de formulaires, ordre de titres, alt, contraste, zoom, mouvement réduit et cible tactile.
11. Remplacer le placeholder photo de succursale par un visuel officiel approuvé; mesurer Lighthouse/PageSpeed mobile LCP, INP, CLS, JS/CSS, images, cache et réseau avant d'optimiser.
12. Vérifier réellement les parcours d'aide/FAQ/cartes-cadeaux et leur propriétaire sans tester de commande, paiement, remboursement ou opération commerciale.

### 5. Drive, restrictions et résultat

- Google Drive reste DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false dans les notes projet. La recherche de bibliothèque et la découverte des connecteurs de cette session n'ont fourni aucun moyen disponible de lire/écrire Drive. Aucun sync ni read-back Drive réalisé.
- Aucun courriel envoyé. Aucun achat, paiement, commande, action de compte marchand, secret lu/copier/modifié, écriture de production, DNS, Coolify, redémarrage, déploiement, suppression, fusion ou décision de Matt supposée.
- Aucune mesure PageSpeed, aucun test complet de navigateur mobile, aucune inspection réelle d'en-têtes HTTP, aucune preuve exacte du SHA public Po Poulet; ces points restent explicitement UNVERIFIED.
- Pas de pourcentage global : aucun modèle de pondération approuvé. **NON FINALISÉ — 100% LIVE non atteint.**

### 6. File suivante / handoff

1. Maintenir PR #2 OPEN / DRAFT; l'angle B ne donne aucune autorisation de fusionner cette PR ni de déployer POPOULET.CA.
2. Obtenir la résolution administrative autorisée du secret Coolify, puis relire CI sur la tête BMBD courante (au dernier contrôle 1d514f368af514a1f5084d9b382d7429e353ea7f, run #615 QUEUED; le commit est documentation-only) et du vrai code applicatif; ne pas contourner le contrôle.
3. Déploiement uniquement via workflow officiel après approbations, puis exact-SHA GET sur les quatre hôtes et preuves de routes brand-scoped.
4. Corriger P1 sitemap/NDG/identité/metadata et faire une relecture publique complète; ensuite P2 en-têtes, WCAG et performance mesurée.
5. Quand Drive sera réactivé par l'administrateur, synchroniser cette note et confirmer un read-back. Ce checkpoint n'a pas eu de synchronisation Drive.

— Taktak | Successor slot 8/15 | Angle B | NON FINALISÉ


### Fresh post-write re-check — ~08:47 EST

- Read-back confirms the angle B section is present in POPOULET.CA/main. Note blob SHA: e7a8765d3771ea876ca918854d1e685901bf9862. Documentation commit: a9ae7e0f0db4426cf8bde62d6deec1567cbc3b29.
- Fresh public reads after the write still show the same open issues: https://popoulet.ca/ contains the NDG selector/content and 193 count; /locations keeps both NDG and Saint-Léonard plus the Bin Molle & Bin Dure page title; /locations/ndg remains readable with BMBD naming; /locations/saint-leonard still carries BMBD title; /menu remains 17 categories / 196 products. No public source-SHA proof appeared.
- PR #2 was re-read: OPEN / DRAFT at head 1b0a4b0770989a38c81ce522733cb02e73ae50a5.
- BMBD main advanced to 9e6c3c74111e1209e3943e7f72bb6fa1e02d25c9 after the first angle B note write. GitHub compare from the last application-code SHA 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0 confirms all ten intervening commits are documentation-only; changed files are BLOCKERS.md, HANDOFF.md, NOTES.md, PUBLIC-AUDIT-ANGLE-B-2026-12-14.md, STATUS.md, TASK-QUEUE.md and WORKLOG.md. This is a parallel BMBD angle-B note, not a Po Poulet application change and not work claimed by this slot.
- Current BMBD CI #622 / 49300919705 is QUEUED on 9e6c3c7...; Coolify runs #559 / 49300921807, #560 / 49300922907 and #561 / 49300934192 are all SKIPPED. No deployment was observed.
- **Final status unchanged: NON FINALISÉ.** The public site is still inconsistent with Po Poulet's Saint-Léonard-only source configuration, the exact Coolify credential gate remains unresolved, and SEO/headers/WCAG/field performance endpoints remain unverified.


### CI shared post-checkpoint — ~08:48 EST

- Correction au statut inscrit ci-dessus : le run BMBD CI #622 / 49300919705 sur SHA 9e6c3c74111e1209e3943e7f72bb6fa1e02d25c9 est maintenant IN_PROGRESS (et non plus QUEUED).
- Le job PostgreSQL schema/tenant isolation est SUCCESS. Dans le job TypeScript/lint/tests/server build, build Nitro et validation TypeScript sont terminés SUCCESS; Prettier/ESLint est encore IN_PROGRESS; les tests sécurité/commandes/marque et les tests des garde-fous Coolify attendent encore. Aucun résultat global de CI n'est revendiqué.
- Les trois workflows de déploiement #559, #560, #561 restent SKIPPED. Ce changement d'état CI n'autorise aucun déploiement et ne modifie pas le verdict Po Poulet NON FINALISÉ.


### Final correction — CI partagé #622 terminé — ~08:49 EST

- Mise à jour après le dernier read-back : BMBD CI #622 / 49300919705 sur le commit documentaire 9e6c3c74111e1209e3943e7f72bb6fa1e02d25c9 est maintenant COMPLETED / SUCCESS.
- Les deux jobs sont SUCCESS : PostgreSQL schema/tenant isolation; Typecheck, lint, tests and server build. Dans le second job, génération du serveur Nitro, TypeScript, lint, tests sécurité/commande/marque/intégration et contrôles offline des garde-fous Coolify ont tous terminé SUCCESS.
- Ce résultat est une réussite CI sur la tête partagée (compare confirme les commits entre le code 187046c6 et cette tête uniquement documentaires); il ne change pas le code de production et ne remplace pas la preuve d'un déploiement. Les workflows Coolify #559, #560 et #561 restent SKIPPED; aucun SHA LIVE exact n'est prouvé.
- Le garde-fou credential du run #552 et son erreur exacte restent non résolus. Statut final Po Poulet : NON FINALISÉ.


## Refill successor — 14 décembre 2026, ~08:52 EST — NON FINALISÉ

**Claim et anti-duplication.** Refill successor propre à cette reprise Po Poulet. Recherche du terme refill dans la note complète avant ajout : aucune occurrence antérieure. Les angles/slots déjà consignés ci-dessus sont conservés; aucun numéro de slot ni angle nouveau n'est supposé. Claim consigné une seule fois dans cette section. Périmètre strict : Po Poulet, son dépôt de marque et les surfaces Po Poulet du runtime partagé nécessaires à cette vérification.

### Références canoniques / architecture

- Dépôt de marque et continuité : takatakca/POPOULET.CA, public, non archivé, branche par défaut main. HEAD observé avant cette écriture : 3af7e96ffdf02e1ce2c0548aa9f44044f6a81a80.
- Note lue avant écriture : LIVE-STATUS-2026-12-14.md, blob 6445b3642a392bddc34b1995ca089cbadfdaf9f4; README : 646bd555e88749011ccce2be5520a654ab17ebfc.
- Le domaine popoulet.ca est servi par l'application multi-marque du dépôt runtime takatakca/BMBD.CA, et non par ce dépôt de marque. Ne pas déployer POPOULET.CA, ne pas repointer le domaine et ne pas changer DNS.
- Le code de marque runtime lu sur BMBD.CA/main (HEAD doc-only 9e6c3c74111e1209e3943e7f72bb6fa1e02d25c9; dernier SHA applicatif 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0) déclare explicitement Po Poulet avec la seule cuisine st-leonard, aucune cuisine NDG, et une référence DoorDash inactive 34494017. La configuration, non une page publique périmée, établit l'intention de marque : Saint-Léonard seulement. Adresse publique utilisée dans les notes : 5839 rue Jean-Talon E, Montréal QC H1S 1M4.

### Première passe — cycles read-only indépendants

Les contrôles suivants ont été effectués en lectures séparées (GET / recherche; aucune mutation de code, de branche, de workflow ou de production) :

1. Recherche globale du dépôt par popoulet.
2. Recherche du dépôt parmi les dépôts accessibles à l'installation GitHub.
3. Lecture des métadonnées du dépôt, visibilité, archive, branche par défaut et permissions.
4. Lecture de la référence main.
5. Lecture du commit courant main et de son message.
6. Lecture de la racine du dépôt.
7. Vérification distincte du chemin docs/ sur main (404; aucun dossier ne doit être présumé).
8. Inventaire des pull requests du dépôt.
9. Inventaire des issues du dépôt.
10. Inventaire des branches et de leurs SHAs.
11. Inventaire des GitHub Actions runs récents.
12. Lecture de la liste des releases (aucune release retournée).
13. Lecture des labels du dépôt.
14. Lecture intégrale de LIVE-STATUS-2026-12-14.md, avant écriture.
15. Lecture de README.md.
16. Lecture de COMPANY-INFORMATION.md comme document maître (aucune donnée non nécessaire recopiée).
17. Lecture de la PR #2 et de ses métadonnées.
18. Lecture distincte des revues de la PR #2.
19. Lecture du run CI #179 et de son SHA exact.
20. Lecture distincte des étapes du job CI #179.
21. Lecture du commit BMBD.CA/main et comparaison du dernier SHA applicatif au HEAD documentaire.
22. Lecture de la PR runtime BMBD #55.
23. Lecture du statut combiné du commit courant de POPOULET.CA/main (aucun status reporté).
24. Lecture ciblée de src/config/brands.ts pour la configuration Po Poulet.
25. Lecture ciblée du filtre de cuisines src/lib/brand/selected-location.ts.
26. Lecture de la route d'index des succursales.
27. Lecture de la route de détail /locations/$slug.
28. Lecture du générateur sitemap.xml.
29. Lecture de robots.txt.
30. Lecture du helper de métadonnées SEO du menu.
31. Lecture du helper de sécurité des en-têtes HTTP.
32. Lecture de l'alerte anti-fraude Po Poulet.
33. Lecture de la section carte/emplacement (placeholder visuel).
34. Lecture de l'aperçu de l'application web.
35. Recherche de l'intégration Google Drive et de son état administrateur.

### Résultats GitHub — branche, PR et CI

- Branche marque main = 3af7e96ffdf02e1ce2c0548aa9f44044f6a81a80 avant cette note. La branche taktak/site-v1 = 1b0a4b0770989a38c81ce522733cb02e73ae50a5.
- PR #2 « Clone pppmtl.com rebrandé Po Poulet (brouillon) » : OPEN / DRAFT / non fusionnée, HEAD 1b0a4b0770989a38c81ce522733cb02e73ae50a5, base historique e28d883b7e9ee34da5e53a526a07e2fc0db1b134, mergeable=false, mergeable_state=dirty, 125 commits et 938 fichiers annoncés. Deux revues observées, toutes deux COMMENTED; aucune approbation formelle observée. La garder en brouillon; aucune autorisation de merge/publication n'est impliquée.
- CI exacte de la tête PR #2 : run #178 / 49193343857 (push) et run #179 / 49193349281 (pull_request), tous deux COMPLETED / SUCCESS sur le SHA ci-dessus. Le job verify du run #179 rapporte succès pour install Bun, PostgreSQL 16, migrations/rôle à privilèges minimaux, typecheck, tests, intégration durable PostgreSQL, build, serveur Node et smoke test compilé. Cela certifie la branche candidate, pas le runtime public.
- Sur POPOULET.CA/main, le combined status ne renvoie aucune entrée; le dossier .github/workflows et le dossier docs/ n'existent pas sur ce HEAD (404). Ne pas attribuer au dépôt de marque un workflow de déploiement qui n'y est pas observé.
- Dans le dépôt runtime BMBD.CA, PR #55 « fix(popoulet): isolate homepage locations and franchise offers » est MERGED le 14 décembre 2026 à 12:49:14Z, merge commit beb82694f5e6848d0394cd25641eba28e87f2320. Son exact-head CI historique #358 / 49193576250 est consigné SUCCESS 2/2 dans les notes projet.
- HEAD runtime actuel au contrôle : 9e6c3c74111e1209e3943e7f72bb6fa1e02d25c9; dernier SHA applicatif 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0. Compare GitHub : 10 commits d'avance, 0 en retard; tous les 10 commits changent uniquement des notes/documents (BLOCKERS.md, HANDOFF.md, NOTES.md, PUBLIC-AUDIT-ANGLE-B-2026-12-14.md, STATUS.md, TASK-QUEUE.md, WORKLOG.md). Pas de nouveau code runtime depuis le SHA applicatif attesté.
- CI runtime #622 / run 49300919705 sur le HEAD documentaire 9e6c3c7... : COMPLETED / SUCCESS, deux jobs SUCCESS selon le read-back du journal (typecheck/lint/tests/build; PostgreSQL/schema/isolation). Cette CI ne prouve pas une publication.
- Workflows de publication Coolify #559 / 49300921807, #560 / 49300922907, #561 / 49300934192 : COMPLETED / SKIPPED. Aucun déploiement/refresh/restart observé.

### Blocage Coolify — preuve historique exacte, garée sans contournement

Run runtime Coolify #552 / 49297518670, job deploy (job ID 151680778668), a terminé FAILURE. Le journal contient littéralement :

"Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret."

Le même journal termine la vérification publique par :

"bmbd.ca never served verified SHA 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0; last health={'status': 'ok', 'service': 'bmbd', 'commit': '2d547be0f50e200a4da926d0d208ee5696ef772a'}"

Ces deux lignes décrivent le run historique #552, pas un nouvel essai ni la disponibilité actuelle du secret ou du serveur. Blocage garé à l'admin/autorité Coolify : ne pas chercher, demander, afficher, copier, créer ni remplacer le secret; ne pas bypasser le workflow; ne pas déclencher de redéploiement. Aucun 503 Coolify actuel n'a été prouvé pendant cette reprise. Les erreurs de lecture des URLs de santé dans le navigateur ne sont pas un code HTTP.

### Contrôle des routes publiques et des liens — contenu récupéré aujourd'hui

Lectures du crawler web le 14 décembre 2026; le crawler restitue le contenu et le titre de page, pas le code HTTP ni les en-têtes edge :

- https://popoulet.ca/ (ref web turn754453view0) : en-tête supérieur Po Poulet · Saint-Léonard; la page annonce 193 articles. Pourtant, elle affiche aussi « Po Poulet NDG », affirme une cueillette/livraison de la cuisine NDG sur Somerled, présente un aperçu de démonstration « Po Poulet NDG », puis expose 6280 Av. Somerled, Montréal QC H3X 2B6, deux emplacements ouverts, et « Appeler BMBD ». Le pied de page décrit correctement Po Poulet · Saint-Léonard, 5839 rue Jean-Talon E, H1S 1M4 et 11 h–23 h. Contradiction dans la même page.
- La destination itinéraire de la carte d'accueil porte explicitement l'identité Bin Molle & Bin Dure et 6280 Av. Somerled (NDG), pas le seul emplacement Po Poulet configuré.
- https://popoulet.ca/locations (ref turn754453view1) : titre HTML récupéré « Bin Molle & Bin Dure Locations | Montréal & Area »; deux succursales listées comme ouvertes : NDG, 6280 Av. Somerled et Saint-Léonard, 5839 rue Jean-Talon E.
- https://popoulet.ca/locations/saint-leonard (ref turn754453view2) : titre récupéré « Bin Molle & Bin Dure Saint-Léonard — 5839 Rue Jean-Talon E, Montréal »; adresse, téléphone et heures Saint-Léonard cohérents, mais le sous-titre visible dit Bin Molle & Bin Dure.
- https://popoulet.ca/menu (ref turn754453view3) : titre récupéré « Full menu | Po Poulet Montréal » malgré le contenu français; 17 catégories, 196 produits. La page d'accueil annonce 193, soit écart de 3. Ne pas supprimer/ajouter produits ni modifier prix pour réconcilier sans source catalogue officielle et décision propriétaire.
- /locations/ndg : lecture directe non disponible dans ce crawler à ce contrôle; statut HTTP et comportement de route non déterminés. Ne pas revendiquer 404 ou 200 sur la base de cet essai.
- /robots.txt, /sitemap.xml, /healthz : erreurs d'accès du crawler; aucun statut HTTP ni contenu public certifié. Même prudence pour les hôtes www.
- /support, /faq, /gift-cards : les pages publiques déclarent encore que support/historique de commande n'est pas relié à Po Poulet, que les réponses propres à la marque sur commandes/prix/fidélité/cartes-cadeaux ne sont pas confirmées, et que disponibilité/conditions de cartes-cadeaux ne sont pas confirmées. Aucun achat/émission/envoi testé.

### Contrôles source ciblés — ce qu'ils démontrent et ne démontrent pas

- src/config/brands.ts, SHA c4280a66245ca61b77cd21d91f7bfab82d5bb28d, entrée Po Poulet : commentaire « Saint-Léonard only », kitchens ne contenant que st-leonard; le lien DoorDash 34494017 est explicitement live:false.
- src/lib/brand/selected-location.ts, SHA 380666364500c6ea58cd70d1ed0931a98f4c1f32 : helper d'allowlist de cuisine et prédicat brandCanViewLocation.
- src/routes/locations.index.tsx, SHA b6071973757391b90fd4f3278566aad00028af9b : filtre l'index par les IDs de cuisine déclarés de la marque; cette source contredit le NDG affiché publiquement, signe que la correction de code n'est pas prouvée LIVE.
- src/routes/locations.$slug.tsx, SHA 0adb97ed04cb1f06d57ee1a537f8098360d3002a : le loader refuse un détail dont l'emplacement n'est pas dans l'allowlist; comportement source, non preuve du code déployé.
- src/routes/sitemap[.]xml.ts, SHA a547eff847a7e561ae3e93a756f1fff8ab9a29ce : pour les marques non PPP, construit les URLs de succursale avec toutes les locations ouvertes, sans filtre d'allowlist de marque. Défaut source SEO à corriger/revoir; XML public non récupéré.
- src/routes/robots[.]txt.ts, SHA e8cd4ef9a44e496029f5e379d82ea9c812c3a19e : génération par domaine et référence à son sitemap; résultat servi non vérifié.
- src/lib/brand/menu-seo.ts, SHA 924d60fb45fcc1b8a0f5c73dbce24a895f4fb566 : titre générique anglais « Full menu » pour toutes les marques sauf Place Afrique; concorde avec le titre anglais observé sur le menu français.
- src/lib/security/http-response-headers.server.ts, SHA 1d2e13ddf2ffe61c1d7d6c3bcb7996028cde453f : ajoute nosniff, Referrer-Policy, X-Frame-Options, CSP frame-ancestors et protections no-store/noindex des routes privées. HSTS et Permissions-Policy absents de ce helper; en-têtes réellement servis par le proxy/CDN non mesurés.
- src/components/security/po-poulet-fraud-alert.tsx, SHA f5cfeb0634edbd168ea92f30dcb107a46ee0780e : alertdialog/modal, libellés et Escape présents; pas de gestion explicite de focus initial, piège ni restitution du focus dans ce composant. Validation WCAG/clavier/lecteur d'écran réelle non effectuée.
- src/components/home/locations-section.tsx, SHA d6a035c9bb3508276b9222faad9aff1281e4e3c3 : image de succursale est encore const storefront = "", placeholder visuel.
- src/components/home/app-preview.tsx, SHA 7eb561e5a9ad16c724d234ec5ab54d4c63fd34de : aperçu basé sur le menu/localisation et prise en compte de prefers-reduced-motion; l'aperçu public est marqué démo, ce n'est pas une recette tactile de l'application réelle.

### Risques / décision queue

P0 — propriétaire/admin :
1. L'admin responsable doit traiter le blocage d'identifiants par le processus approuvé dans GitHub/Coolify; ne pas exposer de secret dans un chat, une note ou un journal. Aucune action de l'agent.
2. Une publication éventuelle doit emprunter uniquement le workflow officiel après CI du HEAD applicatif exact et autorisation propriétaire; ce checkpoint n'autorise pas de publication.

P1 — marque et SEO :
3. La seule succursale Po Poulet configurée est Saint-Léonard. Retirer NDG du contenu/aperçu/itinéraire/métadonnées publics via revue de code, ne toucher aucune autre marque.
4. Confirmer après version autorisée que /locations est Po Poulet-only, que /locations/ndg renvoie 404, et que /locations/saint-leonard présente les titres et données structurées Po Poulet.
5. Filtrer le sitemap par allowlist de la marque; vérifier le XML effectivement servi, canonical, robots, Open Graph et titres trilingues.
6. Enquêter sur l'écart accueil 193 / menu 196 à partir d'un catalogue autorisé; aucune modification commerciale à l'aveugle.
7. Confirmer l'itinéraire Google Maps, CTA support, offre téléphonique et liens de plateforme, sans activer la référence DoorDash inactive.

P2 — sécurité, a11y et performance :
8. Collecter les vrais en-têtes HTTP à l'edge (HSTS, CSP complète, Permissions-Policy, nosniff, Referrer-Policy, X-Frame-Options) et vérifier cache privé; aucune mesure edge n'a été prise.
9. Effectuer une revue WCAG 2.2 AA manuelle clavier/focus/lecteur d'écran/zoom/contraste/motion réduit et viewport mobile réel; corriger la gestion de focus du modal si confirmée.
10. Obtenir le visuel officiel autorisé, puis mesurer Lighthouse/PageSpeed mobile (LCP/INP/CLS), poids JS/CSS/images, cache et réseau. Aucune mesure chiffrée n'est affirmée.

P3 — opérations / légal :
11. Obtenir approbation et propriétaire clair pour support/FAQ/cartes-cadeaux/Rewards et conditions de vente/loi applicable avant toute revendication de fonctionnalité; pas de commande, paiement, remboursement ou achat de test.
12. Réconciliation du catalogue et toute décision de commerce uniquement avec Matt / propriétaire, sans inventer sa décision.

### Google Drive — tentative documentée

Recherche de plugin Google Drive effectuée dans cette session : google-drive, état DISABLED_BY_ADMIN, politique NOT_AVAILABLE, installed=false. Aucun outil Drive accessible; pas de lecture, écriture, sync ou read-back Drive possible. Aucune tentative de connexion, changement de permission ou compte alternatif. Cette note GitHub est la seule mise à jour effectuée.

### Garde-fous confirmés

Aucun courriel ou brouillon, achat, paiement, vraie commande, connexion à un compte marchand, lecture/modification de secret, changement Clover/DoorDash, DNS, fichier de production, déploiement, restart, suppression, merge de PR ou changement de compte n'a été effectué. Aucune décision Matt n'a été supposée. Aucun pourcentage n'est avancé faute de modèle d'acceptation pondéré approuvé.

### Seconde passe de vérification

À inscrire après l'écriture : relecture immédiate du fichier et des SHAs/PR/CI/déploiement et des routes publiques; aucune revendication ne sera basée uniquement sur le succès CI. **Verdict maintenu : NON FINALISÉ.**

— Taktak | Refill successor | Po Poulet only | 14 décembre 2026


### Seconde passe terminée — read-back indépendant après la première écriture — 14 décembre 2026, ~08:56 EST

**Confirmation de l'écriture précédente :** read-back intégral de cette note sur main, blob SHA 254f5d8e0c0fdde2d31f666289c5a9dd7d3285ad; le claim « Refill successor — 14 décembre 2026 » et le message Coolify exact y sont présents. Commit de la première écriture : 0a24211c98832fd013ea576773fcedb6fe5f08f4.

**Seconde passe, lectures séparées (toutes read-only; aucun merge, CD, secret ou compte touché) :**
1. Relecture intégrale du fichier de continuité après commit : SHA ci-dessus, claim et texte de blocage présents.
2. Relecture indépendante des métadonnées de POPOULET.CA : même dépôt public/non archivé, main par défaut, permissions disponibles confirmées.
3. Relecture du commit main : 0a24211c98832fd013ea576773fcedb6fe5f08f4, message docs(popoulet): record refill successor verification and queue.
4. Relecture des branches : main au commit documentaire ci-dessus; taktak/site-v1 toujours 1b0a4b0770989a38c81ce522733cb02e73ae50a5.
5. Relecture de la collection PR : seule PR ouverte observée = #2.
6. Relecture de la ressource REST PR #2 : OPEN/DRAFT, dirty/non-mergeable, même HEAD/base, 125 commits, 938 fichiers.
7. Relecture indépendante des revues PR #2 : deux commentaires, aucun APPROVED.
8. Relecture des derniers commits PR #2 : aucun changement de HEAD observé, même tête de branche.
9. Relecture du workflow run #179 : COMPLETED/SUCCESS, HEAD exact 1b0a4b0770989a38c81ce522733cb02e73ae50a5.
10. Relecture distincte des étapes du job #179 : toutes les étapes attendues SUCCESS.
11. Relecture du HEAD BMBD.CA/main : celui-ci avait avancé à 4a721eb8e683ec62bc5b5e6798c9f414d70c51fb après la note initiale.
12. Nouveau compare BMBD depuis le dernier SHA de code 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0 : 12 commits en avance, 0 en retard; fichiers modifiés uniquement documentaires.
13. Relecture du run runtime CI #622 : COMPLETED/SUCCESS sur 9e6c3c74111e1209e3943e7f72bb6fa1e02d25c9.
14. Relecture distincte des deux jobs #622 : PostgreSQL/schema/isolation SUCCESS et typecheck/lint/tests/server build SUCCESS.
15. Relecture du workflow Coolify #559 : COMPLETED/SKIPPED.
16. Relecture indépendante du workflow Coolify #560 : COMPLETED/SKIPPED.
17. Relecture indépendante du workflow Coolify #561 : COMPLETED/SKIPPED.
18. Relecture du workflow historique Coolify #552 : FAILURE sur le SHA 187046c6c61ef1856f1e21f04b423d5f8f4ef0e0.
19. Relecture de src/config/brands.ts : même SHA c4280a66245ca61b77cd21d91f7bfab82d5bb28d; seule cuisine st-leonard; DoorDash store 34494017 toujours live:false.
20. Relecture de src/routes/sitemap[.]xml.ts : même SHA a547eff847a7e561ae3e93a756f1fff8ab9a29ce; aucune fonction brandKitchenOptions/filtre allowlist dans la construction actuelle de la liste franchise.
21. Relecture de src/lib/security/http-response-headers.server.ts : même SHA 1d2e13ddf2ffe61c1d7d6c3bcb7996028cde453f.
22. Relecture de src/lib/brand/menu-seo.ts : même SHA 924d60fb45fcc1b8a0f5c73dbce24a895f4fb566.
23. Relecture de src/components/security/po-poulet-fraud-alert.tsx : même SHA f5cfeb0634edbd168ea92f30dcb107a46ee0780e.
24. Relecture de src/components/home/locations-section.tsx : même SHA d6a035c9bb3508276b9222faad9aff1281e4e3c3; placeholder photo vide toujours présent.
25. Nouvelle recherche de Google Drive : même état DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false.
26. Relecture complète du journal du job Coolify #552 : les deux chaînes exactes d'erreur et d'écart SHA rapportées plus haut sont toujours présentes.
27. Nouvelle lecture de la page d'accueil : mêmes contradictions (NDG/Somerled/BMBD et compteurs).
28. Nouvelle lecture de /locations : mêmes deux emplacements, titre BMBD.
29. Nouvelle lecture de /locations/saint-leonard : même titre/sous-titre BMBD malgré l'adresse Po Poulet correcte.
30. Nouvelle lecture de /menu : même titre anglais, 17 catégories et 196 produits.
31. Relecture du lien d'itinéraire NDG : destination littérale Bin Molle & Bin Dure, 6280 Av. Somerled, Montréal QC H3X 2B6.
32. Relecture du lien d'itinéraire Saint-Léonard : destination 5839 Rue Jean-Talon E, Saint-Léonard QC H1S 1M4.
33. Relecture de /support : les messages et l'historique des commandes ne sont pas reliés à cette marque.
34. Relecture de /faq : les réponses propres à cette franchise sur commandes, prix, fidélité et cartes-cadeaux ne sont pas confirmées.
35. Relecture de /gift-cards : disponibilité et conditions non confirmées; aucun achat/émission/envoi disponible sur cette page.

**Changement documentaire intercurrent observé :** pendant cette seconde passe, le HEAD partagé BMBD est passé à 4a721eb8e683ec62bc5b5e6798c9f414d70c51fb, commit « docs(bmbd): record angle C second-pass verification results ». Le nouveau compare compte maintenant 12 commits doc-only depuis 187046c6; le fichier supplémentaire PUBLIC-AUDIT-ANGLE-C-2026-12-14.md est documentaire. C'est une modification du dépôt partagé par son propre suivi BMBD, constatée seulement; aucune partie de ce travail n'est revendiquée comme livraison Po Poulet, aucun document BMBD n'a été touché dans cette reprise.

**Limites et erreurs garées :**
- Le batch trop large de la vérification a retourné exactement « Code Mode exceeded the maximum number of tool calls. » Ce batch n'a pas produit de résultat; les lectures ont été reprises en lots plus petits et les résultats ci-dessus proviennent des lectures complétées.
- Aucun Coolify HTTP 503 n'a été observé dans les runs consultés; le blocage actuel de cette relève reste la preuve historique du run #552 (secret manquant + SHA public ancien), et les workflows #559–#561 sont SKIPPED.
- Le journal historique #558 mentionné dans les anciennes notes rapportait « Clover menu HTTP 503 » et « /terms HTTP 404 » à une date antérieure. Ceci concerne le feed Clover / les conditions sur une ancienne observation, pas un nouveau Coolify 503; ni Clover ni /terms n'ont reçu de statut HTTP frais dans cette passe.
- Les erreurs de lecteur web sur /robots.txt, /sitemap.xml et /healthz ne révèlent pas de statut HTTP; ne pas les transformer en preuve de panne.
- Aucune décision de Matt ni autorisation de déployer n'a été observée ou supposée.

**Verdict après seconde passe : NON FINALISÉ.** Les constats publics restent incompatibles avec la configuration Saint-Léonard seulement; PR #2 reste draft/dirty; l'app runtime a une CI documentaire verte, mais pas de déploiement Coolify confirmé ni de preuve d'exact-SHA public. Drive toujours bloqué par politique admin. La note Po Poulet n'établit ni 100% LIVE ni un pourcentage inventé.

— Taktak | Refill successor second verification | Po Poulet only | 14 décembre 2026


## Session Claude (Opus 5.5) — 14 décembre 2026, ouverte 08:48 EST — delta-check HTTP réel, TXT, CI + correctif sitemap — CLAIM (clos : voir « Clôture » ci-dessous)

**Claim / anti-chevauchement.** Relu avant toute écriture : README, cette note jusqu'au « Refill successor » (0a24211 / b2d6955), notes de la branche `taktak/site-v1` (AGENT_HANDOFF, TASK_QUEUE, BLOCAGES, DECISIONS, FINALISATION-2026-12-13, WORKLOG), knowledgeAI (WORKLOG, `projects/BIZDEV.md`), notes BMBD.CA (HANDOFF, STATUS, TASK-QUEUE, audits angle B et angle C) et Drive (dossier « Po Poulet » + dossier des notes BIZDEV, dont « 2026-12-14 08-55 — BIZDEV — PAQUET D'EXÉCUTION PROPRIÉTAIRE »). **Aucun verrou trouvé.** Chevauchements bornés : le fil BIZDEV tient le paquet TXT / Merchant Center (non refait ici, seulement revérifié); l'angle A BMBD détient les PR #73/#74/#75 (métadonnées, accessibilité mobile, sonde exact-SHA) — non touchées, aucune métadonnée de `/menu` modifiée ici; le « Refill successor » est une passe de vérification en lecture seule. **Périmètre réservé à cette session :** (1) delta-check HTTP réel (curl), DNS TXT et CI; (2) correctif source du sitemap Po Poulet (allowlist de marque) en PR sur `takatakca/BMBD.CA` — sans fusion ni déploiement; (3) synchronisation Drive (le connecteur Google Drive fonctionne dans cette session).

**Déjà vérifié (2 passes curl identiques, 13:54:33Z et 13:58:19Z) :** `/healthz` de popoulet.ca, www.popoulet.ca, bmbd.ca et www.bmbd.ca = HTTP 200 `{"status":"ok","service":"bmbd","commit":"2d547be0f50e200a4da926d0d208ee5696ef772a"}` (ancien build, premier relevé HTTP direct du jour); `/locations/ndg` = HTTP 200 (doit devenir 404); `/sitemap.xml` servi = HTTP 200 et **contient `https://popoulet.ca/locations/ndg`**; TXT `google-site-verification` de popoulet.ca **absent** (dns.google + Cloudflare, 13:56:16Z). Détails et restant exact : section de clôture à suivre.


## Clôture — Session Claude (Opus 5.5) — 14 décembre 2026, ~09:10 EST — NON FINALISÉ (100 % LIVE non atteint)

### Fait et vérifié

**1. Site — HTTP réel (curl, GET seulement, 2 passes identiques 13:54:33Z et 13:58:19Z; aucune commande, aucun formulaire)**

| URL | HTTP | Constat |
|---|---|---|
| `/healthz` popoulet.ca, www.popoulet.ca, bmbd.ca, www.bmbd.ca | 200 | `{"status":"ok","service":"bmbd","commit":"2d547be0f50e200a4da926d0d208ee5696ef772a"}` sur les 4 hôtes : la production sert toujours l'ancien build (dernier code de `main` : `187046c6…`). |
| `/` et `https://www.popoulet.ca/` | 200 | Titre Po Poulet Saint-Léonard, mais texte encore « Po Poulet NDG », Somerled ×3, 6280 ×2, « BMBD » ×1, « 193 articles »; aucun lien vers la politique de confidentialité dans le HTML de l'accueil. |
| `/locations` | 200 | Titre « Bin Molle & Bin Dure Locations \| Montréal & Area »; 6280 Av. Somerled listé. |
| `/locations/ndg` | **200** | Page BMBD NDG (doit devenir 404). |
| `/locations/saint-leonard` | 200 | Titre « Bin Molle & Bin Dure Saint-Léonard — 5839 Rue Jean-Talon E, Montréal ». |
| `/menu` | 200 | Titre « Full menu \| Po Poulet Montréal »; 196 produits (accueil : 193). |
| `/robots.txt` | 200 | `Allow: /`, `Disallow: /dev/`, `/account`, `/admin`; `Sitemap: https://popoulet.ca/sitemap.xml`. |
| `/sitemap.xml` | 200 | 11 URL, dont **`https://popoulet.ca/locations/ndg`** (et `/marques`). |
| `/privacy.html` | 200 | Titre « … — MontrealHub · Bin Molle & Bin Dure »; nomme Pierre Lévesque et Quadro Holdings Ltée, mais sa portée déclarée est « l'application MontrealHub et le site bmbd.ca », pas popoulet.ca. |
| `/privacy`, `/terms` | 404 | — |
| `/support`, `/faq` | 200 | — |
| `/api/mobile/v1/catalog` | 200 | 193 articles, 17 catégories, 18 marques; `locations` = BMBD NDG seulement; `deliveryLocationSlugs` = `["ndg"]`; `onlineOrdering`/`card`/`interac` = false. Catalogue de l'app MontrealHub du groupe, dormant/non lié (PP-17) : constaté, non modifié. |
| `/api/public/clover-menu` | 503 | « Live Clover menu unavailable ». |
| `http://popoulet.ca/` | 302 | → `https://popoulet.ca/`. |

En-têtes HTTP de `/` (réponse de l'origine) : `content-security-policy: frame-ancestors 'self'`, `referrer-policy: strict-origin-when-cross-origin`, `x-content-type-options: nosniff`, `x-frame-options: SAMEORIGIN`; **aucun HSTS ni Permissions-Policy**. DNS : popoulet.ca → 209.145.49.63.

**2. TXT Merchant Center — DNS (dns.google + Cloudflare, 13:56:16Z)**

- popoulet.ca et www.popoulet.ca : seulement `facebook-domain-verification=…` et SPF; **`google-site-verification` absent**. Témoins : ooeuf.ca absent, pipita.ca présent. NS : ns1–ns4.mysecurecloudhost.com (Mochahost).
- Valeur à poser, méthode et séquence Search Console → Merchant Center Po Poulet 5882470697 : déjà préparées par le fil BIZDEV dans le Drive (« 2026-12-14 08-55 — BIZDEV — PAQUET D'EXÉCUTION PROPRIÉTAIRE », jeton du 23 oct. marqué « À CONFIRMER par Matt »; ne jamais en générer un autre). La source supplémentaire `image_link` Po Poulet (175 lignes, 200 webp) est prête dans le même dossier, à téléverser **après** la réclamation du site. Non refait ici.

**3. CI / CD (API GitHub)**

- BMBD.CA `main` = `2059c6b8…` (14:01Z). Dernier commit applicatif : `187046c6c61ef1856f1e21f04b423d5f8f4ef0e0` (13:27Z); compare `187046c6…2059c6b8` : 13 commits, uniquement des `.md` racine (BLOCKERS, HANDOFF, NOTES, PUBLIC-AUDIT-ANGLE-B/C, STATUS, TASK-QUEUE, WORKLOG). CI #612 SUCCESS sur `187046c6`; CI #622–#625 SUCCESS sur les têtes documentaires.
- « Deploy BMBD to Coolify » #562, #563, #564, #565 : conclusion **SUCCESS mais aucun déploiement** — l'étape « Decide whether source changes require a production deployment » classe ces commits « documentation-only »; contrôle du secret, synchronisation, mise en file et preuve LIVE SKIPPED; seule l'étape « Record documentation-only change without deploying production » s'exécute. Ne pas lire ce « success » comme une publication.
- Le workflow ne se déclenche qu'après une CI de push `main` verte et ne publie que si le commit change un fichier non documentaire; il n'a pas de déclencheur manuel. Dernier essai réel : #552 / `49297518670` FAILURE au contrôle du secret (message exact transcrit plus haut). Après la configuration du secret par l'administrateur, il faudra donc un commit applicatif sur `main` (par exemple la fusion de la PR #76 ci-dessous) pour tenter la publication.
- POPOULET.CA PR #2 : OPEN / DRAFT, tête `1b0a4b07…`, `mergeable=false` / `dirty`; compare `main...taktak/site-v1` : diverged, 125 en avance, 16 en retard (base `e28d883…`). CI #178/#179 SUCCESS sur `1b0a4b07…` (inchangé).

**4. Correctif source fait (sans geste propriétaire) : [BMBD.CA PR #76](https://github.com/takatakca/BMBD.CA/pull/76) — brouillon, non fusionné, non déployé**

- Branche `fix/popoulet-sitemap-brand-locations-20261214`, commit `27ce7861365e6bf784a3a5ed078df45ffbf7772a` : la liste « franchise » de `src/routes/sitemap[.]xml.ts` passe par `locationsForBrand`, la même allowlist que `/locations` et `/locations/$slug`; test ajouté `src/routes/__tests__/-sitemap-brand-locations.test.ts` (Po Poulet = saint-leonard seul; BMBD = ndg + saint-leonard; aucune marque franchise ne liste une page de succursale que sa route refuse).
- Effet calculé sur toutes les marques : popoulet.ca retire `/locations/ndg`; pizzaalgerie.on2go.ca retire `/locations/saint-leonard` (déjà 404 sur ce domaine); BMBD et les 14 autres marques inchangées; branche PPP intacte.
- Vérifié localement : build Node (`NITRO_PRESET=node-server`), typecheck, lint (0 erreur), 406 tests réussis / 14 ignorés, `scripts/test_bmbd_deploy.py` 13 OK; serveur local interrogé par en-tête Host : popoulet.ca et www → sitemap = `/locations/saint-leonard` seul, `/locations/ndg` 404, `/locations/saint-leonard` 200; bmbd.ca → ndg + saint-leonard, 200/200.
- CI de la PR : PPPMTL CI #626 / `49304209454` COMPLETED / SUCCESS, 2/2 jobs. Le workflow Coolify associé (#566) est SKIPPED (événement pull_request). PR `mergeable=true`, `clean`.

**5. Aperçu local de `main` (+ #76) servi pour Host popoulet.ca — ce que la publication changera**

Accueil sans NDG/Somerled/6280/BMBD, 193 articles; `/locations` « Po Poulet Locations | Montréal & Area »; `/locations/saint-leonard` « Po Poulet — Saint-Léonard | Montréal »; `/menu` affiche 193 (l'écart 193/196 disparaît). Restent après publication : titre anglais de `/menu` (« Full menu | Po Poulet Montréal ») et `/privacy.html` (politique MontrealHub · Bin Molle & Bin Dure).

**6. Drive** : le connecteur Google Drive fonctionne dans cette session; dépôt et relecture des notes Drive consignés dans « Read-back final » ci-dessous.

### Restant exact

Gestes propriétaire / administrateur (Matt) :
1. Secret Actions `BMBD_COOLIFY_API_TOKEN` (ou `COOLIFY_TOKEN` / `COOLIFY_API_TOKEN`) : à configurer directement dans GitHub par l'administrateur, sans le transmettre à un agent. Ensuite un commit applicatif sur `main` (p. ex. la fusion de #76) déclenche la publication; exiger la preuve exact-SHA sur les 4 hôtes.
2. Fusion de BMBD PR #76 : sur autorisation de Matt seulement.
3. TXT `google-site-verification` de popoulet.ca chez Mochahost (confirmer d'abord le jeton du 23 oct., paquet BIZDEV), puis vérifier dans Search Console, réclamer le site dans Merchant Center 5882470697 et téléverser la source `image_link`.
4. Décisions de contenu : politique de confidentialité propre à Po Poulet (la page servie couvre MontrealHub/bmbd.ca; une politique Po Poulet FR/EN existe sur la branche de la PR #2, commit `9cc6fd347`, ni approuvée ni portée); `/terms` (404, texte légal approuvé requis); décisions PP déjà consignées à ne pas reposer.
5. Hors de portée d'un agent : HSTS / Permissions-Policy à l'edge (proxy Coolify), photo officielle de la succursale, Clover/MFA, marketplaces.

Travaux d'agent après publication : relire `/healthz` exact-SHA sur les 4 hôtes, `/locations/ndg` 404, sitemap sans NDG, titres Po Poulet, compteur 193 accueil et menu.

Non faits ici, pour ne pas chevaucher d'autres fils :
- titre français de `/menu` : périmètre des PR BMBD #62/#71/#73 (angle A BMBD);
- lien « Confidentialité » dans le pied de page franchise et pages légales par marque : la PR BMBD #52 (Café Bolon, brouillon, `dirty`) modifie déjà `brand-footer.tsx` et introduit des pages légales par marque; à reprendre après la décision sur #52;
- bulle d'aide flottante en bas à droite : interagit avec la barre de commande mobile fixe (PR BMBD #66/#74 de l'angle A); à faire après ces PR.

### Garde-fous

Aucun courriel, achat, paiement, commande, reset, déconnexion, accès ou modification de secret, changement DNS, action Coolify, déploiement, fusion ou modification Clover. Aucune note BMBD ni la PR #2 n'ont été modifiées. Aucun pourcentage global n'est avancé.

— Claude (Opus 5.5), session POPOULET finalisation du 14 décembre 2026 (ouverte 08:48 EST)

### Read-back final — 14 décembre 2026, 14:07Z

- GitHub : `LIVE-STATUS-2026-12-14.md` relu par l'API au commit `2a79d38744febf0f298c7ba011b367ae5d3cc074` (sha256 `919ed79c…7ba9`, identique à la copie locale); `README.md` relu, identique (sha256 `917c52cd…94e6`).
- Drive, dossier « Po Poulet » : « 2026-12-14 09-07 — Po Poulet — Delta-check HTTP réel, TXT, CI + correctif sitemap (BMBD PR 76) — fait vérifié et restant exact — Claude (Opus 5.5).md » (ID `1BZgzzd6kKrmBKpYL_tbyyqc56TL3cbUL`, sha256 `bc2a6221…3ca7`) et « 2026-12-14 — Po Poulet — LIVE-STATUS-2026-12-14 (copie de GitHub POPOULET.CA main 2a79d38).md » (ID `14Mhe6mE9ArubH6AozgHlIsxTIFyU_gDv`, sha256 `919ed79c…7ba9`) : téléchargés après dépôt, octets identiques aux originaux. Première synchronisation Drive de cette note depuis que les sessions précédentes ont trouvé Drive indisponible.
- Dernier contrôle en direct (14:07:34Z) : `/healthz` popoulet.ca et www toujours `2d547be0…`; `/sitemap.xml` servi contient toujours `/locations/ndg`; TXT `google-site-verification` toujours absent; BMBD PR #76 OPEN / DRAFT / `clean` sur `27ce786`.
- **Verdict : NON FINALISÉ.** Prochain geste bloquant : secret Coolify configuré par l'administrateur, puis fusion autorisée de #76 (ou autre commit applicatif) pour publier; TXT Mochahost pour Merchant Center.
