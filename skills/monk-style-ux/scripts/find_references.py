"""Search the bundled design index. Python 3.9+, no network or extra packages."""
import argparse, csv, json, re, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / 'references' / 'library' / 'data'

def terms(text):
    text = unicodedata.normalize('NFKD', text.casefold())
    return re.findall(r'\w+', text)

def entries():
    for file in sorted(ROOT.glob('*.csv')):
        with file.open(encoding='utf-8-sig', newline='') as src:
            for row in csv.DictReader(src):
                row['source'] = 'studio' if 'platform' in row else 'award'
                yield row

def find(query='', category='', style='', source='all', limit=6):
    targets = set(terms(query))
    candidates = []
    for r in entries():
        if source != 'all' and r['source'] != source:
            continue
        if category and category not in r['all_categories'].split():
            continue
        if style and style not in r.get('styles','').split():
            continue
        fields = [('title',6),('primary_category',5),('tags',4),('styles',4),('all_categories',2),
                  ('studio',3),('description',1),('highlights',2),('deliverable',3),('technologies',3)]
        score = 0
        found = set()
        for key, weight in fields:
            hit = targets.intersection(terms(r.get(key,'')))
            score += len(hit)*weight
            found |= hit
        if targets and not found:
            continue
        score += 25*len(found)
        result = {k:r.get(k,'') for k in ('title','studio','source','primary_category','styles','date','url')}
        result['matched'] = sorted(found)
        result['note'] = r.get('description',r.get('deliverable',''))[:220]
        candidates.append((-score,r['title'],result))
    result, used = [], set()
    for _, _, entry in sorted(candidates, key=lambda x:x[:2]):
        if entry['url'] in used:
            continue
        used.add(entry['url'])
        result.append(entry)
        if len(result) >= limit:
            break
    return result

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('query',nargs='?',default='')
    p.add_argument('--category',default='',help='Exact slug from --list')
    p.add_argument('--style',default='',help='Exact tag, available for award records only')
    p.add_argument('--source',choices=['all','award','studio'],default='all')
    p.add_argument('--limit',type=int,default=6)
    p.add_argument('--list',action='store_true')
    p.add_argument('--json',action='store_true')
    a=p.parse_args()
    if not 1<=a.limit<=50:
        p.error('Choose a limit from 1 to 50')
    if a.list:
        rows=list(entries())
        print(json.dumps({k:sorted({v for row in rows for v in row.get(k,'').split()})
                          for k in ('all_categories','styles')},indent=2))
        return
    hits=find(a.query,a.category,a.style,a.source,a.limit)
    if a.json:
        print(json.dumps(hits,ensure_ascii=False,indent=2))
    elif hits:
        for r in hits:
            print(f"{r['title']} — {r['studio']} ({r['source']}, {r['primary_category']})")
            print(r['url'],r['styles'],r['note'],sep='\n')
    else:
        print('No matches. Broaden the query or check slugs with --list.')

if __name__=='__main__':
    main()
