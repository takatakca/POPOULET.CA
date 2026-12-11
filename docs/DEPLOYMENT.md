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
