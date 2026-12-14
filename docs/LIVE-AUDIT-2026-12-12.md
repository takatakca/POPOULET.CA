# Po Poulet — contrôle LIVE et provenance de production — 2026-12-12 04:19 HNE — Taktak (Claude)

Contrôles faits depuis cette session, en lecture seule (aucune commande, aucun formulaire, aucun compte).
Heure exacte du relevé : `Sat Dec 12 09:19:43 UTC 2026` (04:19 HNE).

## 1. Ce qui sert popoulet.ca aujourd'hui — PROUVÉ

| Contrôle | Résultat |
| --- | --- |
| DNS `popoulet.ca`, `www.popoulet.ca` | A `209.145.49.63` |
| DNS `coolify.takatak.ca`, `pppmtl.com` | A `209.145.49.63` (même serveur) |
| `GET https://popoulet.ca/healthz` | HTTP 200 `{"status":"ok","service":"bmbd","commit":"2d547be0f50e200a4da926d0d208ee5696ef772a"}` |
| `GET https://www.popoulet.ca/healthz` | identique |
| `GET /` · `/menu` · `/api/mobile/v1/catalog` | 200 · 200 · 200 (`lang="fr-CA"`) |

**Conclusion.** popoulet.ca est EN LIGNE, mais servi par l'application **BMBD** (dépôt `takatakca/BMBD.CA`,
commit `2d547be0` = PR nº 46 de BMBD, fusionné le 2026-12-11 15:00 HNE), en tant que marque `popoulet`
de la plateforme multi-marques. Ce n'est **pas** le build de la PR nº 2 de ce dépôt.

Source de la décision (notes BMBD, `docs/ON2GO-SOUS-DOMAINES-2026-12-11.md`) : **décision de Matt du
2026-12-11 01:31 HNE** — les domaines resto sont servis en sous-domaines `on2go.ca` par le clone pppmtl
(BMBD), « même menu/prix/Clover, seul logo/nom change ». Alias `popoulet.on2go.ca` → marque `popoulet`.
Application Coolify nommée dans `BLOCKERS.md` de BMBD : `td7hwku7bjyfq5gb82fotapc`.

Cela répond aux deux questions ouvertes des relèves du 11 décembre :
- « cible Coolify localisée (DNS) » : le domaine pointe sur le serveur Coolify `209.145.49.63` et c'est
  l'app BMBD qui y répond pour popoulet.ca (preuve : `service":"bmbd"` sur `/healthz` du domaine).
- « 193 articles publics contre 176 au plus dans cette branche » : les 193 viennent du menu partagé
  BMBD, pas de la PR nº 2.

## 2. Défauts visibles sur le site Po Poulet LIVE (code BMBD, pas ce dépôt)

Contrôle navigateur Chrome sans session, 1366 px et 390 px, `fr-CA` :

1. Accueil : bouton **« APPELER BMBD »** (composant `src/components/home/need-help.tsx` de BMBD).
2. Accueil : lien d'itinéraire vers **« Bin Molle & Bin Dure, 6280 Av. Somerled »**.
3. `/locations` : titre de page **« Bin Molle & Bin Dure Locations | Montréal & Area »**.
4. Incohérence d'emplacement : bandeau « SAINT-LÉONARD » + titre « poulet frit à Saint-Léonard », mais
   sélecteur **« PO POULET NDG »** et texte « notre cuisine NDG sur Somerled ». Or la config BMBD de la
   marque dit « Po Poulet: Saint-Léonard only. Po Poulet NDG is never linked or mentioned (owner's
   order) » (commit BMBD 649fb25 du 2026-12-06), alors que ce dépôt applique « 11 h–23 h aux deux
   adresses » (Matt, 2026-12-06 et oui-à-tout du 2026-12-10). → **Question pour Matt** (voir § 4).
5. Logo : aucune image de logo ; une icône pilon générique remplace le logo Po Poulet approuvé.
6. Aucune bulle d'aide flottante ; la fenêtre d'inscription (`AcquisitionPopup`) n'est montée que pour
   la marque `bmbd`.
7. Titres anglais sur pages françaises : `/menu` « Full menu | Po Poulet Montréal », `/order`
   « Order online | Po Poulet — Pickup & Delivery ».

**Correctif préparé (2026-12-12 05:30 HNE)** : `docs/bmbd-patches/2026-12-12-alias-brand-residue.patch`
corrige les points 1, 2 et 3 ci-dessus et retire la bande d'avis Google de BMBD affichée sous Po Poulet
(lien vers les avis de BMBD). Testé sur une copie de BMBD (343 tests, build, rendu `Host: popoulet.ca`).
Non poussé : pas d'accès en écriture à BMBD.CA. Le point 4 dépend d'une décision : la commande en ligne de
BMBD n'a qu'un point de préparation (NDG), d'où « PO POULET NDG » dans le sélecteur.

