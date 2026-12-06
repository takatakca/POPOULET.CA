// Taktak — génère dist/ (site statique) à partir de data/company.json + data/menu.json.
// Aucune dépendance, aucune base de données. Les prix viennent UNIQUEMENT de data/menu.json (catalogue maître v3).
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const company = JSON.parse(readFileSync(join(root, 'data/company.json'), 'utf8'));
const menu = JSON.parse(readFileSync(join(root, 'data/menu.json'), 'utf8'));
const fraud = readFileSync(join(root, 'src/fraud-alert.html'), 'utf8');
const SITE = `https://${company.domain}`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const money = (n) => n.toFixed(2).replace('.', ',') + ' $';
const locs = company.locations.filter((l) => l.published);

const pages = [
  { file: 'index.html', path: '/', nav: 'Accueil', title: 'Po Poulet — Poulet frit, ailes et plus à Montréal', desc: company.description },
  { file: 'menu.html', path: '/menu', nav: 'Menu', title: 'Menu — Po Poulet', desc: 'Le menu complet de Po Poulet : poulet frit, ailes, pizza, poutines, pita et desserts. Prix en succursale.' },
  { file: 'emplacements.html', path: '/emplacements', nav: 'Emplacements', title: 'Emplacements — Po Poulet', desc: 'Les restaurants Po Poulet à Montréal : adresses et téléphone.' },
  { file: 'commander.html', path: '/commander', nav: 'Commander', title: 'Commander — Po Poulet', desc: 'Commander chez Po Poulet : appelez le 450-999-4999.', sensitive: true },
  { file: 'mentions-legales.html', path: '/mentions-legales', nav: null, title: 'Mentions légales — Po Poulet', desc: 'Mentions légales de Po Poulet, Groupe TAKATAK.' },
];

const addr = (l) => `${l.street}, ${l.city} ${l.region} ${l.postalCode}`;
const layout = (p, body, extra = '') => `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${SITE}${p.path === '/' ? '/' : p.path}"><link rel="stylesheet" href="/styles.css">
<meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${SITE}${p.path}">
<meta name="theme-color" content="#ffc72c">${extra}</head><body>
<a class="skip" href="#main">Aller au contenu</a>
<header class="site"><div class="wrap"><a class="logo" href="/">Po Poulet</a>
<nav class="main" aria-label="Navigation principale">${pages.filter((x) => x.nav).map((x) => `<a href="${x.path}"${x.path === p.path ? ' aria-current="page"' : ''}>${x.nav}</a>`).join('')}</nav></div></header>
<main id="main"><div class="wrap">${body}</div></main>
<footer class="site"><div class="wrap">
<p><strong>${esc(company.brand)}</strong> — ${esc(company.publicName)}</p>
<p>Téléphone : <a href="tel:${company.phone.replace(/[^+\d]/g, '')}">${company.phoneDisplay}</a> · <a href="mailto:${company.email}">${company.email}</a></p>
${locs.map((l) => `<p>${esc(l.name)} : ${esc(addr(l))}</p>`).join('\n')}
<p><a href="/mentions-legales">Mentions légales</a></p></div></footer></body></html>`;

const locCard = (l) => `<article class="card"><h3>${esc(l.name)}</h3>
<p>${esc(l.street)}<br>${esc(l.city)} (${esc(l.region)}) ${esc(l.postalCode)}</p>
<p>${l.hours ? 'Heures : ' + esc(l.hours.label) : `Heures : appelez-nous au ${company.phoneDisplay}`}</p>
<p>Téléphone : <a href="tel:${company.phone.replace(/[^+\d]/g, '')}">${company.phoneDisplay}</a></p></article>`;

const jsonld = {
  '@context': 'https://schema.org', '@type': 'Restaurant', name: company.brand, url: SITE + '/', telephone: company.phone,
  email: company.email, servesCuisine: ['Poulet frit', 'Ailes de poulet'], priceRange: '$', parentOrganization: { '@type': 'Organization', name: company.publicName },
  department: locs.map((l) => ({
    '@type': 'Restaurant', name: l.name, telephone: company.phone,
    address: { '@type': 'PostalAddress', streetAddress: l.street, addressLocality: l.city, addressRegion: l.region, postalCode: l.postalCode, addressCountry: 'CA' },
    ...(l.hours ? { openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: l.hours.open, closes: l.hours.close }] } : {}),
  })),
};

