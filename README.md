# Po Poulet — popoulet.ca

Site de **Po Poulet** (poulet frit, ailes, croquettes, burgers + menu complet), à NDG et à Saint-Léonard. C'est le code de pppmtl.com copié tel quel, puis rebrandé (logo, nom, textes, menu, données). Même structure, mêmes pages : accueil, menu, `/offers`, `/rewards`, commande, paiement, contact, emplacements.

| Élément | Donnée |
|---|---|
| Téléphone | (450) 999-4999 |
| Courriel | popoulet.ca@gmail.com |
| NDG | 6280 av. Somerled, Montréal QC H3X 2B6 |
| Saint-Léonard | 5839 rue Jean-Talon E, Montréal QC H1S 1M4 |
| Heures | 11 h – 23 h, tous les jours (les deux cuisines) |
| Menu | menu maître v3 (`scripts/build-catalog.py` → `src/data/catalog.generated.ts`, 198 fiches) ; mot « breuvage » |

Information de la compagnie : [COMPANY-INFORMATION.md](COMPANY-INFORMATION.md). Blocages et décisions : [docs/BLOCAGES.md](docs/BLOCAGES.md), [docs/DECISIONS.md](docs/DECISIONS.md). État : [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md).

## Développement

```bash
bun install --frozen-lockfile   # jamais npm : la dérive de version casse les fonctions serveur
npx vitest run && npx tsc --noEmit
NITRO_PRESET=node-server npx vite build && node .output/server/index.mjs
```

Clover est l'autorité des prix (jamais le mode test). Base de données : PostgreSQL (Coolify) uniquement. Variables d'environnement : `.env.example` (aucun secret dans le dépôt).
