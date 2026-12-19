"""Public checks for martingreenwood.com. Only request our two HTTPS hosts."""
import hashlib
import json
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
from urllib.request import HTTPRedirectHandler, build_opener

SITE = 'https://martingreenwood.com'
API = 'https://api.martingreenwood.com'


def owned(url):
    parts = urlsplit(url)
    return parts.scheme == 'https' and parts.netloc in (SITE[8:], API[8:])


class Redirects(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, url):
        if not owned(url):
            raise ValueError('Unexpected redirect ' + url)
        return super().redirect_request(req, fp, code, msg, headers, url)


client = build_opener(Redirects)
client.addheaders = [("User-Agent", "MartinGreenwood-SiteHealth/1.0")]


def read(url):
    if not owned(url):
        raise ValueError(url)
    with client.open(url, timeout=15) as response:
        return response.read()


def collections():
    for name in ('insights', 'projects'):
        payload = json.loads(read(API + '/api/collections/' + name + '/entries?limit=100'))
        rows = payload['data']
        if not rows or payload.get('meta', {}).get('total', 0) > len(rows):
            raise ValueError('Incomplete ' + name)
        yield name, rows


class Page(HTMLParser):
    def __init__(self, url):
        super().__init__()
        self.url = url
        self.canonical = None
        self.images = set()
        self.links = set()

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == 'link' and data.get('rel') == 'canonical':
            self.canonical = data.get('href')
        if tag in ('a', 'img'):
            value = data.get('src' if tag == 'img' else 'href')
            if value:
                # Cloudflare replaces these placeholders with email addresses or mailto links.
                if tag == 'a' and (
                    value.startswith('/cdn-cgi/l/email-protection#')
                    or (value == '/cdn-cgi/l/email-protection' and data.get('data-cfemail'))
                ):
                    return
                target = urljoin(self.url, value).split('#')[0]
                if owned(target):
                    (self.images if tag == 'img' else self.links).add(target)


def audit():
    urls = {el.text for el in ET.fromstring(read(SITE + '/sitemap.xml')).findall('{*}url/{*}loc')}
    if SITE + '/' not in urls:
        raise ValueError('Missing homepage')
    errors = []
    images, links = set(), set()
    for name, rows in collections():
        for row in rows:
            url = SITE + '/' + name + '/' + row['slug']
            if url not in urls:
                errors.append('Missing from sitemap ' + url)
    for url in sorted(urls):
        try:
            page = Page(url)
            page.feed(read(url).decode())
            if page.canonical != url:
                errors.append('Wrong or missing canonical ' + url)
            images.update(page.images)
            links.update(page.links)
        except Exception as exc:
            errors.append(f'{url} {exc}')
    for url in sorted((images | links) - urls):
        try:
            with client.open(url, timeout=15) as response:
                if url in images and response.headers.get_content_maintype() != 'image':
                    errors.append('Invalid image ' + url)
                elif response.headers.get_content_type() == 'text/html' and url.split('?')[0] not in urls:
                    errors.append('Linked page outside sitemap ' + url)
        except Exception as exc:
            errors.append(f'{url} {exc}')
    print(f'{len(urls)} sitemap pages, {len(links)} internal links, {len(images)} images')
    if errors:
        sys.exit('\n'.join(errors))


if __name__ == '__main__':
    if sys.argv[1:] == ['digest']:
        print(hashlib.sha256(json.dumps(dict(collections()), sort_keys=True).encode()).hexdigest())
    elif sys.argv[1:] == ['weekly']:
        audit()
    elif sys.argv[1:] == ['uptime']:
        if b'id="app"' not in read(SITE + '/'):
            sys.exit('Homepage unavailable')
    else:
        sys.exit('Expected digest, weekly or uptime')
