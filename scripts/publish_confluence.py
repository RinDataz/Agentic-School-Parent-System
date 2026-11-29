"""Docs-as-code → Confluence.
Mirrors the markdown docs listed in docs/confluence.json into a Confluence space.
Pages are created or updated by title. A content hash stored as a page property means
unchanged docs are skipped, so page history only records real edits.

Env: JIRA_BASE_URL (https://<site>.atlassian.net), JIRA_EMAIL, JIRA_API_TOKEN, CONFLUENCE_SPACE (optional)
Usage: python3 scripts/publish_confluence.py [--dry-run]"""
import base64, glob, hashlib, html, json, os, re, sys, urllib.error, urllib.parse, urllib.request

import markdown

DRY = '--dry-run' in sys.argv
cfg = json.load(open('docs/confluence.json'))
SPACE = os.environ.get('CONFLUENCE_SPACE') or cfg['space']
BASE = (os.environ.get('JIRA_BASE_URL') or '').rstrip('/') + '/wiki/rest/api'
if not DRY and not all(os.environ.get(k) for k in ('JIRA_BASE_URL', 'JIRA_EMAIL', 'JIRA_API_TOKEN')):
    sys.exit('Missing JIRA_BASE_URL / JIRA_EMAIL / JIRA_API_TOKEN (or use --dry-run).')
AUTH = 'Basic ' + base64.b64encode(f"{os.environ.get('JIRA_EMAIL', '')}:{os.environ.get('JIRA_API_TOKEN', '')}".encode()).decode()
REPO = os.environ.get('GITHUB_REPOSITORY', '')


def api(method, path, body=None):
    req = urllib.request.Request(BASE + path, method=method, data=json.dumps(body).encode() if body is not None else None,
                                 headers={'Authorization': AUTH, 'Accept': 'application/json', 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req) as r:
            raw = r.read()
            return json.loads(raw) if raw else None
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return None
        raise RuntimeError(f'{method} {path} -> {e.code} {e.read().decode()[:500]}')


CODE_RE = re.compile(r'<pre><code(?: class="language-(\w+)")?>(.*?)</code></pre>', re.S)


SAFE_TAGS = r'(?!/?(br|b|i|em|strong|code|sub|sup|u|s)\b)'


def escape_placeholders(md_text):
    # "<guardian>"-style placeholders in prose would be read as raw HTML; escape them outside code fences.
    parts = re.split(r'(```.*?```)', md_text, flags=re.S)
    return ''.join(p if p.startswith('```') else re.sub(r'<' + SAFE_TAGS + r'(?=[A-Za-z/])', '&lt;', p) for p in parts)


def to_storage(md_text, source):
    md_text = escape_placeholders(md_text)
    body = markdown.markdown(md_text, extensions=['tables', 'fenced_code', 'sane_lists'], output_format='xhtml')

    def code_macro(m):
        lang, code = m.group(1) or 'text', html.unescape(m.group(2)).replace(']]>', ']]]]><![CDATA[>')
        return (f'<ac:structured-macro ac:name="code"><ac:parameter ac:name="language">{lang}</ac:parameter>'
                f'<ac:plain-text-body><![CDATA[{code}]]></ac:plain-text-body></ac:structured-macro>')
    body = CODE_RE.sub(code_macro, body)
    # Relative .md links can't resolve in Confluence: point them at the file on GitHub instead.
    if REPO:
        folder = os.path.dirname(source)
        body = re.sub(r'href="(?!https?:)([^"]+\.md)"',
                      lambda m: f'href="https://github.com/{REPO}/blob/main/{os.path.normpath(os.path.join(folder, m.group(1)))}"', body)
    footer = (f'<p><em>Published from <code>{html.escape(source)}</code> in the project repository. '
              'Edit the source file; this page updates automatically.</em></p>')
    return body + footer


def expand_pages():
    for p in cfg['pages']:
        if 'glob' not in p:
            yield p
            continue
        for f in sorted(glob.glob(p['glob']), key=lambda x: [int(t) if t.isdigit() else t for t in re.split(r'(\d+)', x)]):
            text = open(f).read()
            title = re.search(r'^# (.+)$', text, re.M).group(1).strip()
            uc = title.split()[0]
            item = {'title': title, 'source': f, 'parent': p.get('parent')}
            feat = p.get('attachFeature', '').replace('{UC}', uc)
            if feat and os.path.exists(feat):
                item['append'] = f'\n\n## Acceptance scenarios (Gherkin)\n\n```gherkin\n{open(feat).read()}\n```\n'
            yield item


def find(title):
    q = urllib.parse.urlencode({'spaceKey': SPACE, 'title': title, 'expand': 'version,ancestors'})
    r = api('GET', f'/content?{q}')
    return (r or {}).get('results', [None])[0] if r and r.get('results') else None


def get_hash(pid):
    r = api('GET', f'/content/{pid}/property/docs-hash')
    return (r or {}).get('value', {}).get('sha') if r else None, r


def set_hash(pid, sha, existing):
    if existing:
        api('PUT', f'/content/{pid}/property/docs-hash',
            {'key': 'docs-hash', 'value': {'sha': sha}, 'version': {'number': existing['version']['number'] + 1}})
    else:
        api('POST', f'/content/{pid}/property', {'key': 'docs-hash', 'value': {'sha': sha}})


home = None
if not DRY:
    sp = api('GET', f'/space/{SPACE}?expand=homepage')
    if not sp:
        sys.exit(f'Space {SPACE} not found.')
    home = sp['homepage']['id']

ids, created, updated, skipped = {}, 0, 0, 0
for page in expand_pages():
    text = open(page['source']).read() + page.get('append', '')
    storage = to_storage(text, page['source'])
    sha = hashlib.sha256(storage.encode()).hexdigest()[:16]
    parent = ids.get(page.get('parent')) if page.get('parent') else home
    if DRY:
        print(f"[dry-run] {page['title']}  ←  {page['source']}  ({len(storage)} chars, parent: {page.get('parent') or 'space home'})")
        ids[page['title']] = 'dry'
        continue
    if page.get('home'):
        page['_ancestors'] = []
    if page.get('parent') and not parent:
        found = find(page['parent'])
        parent = found['id'] if found else home
    existing = find(page['title'])
    body = {'storage': {'value': storage, 'representation': 'storage'}}
    if existing:
        pid = existing['id']
        old, prop = get_hash(pid)
        if old == sha:
            skipped += 1
            ids[page['title']] = pid
            continue
        api('PUT', f'/content/{pid}', {'id': pid, 'type': 'page', 'title': page['title'], 'space': {'key': SPACE},
                                        'ancestors': page.get('_ancestors', [{'id': parent}]), 'body': body,
                                        'version': {'number': existing['version']['number'] + 1, 'message': 'Synced from repository'}})
        updated += 1
    else:
        r = api('POST', '/content', {'type': 'page', 'title': page['title'], 'space': {'key': SPACE},
                                     'ancestors': [{'id': parent}], 'body': body})
        pid, prop = r['id'], None
        created += 1
    set_hash(pid, sha, prop)
    ids[page['title']] = pid
    print(f"{'updated' if existing else 'created'}  {page['title']}")

print(f'Done: {created} created, {updated} updated, {skipped} unchanged' + (' (dry run)' if DRY else '') + '.')
