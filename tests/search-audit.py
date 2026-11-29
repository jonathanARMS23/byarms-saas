"""Read-only search discovery checks. Spoofed user agents do not prove a real bot crawl."""
import argparse
import concurrent.futures
import importlib.util
import json
import re
from urllib import request, error, robotparser
from urllib.parse import urlsplit
from pathlib import Path

spec=importlib.util.spec_from_file_location('marketing_audit',Path(__file__).with_name('marketing-audit.py'))
marketing=importlib.util.module_from_spec(spec);spec.loader.exec_module(marketing)
AGENTS=['Googlebot','bingbot','OAI-SearchBot','Claude-SearchBot','Claude-User','ChatGPT-User']
class NoRedirect(request.HTTPRedirectHandler):
    def redirect_request(self,*args): return None

def audit(base, public=False):
    result=marketing.audit(base); failures=result['errors']; results=[]
    _,_,robots,_=marketing.fetch(base+'/robots.txt'); parser=robotparser.RobotFileParser();# urllib uses first-match rules; actual search crawlers use longest-path matching.
    # Moving the redundant root Allow after Disallow makes this parser equivalent here.
    lines=robots.splitlines(); parser.parse([line for line in lines if line.lower() != 'allow: /'])
    for agent in AGENTS+['Google-Extended','GPTBot','ClaudeBot','UnknownBot']:
        if not parser.can_fetch(agent,base+'/care'):failures.append(agent+': public page blocked')
        for path in ['/admin','/api/diagnostic','/onboarding']:
            if parser.can_fetch(agent,base+path): failures.append(agent+': private path not excluded: '+path)
    def probe(agent):
        try:
            with request.urlopen(request.Request(base+'/care',headers={'User-Agent':agent}),timeout=25) as r:
                html=r.read().decode(); good=r.status==200 and 'Care Audit' in html and '<h1' in html
                if not good: return {'agent':agent,'error':'Missing public HTML content'}
                return {'agent':agent,'status':r.status,'content_in_initial_html':True,'metadata_in_head':'canonical' in html.split('</head>')[0]}
        except Exception as e:return {'agent':agent,'error':str(e)}
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool: results=list(pool.map(probe,AGENTS))
    for r in results:
        if r.get('error'): failures.append(str(r))
    _,_,llms,headers=marketing.fetch(base+'/llms.txt')
    for required in ['Build Complete','Build Subscription','AI Automation','AI Integration','Care Audit','Care Remediation','1 900 € HT/mois','Une seule demande active','/a-propos']:
        if required not in llms:failures.append('llms.txt missing: '+required)
    if re.search(r'34 900|29 900|10 semaines|trois minutes|Product Launch|AI Operations',llms): failures.append('llms.txt contains retired commercial claims')
    if not any(k.lower()=='content-type' and 'text/plain' in v for k,v in headers.items()): failures.append('llms.txt must be plain text')
    links=re.findall(r'\]\((https://byarms.com[^)]+)\)',llms)
    canonical_paths=set(result['pages'])
    for link in links:
        if (urlsplit(link).path or '/') not in canonical_paths: failures.append('llms.txt link absent from canonical sitemap: '+link)
    guide_paths=[p for p in canonical_paths if p.startswith('/guides/')]
    for path in guide_paths:
        _,_,html,_=marketing.fetch(base+path);p=marketing.Page();p.feed(html)
        graph=[node for script in p.scripts for node in script.get('@graph',[])]
        articles=[node for node in graph if node.get('@type')=='Article']
        if len(articles)!=1: failures.append(path+': expected one Article');continue
        article=articles[0]
        if article.get('author',{}).get('@id')!='https://byarms.com/#organization':failures.append(path+': incorrect publishing author')
        if '<time' not in html or article.get('dateModified','') not in html:failures.append(path+': revision date not visible')
        if not article.get('citation'):failures.append(path+': source references missing')
    host_checks=[]
    if public:
        for url in ['http://byarms.com/care?audit=canonical','https://www.byarms.com/care?audit=canonical','http://www.byarms.com/care?audit=canonical']:
            try:
                opener=request.build_opener(NoRedirect)
                r=opener.open(url,timeout=25);status=r.status;location=r.headers.get('Location','')
            except error.HTTPError as e:status=e.code;location=e.headers.get('Location','')
            except Exception as e:
                host_checks.append({'url':url,'error':str(e)});failures.append(url+': '+str(e));continue
            host_checks.append({'url':url,'status':status,'location':location})
            if status not in [301,308] or location!='https://byarms.com/care?audit=canonical':failures.append(url+': canonical redirect mismatch')
    result.update({'bots_simulated':results,'llms_catalogue_links':len(links),'guides_checked':len(guide_paths),'host_checks':host_checks})
    result['limits']='Simulated agents only; no proof of actual crawl, indexation or LLM citation. No Search Console, Bing account or field performance data. Not a full accessibility audit.'
    return result

if __name__=='__main__':
    a=argparse.ArgumentParser();a.add_argument('--base',required=True);a.add_argument('--output',required=True);a.add_argument('--public-hosts',action='store_true');args=a.parse_args()
    r=audit(args.base.rstrip('/'),args.public_hosts);Path(args.output).write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n');print(json.dumps({'pages':len(r['pages']),'guides':r['guides_checked'],'simulated_agents':len(r['bots_simulated']),'errors':r['errors']},ensure_ascii=False,indent=2))
    if r['errors']:raise SystemExit(1)
