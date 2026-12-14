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
