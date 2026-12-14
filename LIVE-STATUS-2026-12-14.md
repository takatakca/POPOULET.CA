# Po Poulet — live status and production handoff

**Checkpoint:** 14 December 2026, 07:50 EST (12:50 UTC)  
**Verdict:** **NOT 100% LIVE — source fix merged; production release not yet proven.**

## Correct production source

This repository (takatakca/POPOULET.CA) is the brand information/handoff repository. It is **not** the source repository currently serving the public site.

The public domain https://popoulet.ca/ is served from the shared application in takatakca/BMBD.CA. Do not deploy this repository as a replacement runtime or change domain routing.

## Change delivered to GitHub

- Po Poulet brand-isolation PR: https://github.com/takatakca/BMBD.CA/pull/55
- PR #55 merged on 14 December 2026.
- Merge commit / current main at merge: beb82694f5e6848d0394cd25641eba28e87f2320.
- Source branch head: 9577e81d550167c71e460e616bf990e52b1d5c5f.
- Exact-head CI: run #358 / 49193576250, **SUCCESS 2/2**. Both jobs succeeded: typecheck/lint/tests/server build and PostgreSQL schema/tenant isolation.
- Fix scope: Po Poulet location allowlist (Saint-Léonard only), per-brand phone/support/metadata, remove inherited BMBD offers and labels, hide unsupported direct checkout/cart paths, server-side order-creation guard, Po Poulet brand artwork, and regression tests.
- The merge did not itself prove a production deployment.

## Fresh public page review

Anonymous page reads on 14 December 2026:

| URL | Result |
|---|---|
| https://popoulet.ca/ | Page readable. H1 is Po Poulet; header says Saint-Léonard, but the page still exposes a “Po Poulet NDG” selector, says direct ordering is from the NDG/Somerled kitchen, lists two open locations including NDG, and shows BMBD-derived support wording. The fix is not yet reflected in LIVE. |
| https://popoulet.ca/locations | Page readable, but still lists Notre-Dame-de-Grâce / 6280 Av. Somerled and Saint-Léonard / 5839 Rue Jean-Talon E; page title still says “Bin Molle & Bin Dure Locations”. |
| https://popoulet.ca/menu | Page readable; 17 categories and 196 products. |
| Homepage catalogue counter | 193 products — discrepancy versus the menu page's 196. |

The domain is rendering pages, but these are content observations, not an exact-SHA health proof.

## Health, API and deployment evidence

