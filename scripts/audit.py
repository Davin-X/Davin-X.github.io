"""Verify static Pages output without a browser or third-party dependencies."""
from collections import Counter, defaultdict
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
import xml.etree.ElementTree as ET

# Project Pages share this host but are deployed from their own repositories.
standalone = {'https://davin-x.github.io/' + slug + '/' for slug in
              ('visto-gallery', 'project-purge', 'mergefolders', 'dockmission', 'nymbra', 'FaderNest')}
root = Path('dist')
errors = []


def check(condition, message):
    if not condition:
        errors.append(message)


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = defaultdict(list)
        self.ids = set()
        self.title = ''
        self.schemas = []
        self.capture = None
        self.feed(path.read_text())
        self.close()

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        self.tags[tag].append(attr)
        if 'id' in attr:
            self.ids.add(attr['id'])
        if tag == 'title':
            self.capture = 'title'
        if tag == 'script' and attr.get('type') == 'application/ld+json':
            self.capture = 'script'

    def handle_data(self, data):
        if self.capture == 'title':
            self.title += data
        elif self.capture == 'script':
            self.schemas.append(json.loads(data))

    def handle_endtag(self, tag):
        if tag == self.capture:
            self.capture = None

    def meta(self, name):
        return [a.get('content', '') for a in self.tags['meta']
                if name in (a.get('name'), a.get('property'))]


def locations(file):
    return [node.text for node in ET.parse(file).findall('.//{*}loc')]


indexes = locations(root / 'sitemap-index.xml')
base = urljoin(indexes[0], './')
check('Sitemap: ' + base + 'sitemap-index.xml' in (root / 'robots.txt').read_text(), 'robots sitemap')
sitemap = [loc for index in indexes for loc in locations(root / Path(index).name)]
pages = {urljoin(base, str(p.relative_to(root))[:-len('index.html')]): Document(p)
         for p in root.rglob('index.html')}
check(Counter(sitemap) == Counter(pages.keys()), 'Sitemap does not match published pages')
check('noindex' in Document(root / '404.html').meta('robots'), '404 must be noindex')
titles, descriptions, inbound, assets = set(), set(), set(), set()

for url, page in pages.items():
    tags = page.tags
    check(page.title and page.title not in titles, f'{url} missing or duplicate title')
    titles.add(page.title)
    desc = page.meta('description')
    check(len(desc) == 1 and desc[0] and desc[0] not in descriptions, f'{url} description')
    descriptions.update(desc)
    check(len(tags['h1']) == 1, f'{url} H1 count')
    check(all('alt' in img for img in tags['img']), f'{url} missing alt attribute')
    check('noindex' not in ' '.join(page.meta('robots')), f'{url} blocked')
    canonical = [a.get('href') for a in tags['link'] if a.get('rel') == 'canonical']
    check(canonical == [url] == page.meta('og:url'), f'{url} canonical or social URL')
    check(page.meta('og:image') and page.meta('og:image') == page.meta('twitter:image'), f'{url} social image')
    types = {item['@type'] for item in page.schemas}
    if url.startswith(base + 'apps/') and url != base + 'apps/':
        check({'SoftwareApplication', 'BreadcrumbList'} <= types, f'{url} app schema')
    if url.startswith(base + 'guides/'):
        check('TechArticle' in types, f'{url} guide schema')

    targets = page.meta('og:image')
    for tag in ('a', 'link', 'img', 'script', 'source', 'video'):
        for attr in tags[tag]:
            targets.extend(attr[k] for k in ('href', 'src', 'poster') if attr.get(k))
            targets.extend(part.split()[0] for part in attr.get('srcset', '').split(',') if part.strip())
    for target in targets:
        dest, _, fragment = urljoin(url, target).partition('#')
        if not dest.startswith(base) or dest in standalone:
            continue
        if dest in pages:
            if dest != url:
                inbound.add(dest)
            check(not fragment or unquote(fragment) in pages[dest].ids, f'{url} broken anchor {target}')
        else:
            asset = unquote(urlsplit(dest).path[len(urlsplit(base).path):])
            assets.add(asset)
            check((root / asset).is_file(), f'{url} missing {target}')

for orphan in set(pages) - inbound - {base}:
    errors.append('No incoming link to ' + orphan)
if errors:
    raise SystemExit('\n'.join(errors))
print(f'Checked {len(pages)} pages, {len(assets)} assets, metadata, schema, sitemap and internal links.')
