# État du projet — 2026-12-06

| Élément | Existe | Confirmé fonctionnel |
|---|---|---|
| Code cloné de pppmtl, rebrandé | oui | tests 286/14 ignorés, tsc propre, build Nitro OK |
| Pages (/, /menu, /offers, /rewards, /order, /contact, /about, /locations, /franchise, /careers) | oui | SSR local : 200, téléphone présent, aucune fuite PPP dans le texte visible |
| Catalogue v3 (198 fiches, 19 catégories) | oui | généré par script, testé |
| Paiement Clover LIVE | code hérité | NON vérifié (clés absentes) |
| Base PostgreSQL | code hérité | NON vérifié (aucun déploiement) |
| Déploiement Coolify/Contabo | non | NON (délégué au développeur de Matt) |
| Logo et photos réels | logo candidat dans Drive, marqué « suggestion » ; photos web approuvées non confirmées | logo non intégré ; photos non publiées, approbation Matt requise |

Le projet n'est pas « complété à 100 % » : voir docs/BLOCAGES.md.

## État vérifié — 2026-12-08 (continuation ChatGPT)

| Élément | Existe | Confirmé fonctionnel |
|---|---|---|
| Auth TAKATAK OIDC côté serveur | oui | vérification OIDC/PKCE/JWKS présente ; compte persistant Po Poulet désactivé |
| Commandes PostgreSQL durables | oui | CI PostgreSQL 16 temporaire : migrations 0001–0004 ; 14 tests PG réels réussis sur HEAD a2279cd4 |
| CI du HEAD a2279cd4 | oui | run 47994693148 SUCCESS ; 301 tests et build réussis |
| Bulle d'aide flottante | oui | composant monté dans le shell Po Poulet ; CI du HEAD a2279cd4 réussie ; recette visuelle mobile encore requise |
| Politique de confidentialité | oui | réécrite FR/EN/ES pour refléter les fonctionnalités réellement activées |
| Demandes d'accès/rectification/suppression | instructions publiques | PAS de portail ou de workflow automatisé ; contact support@takatak.ca et vérification d'identité manuelle requise |
| GA4 / pixels / analytics tiers | non connectés | aucun suivi facultatif chargé ; consentement non demandé pour une fonction inactive |
| Inscription aux courriels d'offres | désactivée | formulaire inerte retiré ; consentement marketing persistant non implémenté |
| Descriptions des succursales | oui | heures 11:00–23:00 conformément à la décision Matt du 2026-12-06 ; ramassage seulement annoncé |
| Analyse concurrentielle | oui | Jack Le Coq documenté dans docs/CONCURRENT_JACK-LE-COQ-2026-12-08.md |

Le nouveau code après le HEAD a2279cd4 (privacy disclosures, footer, SEO pickup-only et tests) attend la CI exacte du HEAD courant. Le dernier HEAD connu doit être relu dans PR #2 et le run GitHub Actions correspondant avant toute certification.

## Non certifié / dépendances restantes

- Clover LIVE : secrets absents/non vérifiés, aucune transaction réelle.
- PostgreSQL LIVE : seules les bases éphémères CI sont certifiées ; aucun test de restauration réelle.
- Déploiement Po Poulet : aucun environnement Coolify/Contabo certifié ; DEPLOYMENT.md interdit d'utiliser les cibles héritées PPP.
- Logo et photos officielles : toujours provisoires/manquants ; seuls les exports officiels fournis par Matt peuvent être publiés.
- DoorDash/Uber Eats : liens publics vérifiés non fournis ; 22 articles du catalogue toujours absents de Clover.
- Livraison directe : désactivée jusqu'à confirmation des zones et frais par Matt.
- Snippet anti-fraude : paquet/snippet Po Poulet officiel non accessible ; aucune substitution générique.
- Droits Loi 25 : traitement automatisé avec identité vérifiée et autorité TAKATAK non implémenté ; la page explique maintenant la demande manuelle sans fausse promesse.
- Consentement GA4 : activation dépend du oui de Matt ; aucun tracker facultatif n'est actuellement chargé.
- Vérification visuelle mobile, test des parcours navigateur FR/EN/ES, recette serveur et restauration réelle à faire.
- PR #2 reste brouillon ; aucune fusion, aucun déploiement, aucun courriel TERMINÉ.

- 2026-12-08 : le fichier Drive « Logo Po-Poulet suggestion.png » a été ouvert et inspecté visuellement ; il reste candidat et n'a pas été publié sans approbation explicite.