- The latest recorded independent anonymous probe in the shared repository (14 Dec, 07:41 EST; CI test-only run #558 / 49288416942) reported the following **at that earlier checkpoint only**: bmbd.ca/healthz and www.bmbd.ca/healthz HTTP 200 but serving old SHA 2d547be0f50e200a4da926d0d208ee5696ef772a; mobile catalog HTTP 200 / 193 items / 17 categories / 18 brands; checkout flags onlineOrdering=false, card=false, interac=false; public Clover menu HTTP 503; /terms HTTP 404. This is not a measurement taken after the merge.
- Current merged main SHA: beb82694f5e6848d0394cd25641eba28e87f2320.
- Main CI run #582 / 49289993920: push on the merge SHA, currently **PENDING with zero jobs exposed**. A prior main CI run #573 / 49289756922 on SHA f33a54fb708f92f96de0397436737697b004af33 still had a PostgreSQL job in progress and occupied the shared main-branch concurrency slot when checked.
- Coolify workflow runs #518 / 49290002878 and #519 / 49290064253: both **SKIPPED**. The deploy job was skipped before the credential check; these runs do not establish whether the Coolify secret currently exists.
- Historical credential proof in the shared release notes: run #323 / 49212454408 failed with “Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.” This is historical; current secret status is unknown. Never read, request, copy, or bypass the secret gate.
- This execution environment currently cannot resolve popoulet.ca, www.popoulet.ca, or bmbd.ca via curl (DNS resolution error before HTTP). The web reader can still read public pages but cannot expose current API status codes. Do not interpret this local resolver failure as a global outage.

## Drive status

Google Drive connector google-drive is DISABLED_BY_ADMIN, installation policy NOT_AVAILABLE, installed=false. No Drive document was read, written, synchronized, or read back. No mirror is claimed. This is an administrator-controlled access blocker, not a reason to send email or use another account.

## Remaining acceptance gates

1. Allow main CI for exact merge SHA beb82694f5e6848d0394cd25641eba28e87f2320 to complete; require success on that exact SHA.
2. Ensure the controlled Coolify workflow runs on the successful current-main push. Keep the workflow's fail-closed secret guard; if credential check fails, document the exact step and stop before any alternate/bypass route.
3. After an actual deployment, perform anonymous GET verification on popoulet.ca and www.popoulet.ca, capture exact health response/SHA, and confirm the home/location pages no longer mention NDG or BMBD for Po Poulet. Also check the BMBD hosts to ensure the shared release did not regress them.
4. Resolve Clover inventory/API availability, the catalogue 193-vs-196 mismatch, and the current 503 recorded by the earlier probe. Do not create a real order or payment to test it.
5. Keep checkout disabled until the server/provider, durable order storage, location mapping, backup/restore, and rollback gates pass. Validate only with safe read-only or sandbox methods.
6. Obtain the approved legal/terms and Loi 25 requirements before publishing a real /terms page. Do not publish an internal draft as final legal terms.
7. After an administrator enables Google Drive and makes the connector installable, sync the project handoff/status/worklog and perform a Drive read-back.

**Completion accounting:** the source-code brand-isolation change is merged and passed its exact-branch CI. Production certification is still **NOT COMPLETE**. No agreed weighting exists for a defensible whole-project percentage; 100% LIVE must not be claimed until the exact-SHA deployment and remaining acceptance gates are verified.

No email was sent; no purchase, payment, customer order, DNS edit, Coolify mutation, Clover mutation, account reset, sign-out, or secret access/change was performed in this checkpoint.


## Follow-up checkpoint — 14 December 2026, 07:59 EST

- The first Po Poulet app change is already merged: PR #55 / merge commit `beb82694f5e6848d0394cd25641eba28e87f2320`. Its exact PR-head CI #358 passed both jobs.
- Main CI #592 on `ed1680abb5649f3ac9a0ca603cfd5cd0df15045e` found a stale offline release-verifier assertion: the source-derived BMBD menu proof expected the old unconditional phone-offer expression. Build, TypeScript, lint, app tests and PostgreSQL tenant checks passed; only the offline Coolify/deployment-safety step failed.
- Correction and safety work committed to the shared app at `52e9f4291d7209abf4e059a1712e9a63d6741cb4`:
  - source-derived verifier now expects phone offers to be gated to BMBD;
  - all menu category product cards are read-only whenever the integrated cart is unavailable;
  - release proof now checks exact-SHA health on BMBD apex/www and Po Poulet apex/www;
  - release proof checks Po Poulet homepage and `/locations` for Saint-Léonard / 5839 Rue Jean-Talon E and rejects NDG, 6280 Av. Somerled and BMBD brand residue;
  - offline regression test requires the Po Poulet domain/location proof.
- Main CI #598 / `49291729756` is queued on exact SHA `52e9f4291d7209abf4e059a1712e9a63d6741cb4` (checkpoint 07:59 EST). No deployment was triggered or verified yet.
- Previous live page evidence is unchanged until a deployment succeeds: public homepage still displayed Po Poulet NDG / NDG pickup / BMBD support, and `/locations` still had the old BMBD title and the NDG card.
- Coolify stays fail-closed. Historical credential error remains known from run #323; current token presence is not established until a future deployment job actually reaches the credential step.
- Google Drive remains `DISABLED_BY_ADMIN` / `NOT_AVAILABLE` / not installed. No Drive document can be updated or read back in this session.
- No orders, payments, purchases, emails, reset, sign-out, secret reads or credential changes were made.

**Current verdict:** source fixes merged, exact-main CI pending, production not deployed / not certified. No whole-project percentage is asserted because the acceptance checklist has no approved weighting and Clover/terms/checkout/legal gates remain outstanding.