Conforme : sélecteur FR/EN/ES visible ; `/privacy.html` 200 avec le responsable Loi 25 Pierre Lévesque ;
téléphone (450) 999-4999 ; horaires 11 h–23 h ; aucun lien DoorDash 27982486 ; Hochelaga absent.

## 3. Cette PR nº 2 (taktak/site-v1) — prête, non servie

- Commit `d966362` : logo 256 px WebP (17 Ko au lieu de 2,5 Mo sur chaque page), carte de partage
  1200×630, horaires dans le JSON-LD, titres FR d'abord. Test `src/config/business-seo.test.ts`.
- Commit `f26a67f` : `Dockerfile` + `.dockerignore`. Vérifié ici le 2026-12-12 : image construite,
  conteneur « healthy », `/healthz` 200 avec le SHA exact, `/`, `/menu`, `/order`, `/locations`,
  `/sitemap.xml`, `/api/mobile/v1/catalog` en 200, logo affiché net à 40 px (bureau) et 36 px (mobile).
- Typecheck propre, 307 tests réussis / 14 ignorés en local.

## 4. Ce qui demande Matt (en personne)

1. **Quel build doit servir popoulet.ca ?** Aujourd'hui l'app BMBD (décision on2go du 11 déc.).
   La PR nº 2 de ce dépôt reste prête mais non servie. Ne rien basculer sans Matt.
2. **Po Poulet NDG : affiché ou non ?** Ce dépôt : deux adresses. Config BMBD : Saint-Léonard seulement
   « par ordre du propriétaire ». Le site LIVE affiche les deux de façon incohérente.
3. Déploiement BMBD : jeton Coolify `BMBD_COOLIFY_API_TOKEN` (voir `BLOCKERS.md` de BMBD) — la
   production est figée à `2d547be0`, même si `main` de BMBD avance.
4. Clover (MFA), Google Business / Apple Maps (heures), portails livraison : inchangé, sessions de Matt.

Aucune fusion, aucun déploiement, aucun paiement, aucune signature, aucun changement de compte, aucun
courriel.

## Relecture publique complémentaire — 2026-12-13

Le lecteur web public a de nouveau affiché la racine `popoulet.ca` (instantané « Crawled: yesterday ») et le menu via le lien de la page d'accueil. L'accueil annonce 193 articles, deux emplacements ouverts et affiche encore `Po Poulet NDG`, la cuisine NDG/Somerled, la carte 6280 Somerled et `Appeler BMBD`. Le menu annonce 17 catégories / 196 produits, contient trois promotions téléphoniques qui nomment BMBD NDG, et affiche le titre anglais `Full menu | Po Poulet Montréal` sur la page française. Le décalage 193/196 reste inexpliqué.

Les GET directs `/healthz`, `/locations`, `/order` et `/privacy.html` n'ont pas été accessibles via le lecteur web; aucune réponse HTTP ni SHA frais n'est revendiqué. La dernière preuve positive exacte conservée reste le 12 décembre à 09:19:43 UTC : `status=ok`, `service=bmbd`, SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`.

Le correctif de séparation de marque est en BMBD PR #55, CI #348 SUCCESS 2/2, mais la PR reste OPEN/DRAFT et non déployée. Le contenu visible ne reflète donc pas encore les corrections de cette branche.

## Reprise de sécurité et d'identité — 2026-12-13

Le paquet Drive officiel du 30 octobre a été récupéré et inspecté : `snippets/alerte-fraude-popoulet.html`. Le texte exact a été intégré à BMBD PR #55 sous `PoPouletFraudAlert`, monté seulement sur `/account`, `/checkout` et `/orders/:id`; snooze 30 jours et Centre antifraude 1-888-495-8501 conservés. La limitation est explicitement documentée : un site web ne détecte pas un appel en cours.

Le logo Po Poulet approuvé (WebP 256, PNG 256, OG 1200×630) a été ajouté à BMBD PR #55 et relié au header, aux cartes, au favicon, à Open Graph et à l'API mobile.

État au nouveau HEAD `50eb7f87c496da6c118fdb54c71c85e14e103910` : OPEN/DRAFT/mergeable, aucun workflow/status disponible. Les anciens 2/2 du HEAD `069c9c5` ne couvrent pas ces changements; pas de merge ni de déploiement.
