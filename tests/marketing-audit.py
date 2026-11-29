"""Read-only rendered HTML audit. No analytics or Core Web Vitals are inferred."""
import argparse
import concurrent.futures
import json
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
from urllib.request import urlopen, Request
import xml.etree.ElementTree as ET

class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.title=''; self.h1=[]; self.headings=[]; self.meta={}; self.canonical=[]; self.links=[]; self.ids=set(); self.scripts=[]; self.images=[]; self.lang=None; self._heading=None; self._title=False; self._ld=False
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if a.get('id'): self.ids.add(a['id'])
        if tag=='html': self.lang=a.get('lang')
        if tag=='title': self._title=True
        if tag in ['h1','h2','h3']: self._heading=[tag,'']; self.headings.append(self._heading)
        if tag=='meta': self.meta[a.get('name',a.get('property',''))]=a.get('content','')
        if tag=='link' and a.get('rel')=='canonical': self.canonical.append(a.get('href'))
        if tag=='a' and a.get('href'): self.links.append(a['href'])
        if tag=='img': self.images.append(a)
        if tag=='script' and a.get('type')=='application/ld+json': self._ld=True
    def handle_endtag(self,tag):
        if tag=='title': self._title=False
        if self._heading and tag==self._heading[0]: self._heading=None
        if tag=='script': self._ld=False
    def handle_data(self,data):
        if self._title: self.title+=data
        if self._heading: self._heading[1]+=data
        if self._ld: self.scripts.append(json.loads(data))

def fetch(url):
    with urlopen(Request(url,headers={'User-Agent':'ByARMS-Marketing-QA/1.0'}),timeout=30) as r: return r.status, r.geturl(), r.read().decode(), dict(r.headers)

def audit(base):
    _, _, sitemap, _ = fetch(base+'/sitemap.xml')
    paths=[urlsplit(n.text).path for n in ET.fromstring(sitemap).iter() if n.tag.endswith('}loc')]
    pages={}; errors=[]
    def read(path):
        try:
            status,final,html,headers=fetch(base+path); p=Page(); p.feed(html)
            return path, p, {'status':status,'final_path':urlsplit(final).path,'title':p.title,'description':p.meta.get('description'),'canonical':p.canonical,'h1':[text for tag,text in p.headings if tag=='h1'],'lang':p.lang,'og_title':p.meta.get('og:title'),'og_image':p.meta.get('og:image'),'twitter_card':p.meta.get('twitter:card'),'robots':p.meta.get('robots'),'json_ld_blocks':len(p.scripts),'image_alt_missing':sum('alt' not in i for i in p.images),'html_bytes':len(html.encode()),'x_robots_tag':headers.get('X-Robots-Tag')}
        except Exception as e: return path,None,{'error':str(e)}
    parsed={}
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        for path,p,result in pool.map(read,paths):
            pages[path]=result
            if p: parsed[path]=p
    for path,r in pages.items():
        if 'error' in r: errors.append(f'{path}: {r["error"]}'); continue
        for key in ['title','description','canonical','og_title','og_image','twitter_card']:
            if not r.get(key): errors.append(f'{path}: missing {key}')
        if len(r['h1'])!=1: errors.append(f'{path}: {len(r["h1"])} H1')
        if len(r['canonical'])!=1 or (urlsplit(r['canonical'][0]).path or '/')!=path: errors.append(f'{path}: canonical mismatch')
        if r['lang']!='fr': errors.append(f'{path}: lang {r["lang"]}')
        if 'noindex' in (r['robots'] or ''): errors.append(f'{path}: noindex in sitemap')
        if r['image_alt_missing']: errors.append(f'{path}: missing image alt')
    # Internal sitemap links and fragment targets; external hosts are not crawled.
    known=set(paths); inbound=set()
    for path,p in parsed.items():
        for href in p.links:
            u=urlsplit(urljoin('https://byarms.com'+path,href))
            if u.hostname!='byarms.com': continue
            target=u.path or '/'
            if target in known: inbound.add(target)
            if target in parsed and u.fragment and u.fragment not in parsed[target].ids: errors.append(f'{path}: missing anchor {href}')
    for path in known-{'/'}-inbound: errors.append(f'{path}: orphan in sitemap')
    for key in ['title','description']:
        seen={}
        for path,r in pages.items():
            value=r.get(key)
            if value and value in seen: errors.append(f'{path}: duplicate {key} with {seen[value]}')
            seen[value]=path
    status,_,robots,_=fetch(base+'/robots.txt')
    return {'base':base,'pages':pages,'robots':{'status':status,'content':robots},'errors':errors,'limits':'No Search Console, traffic, ranking, Lighthouse or field Core Web Vitals measurements. HTML checks do not prove accessibility or performance.'}

if __name__=='__main__':
    a=argparse.ArgumentParser();a.add_argument('--base',required=True);a.add_argument('--output',required=True);a.add_argument('--strict',action='store_true');args=a.parse_args()
    result=audit(args.base.rstrip('/'));open(args.output,'w').write(json.dumps(result,ensure_ascii=False,indent=2)+'\n');print(json.dumps({'pages':len(result['pages']),'errors':result['errors']},ensure_ascii=False,indent=2))
    if args.strict and result['errors']: raise SystemExit(1)
