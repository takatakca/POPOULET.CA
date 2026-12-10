# Po Poulet — recette de mise en ligne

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
