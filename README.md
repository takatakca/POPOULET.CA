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

- [État LIVE du 16 décembre 2026](LIVE-STATUS-2026-12-16.md)
- [État LIVE du 14 décembre 2026](LIVE-STATUS-2026-12-14.md)
- Correctif source intégré : [PR #55](https://github.com/takatakca/BMBD.CA/pull/55)
- Commit de fusion : beb82694f5e6848d0394cd25641eba28e87f2320
- Follow-up source/release-proof commits on shared main: `52e9f4291d7209abf4e059a1712e9a63d6741cb4`, `078bed7fe86898a259e8f88eebf4d9f104251b7f`, `c79be63e153b4a35eba2a2442f053993853388f1`, `ea0730f84643012bea1a12ac115064512f0cf053`, `ef11d255647052bc3abcb5b9a2d224e5212a0e70`, `7502ef606dae11828e0bda13094444d66d0a1bc3`, `4f41b301fba4bfd8f45cd5dae2527bab2e55dcda`, `187046c6c61ef1856f1e21f04b423d5f8f4ef0e0` (dernier commit applicatif, 13:27Z; les commits suivants de `main` sont documentaires).
- Production (16 déc., 13:05Z et 13:11Z) : `/healthz` = `fea42c0d65ad962fe8734bd994b183201f8bbcb3` sur popoulet.ca, www.popoulet.ca et popoulet.on2go.ca; résidus NDG/BMBD partis, `/locations/ndg` 404. Publication suivante bloquée : secret Coolify absent (audit booléen 11:55Z `PRESENT=false`; Deploy #598 FAILURE sur `2ffb36db`).
- Correctif sitemap Po Poulet (retire `/locations/ndg`, encore annoncé en ligne alors qu'il répond 404) : [BMBD PR #76](https://github.com/takatakca/BMBD.CA/pull/76) — brouillon, à jour avec `main` (`cf7459b`), CI #680 SUCCESS, `clean`; fusion sur autorisation de Matt seulement.
- Statut : **NON FINALISÉ — production sur `fea42c0d`; restent le secret Coolify, la fusion de #76, le TXT Merchant Center et des décisions de contenu (voir LIVE-STATUS-2026-12-16)**.

> L'ancien tableau des emplacements ne doit pas servir à produire des liens ou des fiches Po Poulet. Utiliser uniquement la configuration de marque et les preuves de production récentes.
