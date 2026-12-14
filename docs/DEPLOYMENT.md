## PP-07 — preuve de la cible — 2026-12-12 04:19 HNE (Taktak / Claude)

Relevé `Sat Dec 12 09:19:43 UTC 2026` :
- DNS A : `popoulet.ca` = `www.popoulet.ca` = `coolify.takatak.ca` = `pppmtl.com` = `209.145.49.63`.
- `GET https://popoulet.ca/healthz` et `https://www.popoulet.ca/healthz` → 200
  `{"status":"ok","service":"bmbd","commit":"2d547be0f50e200a4da926d0d208ee5696ef772a"}`.
- Donc l'app qui répond pour popoulet.ca sur ce Coolify est l'app **BMBD** (`takatakca/BMBD.CA`, commit de
  sa PR nº 46). Ses notes nomment l'app Coolify `td7hwku7bjyfq5gb82fotapc` et la décision de Matt du
  2026-12-11 01:31 HNE (domaines resto servis par le clone BMBD/on2go).

Pour servir CETTE branche à la place (décision de Matt seulement) : nouvelle ressource Coolify depuis
`takatakca/POPOULET.CA`, build pack **Dockerfile** (fichier racine, commit `f26a67f`), port 3000, variables
d'exécution de `.env.example` (DATABASE_URL PostgreSQL Coolify, clés Clover LIVE, SMTP), puis retirer
`popoulet.ca`/`www` du FQDN de l'app BMBD et les ajouter à la nouvelle. Recette : `/healthz` doit répondre
`service":"popoulet"` et le SHA exact. Vérifié localement le 2026-12-12 : image construite, conteneur
healthy, `/healthz` 200 avec SHA, `/`, `/menu`, `/order`, `/locations`, `/sitemap.xml`,
`/api/mobile/v1/catalog` en 200.
— Taktak (Claude)

---

## Contrôle de reprise — 2026-12-11 23:40 EST

**La vitrine publique a changé; la publication du candidat reste non certifiée.** La racine `https://popoulet.ca/` sert une vraie page Po Poulet avec menu/catégories, choix cueillette/livraison, deux emplacements et 193 articles annoncés. Le statut « page d'attente » des notes de 14:30 EST n'est plus le constat public courant. Cette page seule ne donne cependant aucun SHA de build.

Le contrôle web de cette reprise n'a pas obtenu de réponse exploitable sur `/healthz` ni `/menu`; ne pas convertir cette limite en code HTTP supposé. Les deux routes existent dans le code de `taktak/site-v1`. La route `/healthz` renvoie en source `status=ok`, `service=popoulet` et la valeur `commit` compilée ou fournie par `SOURCE_COMMIT`; seul un HTTP 200 public avec SHA complet identique permet de rapprocher le domaine au candidat. Le smoke test CI local de l'artefact compilé ne prouve pas que Coolify sert cet artefact.

### GitHub / CI exacte

