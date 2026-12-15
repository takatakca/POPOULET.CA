#!/usr/bin/env python3
"""Taktak — convertit « Catalogue produits maître v3 » (Drive 1ge1qSMsteDoOkhwZL5BKeH34U7-dCFww,
v3 du 2026-10-23) en data/menu.json. Prix = prix d'affiche (succursale). Aucun prix inventé.
Usage: python3 -I scripts/parse-catalogue.py <catalogue.md|.json export> data/menu.json"""
import json, re, sys, unicodedata

def clean(s):
    return re.sub(r'\\([\\`*_{}\[\]()#+\-.!$<>|~"\'])', r'\1', s)

def money(s):
    m = re.search(r'(\d+(?:[.,]\d{1,2})?)\s*\$', s)
    return float(m.group(1).replace(',', '.')) if m else None

def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

raw = open(sys.argv[1], encoding='utf-8').read()
try:
    raw = json.loads(raw)['fileContent']
except Exception:
    pass
text = clean(raw.replace('\r', ''))
cats, cur, item = [], None, None
seen = set()
for line in text.split('\n'):
    line = line.rstrip()
    m = re.match(r'^## (.+?)(?:\s*\((\d+)\))?\s*$', line)
    if m and not line.startswith('###'):
        cur = {'name': m.group(1).strip(), 'declared': int(m.group(2)) if m.group(2) else None, 'items': []}
        if cur['declared'] is not None:
            cats.append(cur)
        else:
            cur = None
        item = None
        continue
    m = re.match(r'^### (.+)$', line)
    if m and cur is not None:
        base = slug(m.group(1)); sid = base; n = 2
        while sid in seen:
            sid = f'{base}-{n}'; n += 1
        seen.add(sid)
        item = {'id': sid, 'name': m.group(1).strip(), 'category': cur['name'], 'price': None,
                'formats': [], 'description': '', 'image': None}
        cur['items'].append(item)
        continue
    if item is None:
        continue
    m = re.match(r'^- \*\*(.+?) :\*\*\s*(.*)$', line)
    if not m:
        continue
    k, v = m.group(1), m.group(2).strip()
    if k.startswith('Prix en succursale'):
        item['price'] = money(v)
    elif k.startswith('Formats'):
        for part in v.split(' · '):
            fm = re.match(r'^(.+?) : (.+?) → (.+)$', part.strip())
            if fm:
                item['formats'].append({'label': fm.group(1).strip(), 'price': money(fm.group(2))})
            elif part.strip():
                item['formats'].append({'label': part.strip(), 'price': None, 'raw': True})
    elif k == 'Description':
        item['description'] = v
    elif k.startswith('Visuel'):
        item['visual_ref'] = v

out = {'source': 'Catalogue produits maître v3 (2026-10-23), Drive 1ge1qSMsteDoOkhwZL5BKeH34U7-dCFww',
       'price_rule': "price = prix d'affiche en succursale (CAD). Livraison/plateforme = affiche x 1,20 (non affiché sur le site).",
       'categories': [{'name': c['name'], 'declared': c['declared'], 'count': len(c['items'])} for c in cats],
       'items': [i for c in cats for i in c['items']]}
json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
tot = len(out['items'])
print('categories', len(cats), 'items', tot)
for c in cats:
    flag = '' if c['declared'] == len(c['items']) else '  <-- MISMATCH'
    print(f"{c['name']}: declared {c['declared']} parsed {len(c['items'])}{flag}")
print('no price:', [i['name'] for i in out['items'] if i['price'] is None and not any(f.get('price') for f in i['formats'])])
print('no desc:', [i['name'] for i in out['items'] if not i['description']])
