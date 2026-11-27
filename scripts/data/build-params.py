#!/usr/bin/env python3
"""Rebuild src/data/params-2026.json from the raw price readings in data/releves/prix-<CC>.json (RECETTE §4).
Replayable: one reading = one line {act, country, type, provider, place, what, weight_band, min, max, url, published,
retrieved, quote}. This script only normalises (weight band -> kg, species, source keys); it never changes a price.
Usage: python3 scripts/data/build-params.py [--check]"""
import json, re, sys, os, hashlib, glob
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
REL = os.path.join(ROOT, 'data', 'releves')
OUT = os.path.join(ROOT, 'src', 'data', 'params-2026.json')
EXCLUS = json.load(open(os.path.join(REL, 'exclus.json'))) if os.path.exists(os.path.join(REL, 'exclus.json')) else {}

PAYS = {
 'US': {'nom': 'United States', 'dans': 'the United States', 'devise': 'USD'}, 'UK': {'nom': 'United Kingdom', 'dans': 'the United Kingdom', 'devise': 'GBP'},
 'IE': {'nom': 'Ireland', 'dans': 'Ireland', 'devise': 'EUR'}, 'CA': {'nom': 'Canada', 'dans': 'Canada', 'devise': 'CAD'},
 'AU': {'nom': 'Australia', 'dans': 'Australia', 'devise': 'AUD'}, 'NZ': {'nom': 'New Zealand', 'dans': 'New Zealand', 'devise': 'NZD'},
}
TYPES = {
 'charity': {'label': 'Charity, shelter or city clinic (low-cost)', 'court': 'charity or shelter'},
 'private': {'label': 'Private vet practice', 'court': 'private practice'},
 'specialist': {'label': 'Specialist, emergency or university hospital', 'court': 'specialist or university hospital'},
 'crematorium': {'label': 'Pet crematorium', 'court': 'crematorium'},
 'home': {'label': 'The vet comes to your home', 'court': 'home visit'},
 'survey': {'label': 'Average from a regulator or vet survey', 'court': 'survey of vets (not a price list)'},
}
A = lambda label, court, espece=None, poids=False: {'label': label, 'court': court, 'espece': espece, 'poids': poids}
ACTES = {
 'spay_dog': A('Spay a female dog', 'dog spay', 'dog', True),
 'neuter_dog': A('Neuter (castrate) a male dog', 'dog neuter', 'dog', True),
 'spay_cat': A('Spay a female cat', 'cat spay', 'cat'),
 'neuter_cat': A('Neuter (castrate) a male cat', 'cat neuter', 'cat'),
 'dental_cleaning_dog': A('Dental cleaning under anaesthesia, dog', 'dog dental cleaning', 'dog', True),
 'dental_cleaning_cat': A('Dental cleaning under anaesthesia, cat', 'cat dental cleaning', 'cat'),
 'tooth_extraction_dog': A('Tooth extraction, dog', 'dog tooth extraction', 'dog', True),
 'puppy_vaccine_course': A('Puppy vaccination course', 'puppy vaccine course', 'dog'),
 'vaccine_booster_dog': A('One vaccine visit or annual booster, dog', 'dog vaccine visit', 'dog'),
 'kitten_or_cat_vaccine': A('Kitten or cat vaccination', 'cat vaccination', 'cat'),
 'consult': A('Routine consultation or check-up', 'consultation'),
 'emergency_exam': A('Emergency or out-of-hours exam fee', 'emergency exam'),
 'acl_surgery_dog': A('Cruciate ligament (ACL/CCL) surgery, dog', 'ACL surgery', 'dog', True),
 'cherry_eye_surgery': A('Cherry eye surgery', 'cherry eye surgery', 'dog'),
 'pyometra_surgery': A('Pyometra surgery (infected womb)', 'pyometra surgery', None, True),
 'mri_dog': A('MRI scan, dog', 'MRI', 'dog', True),
 'ultrasound_dog': A('Abdominal ultrasound, dog', 'ultrasound', 'dog'),
 'bloodwork_dog': A('Blood tests (bloodwork), dog', 'dog bloodwork', 'dog'),
 'blood_test_cat': A('Blood tests, cat', 'cat blood test', 'cat'),
 'euthanasia_dog': A('Euthanasia, dog', 'dog euthanasia', 'dog', True),
 'euthanasia_cat': A('Euthanasia, cat', 'cat euthanasia', 'cat'),
 'cremation_communal': A('Communal cremation (no ashes back)', 'communal cremation', None, True),
 'cremation_individual': A('Individual cremation (ashes returned)', 'individual cremation', None, True),
}
TAILLES = [
 {'id': 'toy', 'label': 'Toy, under 5 kg (11 lb)', 'kg': 4},
 {'id': 'small', 'label': 'Small, 5 to 10 kg (11 to 22 lb)', 'kg': 8},
 {'id': 'medium', 'label': 'Medium, 10 to 25 kg (22 to 55 lb)', 'kg': 18},
 {'id': 'large', 'label': 'Large, 25 to 45 kg (55 to 100 lb)', 'kg': 33},
 {'id': 'giant', 'label': 'Giant, over 45 kg (100 lb)', 'kg': 50},
]
NUM = r'(\d+(?:\.\d+)?)'
def kg(band):
    """Weight band in words -> [kg_min, kg_max], or None when the line applies to any weight."""
    if not band: return None
    b = band.lower().replace('–', '-').replace('—', '-')
    if re.search(r'giant', b) and not re.search(r'\d', b): return [45, 200]
    # « <25 kg to 60+ kg », « 1-10kg to 30.1-40kg » span several bands: test it before « 25 kg to 60 » is read as one band.
    if re.search(r'\bto\b|/', b) and (re.search(r'[<>+]|under|over', b) or len(re.findall(NUM, b)) > 2): return None
    b = re.sub(r'(\d)\s*(?:kg|lbs?)?\s+to\s+(\d)', r'\1-\2', b)
    # Band spanning several weights (« <10kg to >65kg », « <40kg / >40kg », « by weight », « cat ») : the line's
    # min/max already spans the sizes, so it applies to any weight.
    if re.search(r'\bto\b|/|by weight|by species|all dogs|^cats?$|small pet|small dog|xl dog', b): return None
    lb = bool(re.search(r'\blbs?\b|pound', b))
    f = 0.4536 if lb else 1
    ns = [float(x) * f for x in re.findall(NUM, b)]
    if not ns: return 'INCONNU'
    if len(ns) >= 2 and re.search(NUM + r'\s*(?:kg|lbs?|pounds?)?\s*-\s*' + NUM, b): return [round(ns[0], 1), round(ns[1], 1)]
    n = ns[0]
    if re.search(r'under|up to|less|moins|below|<|≤|max|or less|and under', b): return [0, round(n, 1)]
    if re.search(r'over|above|more|plus de|>|≥|\+|plus|and up', b): return [round(n, 1), 200]
    return 'INCONNU'

