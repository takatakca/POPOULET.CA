# Po Poulet

**Po Poulet** — une des 18 franchises de restaurants du groupe. Voir [COMPANY-INFORMATION.md](COMPANY-INFORMATION.md) pour l'information maître de la compagnie et des franchises.

| Élément | Information |
|---|---|
| Marque | Po Poulet |
| Domaine | [popoulet.ca](https://popoulet.ca/) |
| Téléphone public du groupe | +1 450-999-4999 |
| Heures générales publiées dans le fichier maître | 11:00–23:00, tous les jours |
| Emplacement actuellement déclaré par la configuration de marque de production | Saint-Léonard — 5839 rue Jean-Talon E, Montréal QC H1S 1M4 |
| Source actuelle du code de production | [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA) (application partagée multi-marque) |

> **Important — source de production :** ce dépôt contient les renseignements de marque et les notes de suivi. Le domaine popoulet.ca est servi par l'application partagée du dépôt takatakca/BMBD.CA; ne pas déployer ce dépôt comme remplacement ni modifier le DNS pour contourner le chemin de publication.

> **Politique de marque à appliquer dans l'application de production :** Po Poulet ne doit présenter que Saint-Léonard tant que les autres emplacements ne sont pas explicitement approuvés et ajoutés à sa configuration propre. Les anciennes références NDG/Hochelaga dans des copies ou pages publiques ne constituent pas une autorisation de les afficher pour Po Poulet.

## Suivi de la publication

- [État LIVE du 14 décembre 2026](LIVE-STATUS-2026-12-14.md)
- Correctif source intégré : [PR #55](https://github.com/takatakca/BMBD.CA/pull/55)
- Commit de fusion : beb82694f5e6848d0394cd25641eba28e87f2320
- Follow-up source/release-proof commits on shared main: `52e9f4291d7209abf4e059a1712e9a63d6741cb4`, `078bed7fe86898a259e8f88eebf4d9f104251b7f`, `c79be63e153b4a35eba2a2442f053993853388f1`, `ea0730f84643012bea1a12ac115064512f0cf053`, `ef11d255647052bc3abcb5b9a2d224e5212a0e70`, `7502ef606dae11828e0bda13094444d66d0a1bc3`, current `4f41b301fba4bfd8f45cd5dae2527bab2e55dcda`.
- Latest exact-main CI: #611 / `49296814505` for `4f41b301…`, queued as of 08:25 EST; both jobs queued. Prior CI #610 failed one stale brand-route test after build/TypeScript/lint and PostgreSQL passed; the assertion is updated in the current commit. Coolify run #550 / `49296579518` skipped because #610 failed; no deployment or current credential result.
- Statut : **correctif source fusionné; production non certifiée et déploiement non prouvé**.

> L'ancien tableau des emplacements ne doit pas servir à produire des liens ou des fiches Po Poulet. Utiliser uniquement la configuration de marque et les preuves de production récentes.
