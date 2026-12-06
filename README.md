# Po Poulet

**Po Poulet** — une des 18 franchises de restaurants du groupe. Voir [COMPANY-INFORMATION.md](COMPANY-INFORMATION.md) pour l'information complète de la compagnie et la liste des 18 franchises.

| Élément | Information |
|---|---|
| Marque | Po Poulet |
| Domaine | popoulet.ca |
| Courriel de marque | popoulet.ca@gmail.com |
| Téléphone | +1 450-999-4999 |
| Heures | 11:00 – 23:00, tous les jours (Saint-Léonard) ; NDG en attente de décision (docs/BLOCAGES.md, PP-01) |
| NDG | 6280 av. Somerled, Montréal QC H3X 2B6 |
| Saint-Léonard | 5839 rue Jean-Talon E, Montréal QC H1S 1M4 |
| Hochelaga | 3583 rue Sainte-Catherine E, Montréal — statut et code postal en attente de décision (docs/BLOCAGES.md, PP-02) |
| Nom public | Groupe TAKATAK |

> Information légale : Quadro Holdings Ltée, NEQ 1176760537.

## Développement

Site statique, sans base de données, sans WordPress. Node 20 ou plus, aucune dépendance.

```
npm run build    # génère dist/ depuis data/company.json et data/menu.json
npm run verify   # vérifie prix, données canoniques, interdits, alerte fraude
npm run check    # les deux
```

- Menu : catalogue maître v3 seulement (`data/menu.json`, produit par `scripts/parse-catalogue.py`).
- Blocages et décisions en attente : `docs/BLOCAGES.md`. Notes de travail : `docs/NOTES-TAKTAK.md`.
- Déploiement : non fait, délégué par Matt (Coolify).
