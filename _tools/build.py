"""Run python3 _tools/build.py after editing index.html. Requires beautifulsoup4."""
from pathlib import Path
from html import escape as esc
import json
import os
import re
from bs4 import BeautifulSoup

os.chdir(Path(__file__).resolve().parents[1])
BASE = 'https://etri-afl.github.io'
ROOT = Path('index.html')
SOURCE = ROOT.read_text()
# Demo slug, related technology panels, descriptive Korean and English titles.
DEMOS = {
    'trajectory': (['5', '4'], '숲속 자율비행 드론의 최적 비행 궤적 생성', 'Optimizing drone flight trajectories in forests'),
    'search': (['4', '5'], '강화학습 기반 드론 장애물 회피와 숲속 자율비행', 'Reinforcement learning for drone obstacle avoidance in forests'),
    'night': (['1', '8'], '실종자 수색 드론의 야간 적외선 인명 탐지', 'Infrared person detection for nighttime drone search'),
    'coaxial': (['airframe', '7'], '동축반전 드론 설계와 숲속 3D 지도 구축', 'Coaxial drone design and 3D forest mapping'),
    'control': (['6', '8'], '실종자 수색을 위한 다중 드론 협력과 통합 관제', 'Coordinating multiple drones to search for missing people'),
    'terrain': (['7', '2'], '드론 라이다로 숲속 지형과 지면 높이 추정', 'Estimating forest terrain and ground height with drone LiDAR'),
    'planning': (['4', '7'], '자율비행 드론의 실시간 공간 인지와 수색 경로 계획', 'Real-time mapping and search path planning for autonomous drones'),
    'navigation': (['3', '5'], '숲속에서 목적지까지 드론 고속 자율비행', 'High-speed autonomous drone navigation under the canopy'),
}
urls = []

def path(lang, slug=''):
    return ('/en/' if lang == 'en' else '/') + (f'research/{slug}/' if slug else '')

def write(url, html):
    output = Path(url.lstrip('/')) / 'index.html'
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(html)
    urls.append(BASE + url)

def metadata(lang, title, description, image, graph, slug=''):
    url = BASE + path(lang, slug)
    tags = [f'<title>{esc(title)}</title>', f'<meta name="description" content="{esc(description)}">',
            f'<link rel="canonical" href="{url}">']
    for code in ['ko', 'en', 'x-default']:
        tags.append(f'<link rel="alternate" hreflang="{code}" href="{BASE+path(code, slug)}">')
    for name, value in {'title':title, 'description':description, 'type':'website',
                        'url':url, 'image':BASE+image, 'locale':'ko_KR' if lang=='ko' else 'en_US'}.items():
        tags.append(f'<meta property="og:{name}" content="{esc(value)}">')
    tags.append('<meta name="twitter:card" content="summary_large_image">')
    data = json.dumps({'@context':'https://schema.org','@graph':graph}, ensure_ascii=False)
    tags.append('<script type="application/ld+json">'+data.replace('<',r'\u003c')+'</script>')
    return '\n'.join(tags)

def localized(lang):
    page = BeautifulSoup(SOURCE,'html.parser')
    if lang == 'en':
        page.html['lang'] = lang
        for node in page.select('[data-en]'):
            if node.find_parent(class_='paper-group') and node.name in ('strong','span'):
                node['data-ko'] = node.text
            node.string = node['data-en']
        for node in page.select('[data-alt-en]'):
            node['alt'] = node['data-alt-en']
        for attr in ('href','src'):
            for node in page.select(f'[{attr}]'):
                value = node[attr]
                if not value.startswith(('#','/','https:', 'http:', 'mailto:', 'tel:')):
                    node[attr] = '/' + value
        for a in page.select('.demo-link'):
            a['href'] = '/en'+a['href']
        page.select_one('#query')['placeholder'] = 'Search by title or author'
        link = page.select_one('.language')
        link.string = '한국어'
        link.attrs.update(href='/', lang='ko', hreflang='ko')
    return page