def espece(r):
    a = ACTES[r['act']]['espece']
    if a: return a
    w = (r.get('what') or '').lower() + ' ' + (r.get('weight_band') or '').lower()
    cat, dog = re.search(r'\bcats?\b|kitten|feline', w), re.search(r'\bdogs?\b|pupp|canine|bitch', w)
    return 'cat' if cat and not dog else 'dog' if dog and not cat else None

def main():
    lignes, sources, pb = [], {}, []
    for cc in PAYS:
      for f in sorted(glob.glob(os.path.join(REL, f'prix-{cc}*.json'))):
        stem = os.path.basename(f)[5:-5]
        for i, r in enumerate(json.load(open(f))):
            rid = f"{stem}-{i}"
            if rid in EXCLUS: continue
            if rid in EXCLUS.get('_reclasse', {}): r = {**r, 'act': EXCLUS['_reclasse'][rid][0]}
            if r['act'] not in ACTES: pb.append(f'{rid}: unknown act {r["act"]}'); continue
            if r.get('type') not in TYPES: pb.append(f'{rid}: unknown type {r.get("type")}'); continue
            key = hashlib.sha1(r['url'].encode()).hexdigest()[:8]
            try: mn, mx = float(r['min']), float(r['max'])
            except (TypeError, ValueError): pb.append(f'{rid}: no number'); continue
            if not (0 < mn <= mx): pb.append(f'{rid}: min/max {mn} {mx}'); continue
            k = kg(r.get('weight_band'))
            if k == 'INCONNU': pb.append(f'{rid}: weight band not read « {r.get("weight_band")} » (line kept for any weight)'); k = None
            s = sources.setdefault('s' + key, {'url': r['url'], 'label': {'en': f"{r['provider']}, {r['place']}"}, 'published': r.get('published'), 'retrieved': r.get('retrieved') or '2026-11-25', 'pays': cc})
            if r.get('published') and (not s['published'] or r['published'] > s['published']): s['published'] = r['published']
            # A euthanasia done at the owner's home is its own kind of service (and price): the visitor asks for it by name.
            if r['act'].startswith('euthanasia') and re.search(r'home|house call|in-home|at-home|mobile', r['what'] + ' ' + r['provider'], re.I): r = {**r, 'type': 'home'}
            lignes.append({'acte': r['act'], 'pays': cc, 'type': r['type'], 'src': 's' + key, 'fournisseur': r['provider'], 'lieu': r['place'],
                           'quoi': r['what'], 'espece': espece(r), 'kg': k, 'min': mn if mn % 1 else int(mn), 'max': mx if mx % 1 else int(mx)})
    P = {
     '_lisezmoi': 'There is no official vet fee scale in the US, UK, Ireland, Canada, Australia or New Zealand: prices are free. Every line below is a price a provider PUBLISHED (practice price list, charity or city fee schedule, university hospital estimate, crematorium list, UK CMA document), read on the date given, with the exact quote kept in data/releves/. Rebuilt by scripts/data/build-params.py; never edit a price by hand here.',
     'year': 2026, 'retrieved_at': '2026-11-25', 'valid_from': '2026-11-25', 'valid_to': '2027-05-31',
     'pays': PAYS, 'types': TYPES, 'actes': ACTES, 'tailles': TAILLES, 'sources': sources, 'prix': lignes,
    }
    # The checker's example (factory 2026-11-26): kept across rebuilds, it is not a price.
    P['exemple'] = {'description': {'en': 'Example: the United States, any type of clinic, any size, no quote typed'}, 'valeurs': {'pays': 'US', 'type': 'all', 'taille': 'all', 'devis': 0}}
    if '--check' not in sys.argv: json.dump(P, open(OUT, 'w'), ensure_ascii=False, indent=1)
    print(f'{len(lignes)} lines, {len(sources)} sources')
    for p in pb: print('  !', p)
main()