- PR #2 : OPEN / DRAFT / non fusionnée; branche `taktak/site-v1`; HEAD `e4944579f73c4020fcefb7adff02867e6ad89fcb`; base `e28d883b7e9ee34da5e53a526a07e2fc0db1b134`.
- Push [48859874299](https://github.com/takatakca/POPOULET.CA/actions/runs/48859874299) et pull_request [48859885017](https://github.com/takatakca/POPOULET.CA/actions/runs/48859885017) : COMPLETED / SUCCESS, job verify vert et toutes les étapes réussies : Bun install, PostgreSQL 16/migrations, typecheck, tests, tests d'intégration PostgreSQL des commandes durables, build, serveur Node/Nitro compilé et smoke test local.
- Le dernier changement de code identifié dans la séquence des commits récents est `768947c493022a0e6486a4329bc7010d9bc02a80`; `e494457` et les commits documentaires qui le précèdent sont des révisions de suivi, pas des déploiements.
- L'unique workflow est `.github/workflows/verify-branch.yml`; il vérifie la branche et ne déploie pas. Aucun `Dockerfile` à la racine.

### Catalogue, actif et provenance

Le fichier maître data/menu.json contient 198 IDs uniques. Vérification exacte des données de cette branche : 176 site mappings distincts dans cloverItemMap; les 176 IDs Clover correspondants existent dans le snapshot du 2026-10-29 et sont marqués available=true; 22 fiches master ne sont pas mappées. withClover rend les fiches non mappées indisponibles et menuRepository les filtre. Cette version statique ne peut donc servir au plus que 176 fiches disponibles. Or la racine publique annonce 193 articles : ce domaine ne sert pas le catalogue statique de cette branche telle quelle, ou s'appuie sur une autre source/build. Seul un SHA public et un relevé catalogue runtime peuvent identifier le build servi; ne pas corriger les fiches pour forcer une égalité. Le logo `public/brand/po-poulet-logo.png` est effectivement présent sur la branche (blob `8096917be387b4ef38f2c2c8ea1eb4f882cd6cc4`, 2 553 564 octets). L'ancien blocage « binaire non poussé » est fermé; présence du fichier n'égale pas vérification visuelle en production.

### Gate externe encore bloquant

Le WORKLOG fait allusion à une cible Coolify « localisée (DNS) », mais aucun nom/ID d'application, FQDN, valeur d'enregistrement DNS/IP, rattachement PostgreSQL, sauvegarde ou procédure de retour arrière n'est consigné dans les éléments GitHub disponibles. La connexion GitHub ne donne pas accès à Coolify. Drive n'est pas accessible : plugin Google Drive marqué DISABLED_BY_ADMIN / NOT_AVAILABLE. Aucune valeur de secret, configuration Clover LIVE ou `DATABASE_URL` ne doit être publiée dans le dépôt ou le chat. Le déploiement reste la responsabilité du développeur autorisé et n'est pas lancé par cette reprise.

**Après déploiement autorisé seulement :** vérifier en GET public `/healthz` (HTTP 200, JSON exact `status=ok`, `service=popoulet`, `commit=<SHA complet attendu>`), puis `/menu` et `/api/mobile/v1/catalog`; contrôler le nombre d'articles par lieu et quelques identifiants sans placer de commande. Les essais de paiement, webhooks, remboursements ou impression ne sont pas inclus.

Aucun merge, déploiement, compte, secret, commande, achat, transaction, reset, déconnexion ou courriel n'a été touché. Note attribuée à ChatGPT @ ChatGPT — 2026-12-11 23:40 EST.

---

# Po Poulet — recette de mise en ligne

## Re-vérification publique — 2026-12-11 14:30 EST (ChatGPT)

**NON LIVE.** `https://popoulet.ca/` affiche encore « Notre nouveau site arrive bientôt » et renvoie le bouton de commande vers On2Go. Le nouveau site de la PR #2 n'est pas prouvé sur le domaine public; aucun SHA servi n'est connu.

Le contrôle web n'a pas pu obtenir de réponse exploitable sur `/healthz` ni `/menu`. Une note antérieure date un HTTP 404 sur `/healthz`; le résultat courant est donc consigné comme non vérifié, et non comme un code HTTP nouvellement observé.

### Candidat GitHub — ne pas confondre avec LIVE

- PR #2 : OPEN / DRAFT, branche `taktak/site-v1`, HEAD courant `7c7f4f47adf5b831963e7a42ffa74773f96cf331` (commit documentaire seulement), base `e28d883b7e9ee34da5e53a526a07e2fc0db1b134`. Le SHA du code applicatif examiné avant cette mise à jour est `359e34c4c92359fc024d0868222b4d002ec329d7`.
- Runs push `48801854563` et pull_request `48801857786` sur le SHA de code `359e34c` : SUCCESS. Les runs documentaires push `48859554848` et PR `48859564572` sur `7c7f4f4` étaient encore en cours au dernier relevé. Le job a validé PostgreSQL 16 éphémère, migrations, tests, typecheck, build Nitro Node et smoke test local compilé.
- Le seul workflow dans `.github/workflows/` est `verify-branch.yml`; aucun workflow GitHub de publication n'est versionné.
- L'arbre actuel ne contient pas de `Dockerfile` à la racine. Le README documente Bun/Nitro; la CI utilise `NITRO_PRESET=node_server`. Le mode de build/configuration Coolify reste à établir sur la ressource exacte.

### Piste DNS et limites

La ligne active de Taktak dans `WORKLOG.md` indique une cible Coolify « localisée (DNS) », mais les notes ne fournissent aucun nom d'application Coolify, FQDN de preview, record A/AAAA, IP serveur, TTL ou correspondance de ressource. Cette mention ne permet pas à elle seule de prouver que `popoulet.ca` pointe vers le bon serveur, ni que Coolify route le hostname vers l'application Po Poulet. Ne pas utiliser les configurations héritées PPP.

Aucune inspection authentifiée de Coolify ni de sa base n'est disponible via la connexion GitHub actuelle. Google Drive n'est pas connecté dans cette session; aucune lecture ni écriture Drive n'a été effectuée. Aucun secret, MFA, compte marchand, paiement, achat, test réel, fusion, déploiement ou envoi externe n'a été touché.

**Gate restant :** le développeur de Matt doit confirmer la ressource Coolify exacte, sa correspondance DNS et la cible PostgreSQL/sauvegarde/rollback; il doit piloter le déploiement. Après cette opération autorisée, exécuter le test en lecture seule déjà défini ci-dessus et consigner le SHA servi. La CI verte, l'existence d'une PR ou la mise à jour des notes ne sont pas des preuves LIVE.


## Vérification de production — 2026-12-10 17:36 EST

**Résultat : NON LIVE.** Une lecture publique de `https://popoulet.ca/` affiche encore « Notre nouveau site arrive bientôt » et renvoie le client vers On2Go. Aucun SHA de l'application Po Poulet servie n'est vérifié. Les routes `/healthz` et `/menu` n'ont pas renvoyé de preuve exploitable lors du contrôle de cette reprise; les notes précédentes consignent un HTTP 404 pour `/healthz`. Aucune preuve ne permet de déclarer l'application déployée.

La PR #2 sur `taktak/site-v1` est encore **OPEN / DRAFT**, tête observée avant l'actualisation documentaire : `dbf0ce09ae05e5db94a2a5a793762b8d5f5e5bf2`. Les runs pré-audit `48640383466` (pull request) et `48640369306` (push) sont SUCCESS; ils valident tests, typecheck, migrations éphémères, build et smoke test isolé. Un contrôle CI du nouvel état documentaire est nécessaire après ce commit.

**Gate bloquant :** pas d'identifiant d'application Coolify propre à Po Poulet dans les notes accessibles. Les notes confirment que le développeur de Matt est propriétaire du déploiement; ne pas employer les cibles PPP héritées. Aucun PostgreSQL de production ni marqueur de sauvegarde/restauration/rollback n'est établi. Les variables de production Clover et `DATABASE_URL` ne sont pas vérifiées et doivent être configurées par le propriétaire directement dans l'application sécurisée, sans les copier dans GitHub/chat. La connexion Clover a déjà buté sur un code MFA appartenant à Matt; aucune opération de marchand n'a eu lieu.

**Procédure autorisée à conserver :** identifier l'application et son domaine, la base et la sauvegarde de retour; faire approuver le SHA candidat et la méthode de rollback par le développeur responsable; après déploiement seulement, appliquer les contrôles en lecture seule définis ci-dessus (`/healthz` HTTP 200 sans redirection, `status=ok`, `service=popoulet`, SHA complet exact, puis `/menu` et `/api/mobile/v1/catalog`). Les paiements, webhooks et impressions exigent des recettes distinctes et une autorisation explicite; aucun achat, paiement ni vraie commande n'est permis dans cette reprise.

La PR ne doit pas être fusionnée ou publiée simplement parce que la CI candidate est verte.


## État de production

La PR [nº 2](https://github.com/takatakca/POPOULET.CA/pull/2) porte la branche `taktak/site-v1` du dépôt `takatakca/POPOULET.CA`. Au 10 décembre 2026, `popoulet.ca` affichait une page d’attente et aucun SHA du site public n’était vérifiable. Les notes du projet ne renseignent toujours aucun identifiant d’application Coolify Po Poulet. Le développeur de Matt prend en charge la cible et la mise en ligne.

La version précédente de cette page contenait la procédure d’un autre restaurant. Elle reste consultable dans l’[historique Git](https://github.com/takatakca/POPOULET.CA/blob/26ab221c5121ad7e87608071111cb283f5fdfc1b/docs/DEPLOYMENT.md).

## Construire et vérifier la révision candidate

La [CI du brouillon](../.github/workflows/verify-branch.yml) applique les quatre migrations versionnées dans une base PostgreSQL 16 éphémère et exécute les tests d’intégration des commandes durables. Elle démarre ensuite le serveur Nitro compilé sous Node.js 22. Son contrôle HTTP valide le SHA compilé, le menu Po Poulet, le catalogue mobile, l’absence de paiement par carte dans cette configuration et la livraison d’un WebP approuvé.

Sur la révision approuvée, les commandes de construction et de démarrage du serveur Node correspondent à celles de la CI.

```sh
bun install --frozen-lockfile
NITRO_PRESET=node_server bun run build
node .output/server/index.mjs
```

Comparer le SHA complet de la CI et la révision de l’image sur l’application Coolify Po Poulet confirmée. Conserver l’identifiant de l’application, le domaine, la révision de l’image précédente et le repère de sauvegarde PostgreSQL dans le journal de recette. Les paramètres d’exécution sont décrits dans [`.env.example`](../.env.example). Le domaine public Po Poulet attendu est `https://popoulet.ca`.

## Vérifier la révision servie en lecture seule

Exécuter le contrôle avec le SHA complet approuvé, depuis un réseau pouvant joindre le domaine public. Il exige une réponse HTTP 200 directe et le triplet exact service, statut et commit.

```sh
export EXPECTED_SHA='<SHA complet de la révision approuvée>'
node --input-type=module <<'JS'
import assert from "node:assert/strict";

assert.match(process.env.EXPECTED_SHA ?? "", /^[a-f0-9]{40}$/);
const response = await fetch("https://popoulet.ca/healthz", {
  redirect: "error",
  signal: AbortSignal.timeout(10000),
});
assert.equal(response.status, 200);
const health = await response.json();
assert.equal(health.status, "ok");
assert.equal(health.service, "popoulet");
assert.equal(health.commit, process.env.EXPECTED_SHA);
console.log(health);
JS
```

Sur la même cible, ouvrir `/menu` et `/api/mobile/v1/catalog` et confirmer l’identité Po Poulet, le rendu mobile et l’affichage d’un visuel approuvé. Consigner les URL, le SHA observé, l’heure et le résultat de chaque lecture. Le statut `ok` de `/healthz` couvre le processus HTTP. La recette PostgreSQL, Clover, webhooks et impression requiert ses propres preuves dans l’environnement cible. La certification des 19 fiches Clover attend le relevé marchand actuel. Les commandes et paiements réels sont hors périmètre de cette recette en lecture seule.

## Clarification de cible — 2026-12-13

`popoulet.ca` est actuellement servi par l'application partagée `takatakca/BMBD.CA`, identifiée dans les notes BMBD comme Coolify app `td7hwku7bjyfq5gb82fotapc`. La PR #2 de ce dépôt est un candidat autonome et n'est pas la révision actuellement servie; ne pas basculer le domaine vers elle sans décision explicite du propriétaire.

La correction de marque la plus récente est BMBD PR #55, HEAD `069c9c5af2e190d3f5720f72ee66a04c4bf26cf6`, CI `49179571918` SUCCESS 2/2, encore OPEN/DRAFT. Aucun déploiement n'a été fait. La cible Coolify n'est pas une application Po Poulet distincte.

Le dernier credential gate actif connu a échoué avant l'appel Coolify : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Les contrôles ultérieurs ont été skipped; la présence actuelle du secret est inconnue. Ne jamais lire ni demander sa valeur dans le chat. Après review/autorisation et configuration administrative, exécuter un CD contrôlé puis prouver `status=ok`, `service=bmbd` et le SHA complet approuvé sur chaque domaine Po Poulet. Le dernier SHA santé historiquement observé est `2d547be0f50e200a4da926d0d208ee5696ef772a` le 12 décembre, non une preuve actuelle.

Les contrôles post-déploiement sont GET-only : `/healthz`, `/`, `/menu`, `/order`, `/api/mobile/v1/catalog`, `/api/public/clover-menu`, `/terms`. Aucun paiement, commande, remboursement ou impression réelle dans cette recette.

## Addendum — code de marque et alerte fraude (2026-12-13)

BMBD PR #55 HEAD `50eb7f87c496da6c118fdb54c71c85e14e103910` inclut maintenant les assets Po Poulet approuvés (WebP/PNG 256, Open Graph 1200×630) et le snippet antifraude officiel du paquet Drive sur les routes sensibles `/account`, `/checkout`, `/orders/:id`. Les commits sont `990974b5d92e4384d705809b967dbe5d959d98d4` (logo) et `50eb7f87c496da6c118fdb54c71c85e14e103910` (alerte).

Ce HEAD n'a pas de run CI ni de statut combiné disponible à la vérification; les 2/2 verts du HEAD précédent `069c9c5` ne le certifient pas. Rester OPEN/DRAFT. Aucun déploiement.