def generate(lang):
    en = lang == 'en'
    home = path(lang)
    page = localized(lang)
    lab = page.h1.text
    org = {'@type':'ResearchOrganization','@id':BASE+'/#lab','name':lab,
           'url':BASE+home,'parentOrganization':{'@type':'Organization','name':'ETRI','url':'https://www.etri.re.kr/'}}
    members = []
    for li in page.select('.member-group > li'):
        members.append({'@type':'Person','name':li.select_one('[data-person], span').text,
                        'jobTitle':li.select_one('.role').text,'image':BASE+'/'+li.img['src'].lstrip('/'),
                        'knowsAbout':[t.text for t in li.select('.interests li')]})
    papers = []
    for paper in page.select('.paper-group .record'):
        papers.append({'@type':'ScholarlyArticle','headline':paper.strong.text,
                       'author':[{'@type':'Person','name':n.strip()} for n in paper.select_one('.authors').text.split(',')]})
    title = 'ETRI Autonomous Flight Research Section | Drone Navigation and Search' if en else 'ETRI 자율비행연구실 | 드론 자율비행과 AI 기반 실종자 수색'
    desc = ('ETRI designs autonomous drones for forest search. Explore field trials, LiDAR mapping, AI obstacle avoidance, multi-drone operations and publications.' if en else
            '한국전자통신연구원(ETRI) 자율비행연구실의 드론 설계·제작, 라이다 SLAM, AI 장애물 회피, 다중 드론 협력과 실종자 수색 기술을 실제 비행 영상과 연구 논문으로 소개합니다.')
    tags = metadata(lang,title,desc,'/demos/trajectory.webp',[dict(org,member=members),
        {'@type':'WebSite','name':'ETRI '+lab,'url':BASE+home,'inLanguage':lang,'publisher':{'@id':org['@id']}},
        {'@type':'ItemList','name':page.select_one('#publications h3').text,'itemListElement':papers}])
    html = str(page).replace('viewbox=', 'viewBox=') if en else SOURCE
    html = re.sub('<!-- search:start -->.*?<!-- search:end -->',lambda _: '<!-- search:start -->\n'+tags+'\n<!-- search:end -->',html,flags=re.S)
    write(home,html)
    # Use the same navigation, theme and footer as the main page.
    for img in page.select("header img"):
        img["src"] = "/" + img["src"].lstrip("/")
    for node in page.select('header a[href^="#"],footer a[href^="#"]'):
        node['href'] = home + node['href']
    init = next(str(s) for s in page.select('script') if 'function applyTheme' in s.text)
    other = 'ko' if en else 'en'
    for slug,(topics,ko_title,en_title) in DEMOS.items():
        url = path(lang,slug)
        page.select_one('.language')['href'] = path(other,slug)
        demo = page.select_one(f'[data-clip="{slug}"]').parent
        title = en_title if en else ko_title
        duration = demo.button.span.text
        mm,ss = map(int,duration.split(':'))
        speed = demo.select_one('.demo-speed')
        note = duration + (' · '+speed.text if speed else '')
        poster = f'/demos/{slug}.webp'
        movie = f'/demos/{slug}.mp4'
        description = demo.p.text
        video = {'@type':'VideoObject','name':title,'description':description,'thumbnailUrl':BASE+poster,
                 'uploadDate':'2026-12-16T10:27:10+09:00','duration':f'PT{mm*60+ss}S',
                 'contentUrl':BASE+movie,'url':BASE+url,'publisher':{'@id':org['@id']}}
        crumbs = {'@type':'BreadcrumbList','itemListElement':[
            {'@type':'ListItem','position':1,'name':lab,'item':BASE+home},
            {'@type':'ListItem','position':2,'name':title,'item':BASE+url}]}
        tags = metadata(lang,title+' | ETRI '+lab,description,poster,[org,video,crumbs],slug)
        content = ''
        refs = []
        for topic in topics:
            panel = page.select_one('#tech-'+topic)
            content += f'<section><small>{esc(panel.h3.text)}</small><h2>{esc(panel.h4.text)}</h2><p>{esc(panel.p.text)}</p></section>'
            paper_id = panel.select_one('.related').get('data-record')
            if paper_id:
                paper = page.select_one(f'[data-source="{paper_id}"]')
                refs.append(f'<li>{esc(paper.strong.text)} <span>({paper["data-year"]})</span></li>')
        details = 'Related research' if en else '관련 논문'
        back = 'All demonstrations' if en else '전체 시연 영상'
        inquiry = 'Research inquiries' if en else '연구 협력 문의'
        write(url,f'''<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{tags}
<link rel="icon" href="/flight.svg?v=2" type="image/svg+xml">
{init}
<link rel="stylesheet" href="/{page.select_one('link[rel="stylesheet"]')['href'].lstrip('/')}">
</head>
<body>
{page.header}
<main class="watch">
<a href="{home}#research">← {back}</a>
<h1>{esc(title)}</h1>
<figure>
<video controls playsinline muted preload="none" poster="{poster}" src="{movie}" aria-label="{esc(title)}" aria-describedby="summary"></video>
<figcaption><b>{note}</b><p id="summary">{esc(description)}</p></figcaption>
</figure>
<div class="principles">{content}</div>
<section class="references">
<h2><a href="{home}#publications">{details}</a></h2>
<ul>{''.join(refs)}</ul>
<a href="mailto:shchoi0226@etri.re.kr">{inquiry} · shchoi0226@etri.re.kr</a>
</section>
</main>
{page.footer}
<script src="/theme.js?v=1"></script>
</body></html>
''')

for language in ('ko','en'):
    generate(language)
Path('sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
    ''.join(f'  <url><loc>{url}</loc></url>\n' for url in urls)+'</urlset>\n')
