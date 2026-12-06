// Taktak — vérifie dist/ contre les règles du groupe. Échec = code de sortie 1.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const menu = JSON.parse(readFileSync(join(root, 'data/menu.json'), 'utf8'));
const company = JSON.parse(readFileSync(join(root, 'data/company.json'), 'utf8'));
const files = readdirSync(dist).filter((f) => /\.(html|js|css|xml|txt)$/.test(f));
const all = Object.fromEntries(files.map((f) => [f, readFileSync(join(dist, f), 'utf8')]));
const errs = [];
const check = (ok, msg) => { if (!ok) errs.push(msg); };

// 1. Catalogue: 198 produits, chaque prix du site = prix du catalogue, aucun prix hors catalogue
check(menu.items.length === 198, `catalogue: ${menu.items.length} items (attendu 198)`);
const page = all['menu.html'];
const shown = [...page.matchAll(/data-price="([\d.]+)" data-id="([^"]+)"/g)];
check(shown.length === menu.items.length, `menu.html: ${shown.length} produits affichés`);
for (const [, price, id] of shown) {
  const it = menu.items.find((i) => i.id === id);
  check(it && it.price.toFixed(2) === price, `prix différent du catalogue: ${id}`);
}
const fmtShown = [...page.matchAll(/data-fmt-price="([\d.]+)"/g)].length;
check(fmtShown === menu.items.reduce((n, i) => n + i.formats.filter((f) => f.price != null).length, 0), 'formats affichés ≠ catalogue');
const knownPrices = new Set(menu.items.flatMap((i) => [i.price, ...i.formats.map((f) => f.price)]).filter((p) => p != null).map((p) => p.toFixed(2).replace('.', ',') + ' $'));
const strip = page.replace(/<script[\s\S]*?<\/script>/g, '');
for (const m of strip.matchAll(/(\d+,\d{2}) \$/g)) check(knownPrices.has(m[0]), `prix absent du catalogue: ${m[0]}`);

// 2. Données canoniques
for (const f of ['index.html', 'emplacements.html', 'commander.html']) check(all[f].includes('450-999-4999'), `${f}: téléphone canonique manquant`);
check(all['emplacements.html'].includes('5839 rue Jean-Talon E') && all['emplacements.html'].includes('H1S 1M4'), 'Saint-Léonard incomplet');
check(all['emplacements.html'].includes('6280 av. Somerled') && all['emplacements.html'].includes('H3X 2B6'), 'NDG incomplet');
check(all['emplacements.html'].includes('11:00–23:00'), 'heures Saint-Léonard manquantes');
check(!all['emplacements.html'].includes('3583'), 'Hochelaga publié alors que non tranché');
check(all['mentions-legales.html'].includes('1176760537'), 'NEQ manquant');
check(company.email === 'popoulet.ca@gmail.com', 'courriel de marque');

// 3. Interdits
const banned = [/24\s*\/\s*7/i, /wordpress/i, /wp-(login|admin|content|includes)/i, /mongo/i, /sandbox/i, /test[ _-]?mode/i, /mode test/i, /lorem ipsum/i, /\{\{/];
for (const [f, t] of Object.entries(all)) for (const b of banned) check(!b.test(t), `${f}: motif interdit ${b}`);

// 4. Alerte fraude sur la page sensible
check(all['commander.html'].includes('id="tk-scam-call"') && all['commander.html'].includes('TakatakScamWarning'), 'alerte fraude absente de commander.html');
check(!/Groupe TAKATAK ne te demandera/.test(all['commander.html']), 'texte fraude non personnalisé');

// 5. SEO de base
for (const f of ['index.html', 'menu.html', 'emplacements.html', 'commander.html']) check(/<title>.+<\/title>/.test(all[f]) && /rel="canonical"/.test(all[f]), `${f}: title/canonical`);
check(all['index.html'].includes('application/ld+json'), 'JSON-LD manquant');

if (errs.length) { console.error('ÉCHEC verify:\n- ' + errs.join('\n- ')); process.exit(1); }
console.log(`verify OK — ${menu.items.length} produits, prix = catalogue, données canoniques, interdits absents, alerte fraude présente`);