const cats = [...new Set(menu.items.map((i) => i.category))];
const itemCard = (i) => {
  const hasFmt = i.formats.length > 0;
  return `<article class="card item item-card"><div class="top"><span class="name">${esc(i.name)}</span><span class="price" data-price="${i.price.toFixed(2)}" data-id="${esc(i.id)}">${hasFmt ? 'dès ' : ''}${money(i.price)}</span></div>
<p>${esc(i.description)}</p>${hasFmt ? `<ul class="fmts">${i.formats.map((f) => `<li><span>${esc(f.label)}</span><span${f.price != null ? ` data-fmt-price="${f.price.toFixed(2)}"` : ''}>${f.price != null ? money(f.price) : ''}</span></li>`).join('')}</ul>` : ''}</article>`;
};

const body = {
  '/': `<section class="hero"><h1>Le poulet frit qui fait du bruit.</h1><p>Poulet frit croustillant, ailes, croquettes, pizza, poutines et plus. À emporter ou en livraison à Montréal.</p>
<a class="btn" href="/menu">Voir le menu</a><a class="btn alt" href="/commander">Commander</a></section>
<h2>Nos restaurants</h2><div class="cards">${locs.map(locCard).join('')}</div>
<p class="note">Les prix du menu sont ceux affichés en succursale (ramassage). Les prix en livraison peuvent différer selon la plateforme.</p>`,
  '/menu': `<h1>Menu</h1><p>${menu.items.length} produits. Prix en succursale, en dollars canadiens.</p>
<div class="tools"><input id="q" type="search" placeholder="Chercher un produit" aria-label="Chercher un produit"><span id="count" role="status" aria-live="polite"></span></div>
<div class="chips" role="group" aria-label="Catégories">${cats.map((c) => `<button class="chip" type="button" aria-pressed="false" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div>
${cats.map((c) => `<section data-cat="${esc(c)}"><h2>${esc(c)}</h2><div class="cards">${menu.items.filter((i) => i.category === c).map(itemCard).join('')}</div></section>`).join('\n')}
<p class="note">Prix en succursale (ramassage). Les prix en livraison sur les plateformes sont différents. Les formats sont indiqués sous chaque produit.</p><script src="/menu.js" defer></script>`,
  '/emplacements': `<h1>Emplacements</h1><div class="cards">${locs.map(locCard).join('')}</div>`,
  '/commander': `<h1>Commander</h1><p>Appelez le restaurant de votre choix au <a href="tel:${company.phone.replace(/[^+\d]/g, '')}"><strong>${company.phoneDisplay}</strong></a>.</p>
<div class="cards">${Object.entries({ doordash: 'DoorDash', ubereats: 'Uber Eats' }).filter(([k]) => company.orderLinks[k]).map(([k, n]) => `<a class="btn alt" href="${esc(company.orderLinks[k])}" rel="noopener">Commander sur ${n}</a>`).join('') || ''}</div>
<p class="note"><strong>Alerte fraude :</strong> ${esc(company.brand)} ne vous demande jamais de mot de passe, de NIP ni de code de sécurité au téléphone. Si on vous le demande, raccrochez.</p>${fraud}`,
  '/mentions-legales': `<h1>Mentions légales</h1><p>${esc(company.brand)} est une marque de ${esc(company.publicName)}. Entité légale : ${esc(company.legal.entity)}, NEQ ${company.legal.neq}.</p>
<p>Contact : <a href="mailto:${company.email}">${company.email}</a> · ${company.phoneDisplay}</p>`,
};

rmSync(dist, { recursive: true, force: true }); mkdirSync(dist, { recursive: true });
for (const p of pages) writeFileSync(join(dist, p.file), layout(p, body[p.path], p.path === '/' ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''));
writeFileSync(join(dist, '404.html'), layout({ path: '/404', nav: null, title: 'Page introuvable — Po Poulet', desc: 'Page introuvable.' }, '<h1>Page introuvable</h1><p><a href="/">Retour à l\'accueil</a></p>'));
copyFileSync(join(root, 'src/styles.css'), join(dist, 'styles.css'));
copyFileSync(join(root, 'src/menu.js'), join(dist, 'menu.js'));
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${SITE}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`dist/ : ${pages.length + 1} pages, ${menu.items.length} produits, ${cats.length} catégories, ${locs.length} emplacements publiés`);
