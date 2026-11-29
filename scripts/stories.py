"""User-story specs: validate and render.

Source of truth: docs/03-use-cases/stories/E*.json (one spec per epic, house template).
  python3 scripts/stories.py validate   -> checks schema, IDs, AC numbering and requirement coverage
  python3 scripts/stories.py render     -> writes docs/03-use-cases/user-stories/<EPIC>-<module>.md + index"""
import glob, json, os, re, sys

PLAN = json.load(open('docs/03-use-cases/stories/_plan.json'))
REQ = {r['id']: r for r in json.load(open('docs/02-requirements/requirements.json'))['requirements']}
RANK = {'Must': 0, 'Should': 1, 'Could': 2, "Won't": 3}
STORY_FIELDS = ['id', 'title', 'priority', 'covers', 'useCases', 'userStory', 'description', 'roles', 'preconditions',
                'steps', 'postConditions', 'acceptanceCriteria', 'dataElements', 'openQuestions', 'dataGaps']
OUT = 'docs/03-use-cases/user-stories'


def load():
    specs = {}
    for f in sorted(glob.glob('docs/03-use-cases/stories/E*.json'), key=lambda p: int(re.search(r'E(\d+)', p).group(1))):
        specs[os.path.basename(f)[:-5]] = json.load(open(f))
    return specs


def validate(specs):
    errs, covered, n_ac = [], set(), 0
    for epic, plan in PLAN.items():
        spec = specs.get(epic)
        if not spec:
            errs.append(f'{epic}: spec file missing'); continue
        for k in ['epicName', 'module', 'metadata', 'purpose', 'rationale', 'personas', 'stories', 'dependencies']:
            if k not in spec: errs.append(f'{epic}: missing {k}')
        got = {s['id']: s for s in spec.get('stories', [])}
        for sid, title, covers, ucs in plan['stories']:
            s = got.get(sid)
            if not s:
                errs.append(f'{epic}: story {sid} missing'); continue
            for k in STORY_FIELDS:
                if k not in s: errs.append(f'{sid}: missing {k}')
            if sorted(s.get('covers', [])) != sorted(covers): errs.append(f'{sid}: covers {s.get("covers")} != plan {covers}')
            want = min((REQ[r]['priority'] for r in covers), key=RANK.get)
            if s.get('priority') != want: errs.append(f'{sid}: priority {s.get("priority")} should be {want}')
            if not re.match(r'^As (a|an|the) .+(I can|I want).+so that', s.get('userStory', ''), re.I | re.S):
                errs.append(f'{sid}: user story not in "As a…, I can… so that…" form')
            ids = [a['id'] for a in s.get('acceptanceCriteria', [])]
            h = [i for i in ids if i.startswith('AC-H')]; u = [i for i in ids if i.startswith('AC-U')]
            if h != [f'AC-H{i}' for i in range(1, len(h) + 1)] or u != [f'AC-U{i}' for i in range(1, len(u) + 1)] or len(h) + len(u) != len(ids):
                errs.append(f'{sid}: AC numbering must run AC-H1.. then AC-U1.. ({ids})')
            if not h or not u: errs.append(f'{sid}: needs at least one AC-H and one AC-U')
            n_ac += len(ids)
            ac_text = ' '.join(a['text'] for a in s.get('acceptanceCriteria', []))
            for r in covers:
                if r not in ac_text: errs.append(f'{sid}: no AC traces to {r}')
                covered.add(r)
            if len(s.get('steps', [])) < 3: errs.append(f'{sid}: fewer than 3 steps')
        extra = set(got) - {x[0] for x in plan['stories']}
        if extra: errs.append(f'{epic}: unplanned stories {sorted(extra)}')
    missing = set(REQ) - covered
    if missing: errs.append(f'requirements without a story: {sorted(missing)}')
    return errs, n_ac


def md_list(items, ordered=False):
    return '\n'.join(f'{i}. {x}' if ordered else f'- {x}' for i, x in enumerate(items, 1)) or '—'


def render(specs):
    os.makedirs(OUT, exist_ok=True)
    index = []
    for epic, spec in specs.items():
        m = spec['metadata']
        L = [f"# {epic} · {spec['epicName']}: User Story Specification", '',
             '## Document Metadata', '', '| Field | Value |', '|---|---|',
             f"| Target release | {m.get('targetRelease', 'Pilot')} |", f"| Epic | **{spec['epicName']}** ({epic}) |",
             f"| Document status | {m.get('documentStatus', 'DRAFT')} |", f"| Product Owner | {m.get('productOwner', '—')} |",
             f"| Product Reviewer | {m.get('productReviewer', '—')} |", f"| Product Designer | {m.get('productDesigner', '—')} |", '',
             '## Purpose', '', spec['purpose'], '', '## Rationale', '', spec['rationale'], '',
             '## Personas', '', md_list(spec['personas']), '', '---', '', '# User Stories', '',
             '| User Story ID | Story | Priority | Requirements | Use cases |', '|---|---|---|---|---|']
        L += [f"| {s['id']} | {s['title']} | {s['priority']} | {', '.join(s['covers'])} | {', '.join(s['useCases'])} |" for s in spec['stories']]
        L += ['', '---', '']
        for s in spec['stories']:
            L += [f"## {s['title']}", '', '**User Story**  ', s['userStory'], '', '**Description**  ', s['description'], '',
                  '**Roles**  ', ', '.join(s['roles']), '', '**Preconditions**', '', md_list(s['preconditions']), '',
                  '**Steps**', '', md_list(s['steps'], ordered=True), '', '**Post Conditions**', '', md_list(s['postConditions']), '',
                  '**Acceptance Criteria**', '', md_list([f"{a['id']}: {a['text']}" for a in s['acceptanceCriteria']]), '',
                  f"**User Story ID:** {s['id']}  ", f"**Priority:** {s['priority']} · **Requirements:** {', '.join(s['covers'])} · **Use cases:** {', '.join(s['useCases'])}", '',
                  '**Supporting Documents**', '', '### Data Elements', '']
            if s['dataElements']:
                L += ['| Field Name | Type / Allowed Values | Mandatory |', '|---|---|---|']
                L += [f"| {d['field']} | {str(d['type']).replace('|', '/')} | {d['mandatory']} |" for d in s['dataElements']]
            else:
                L.append('—')
            L += ['', '**Open Questions**', '', md_list(s['openQuestions']), '', '**Data Gaps**', '', md_list(s['dataGaps']), '', '---', '']
        L += ['# Cross-Service Dependencies', '', md_list(spec['dependencies']), '']
        fname = f"{epic}-{spec['module'].lower()}.md"
        open(f'{OUT}/{fname}', 'w').write('\n'.join(L))
        index.append((epic, spec['epicName'], fname, spec['stories']))
    total = sum(len(x[3]) for x in index)
    I = ['# User Stories', '', f'{total} user stories in {len(index)} specifications, one per epic, written in the house template. '
         'Every story lists the requirements it covers and the use cases it came from, and each acceptance criterion is traced to a requirement ID.', '',
         '| Epic | Specification | Stories | Must |', '|---|---|---|---|']
    I += [f"| {e} | [{n}]({f}) | {len(st)} | {sum(s['priority'] == 'Must' for s in st)} |" for e, n, f, st in index]
    I += ['', '## All stories', '', '| User Story ID | Story | Priority | Requirements |', '|---|---|---|---|']
    I += [f"| {s['id']} | {s['title']} | {s['priority']} | {', '.join(s['covers'])} |" for _, _, _, st in index for s in st]
    open(f'{OUT}/README.md', 'w').write('\n'.join(I) + '\n')
    print(f'rendered {len(index)} specs, {total} stories → {OUT}/')


if __name__ == '__main__':
    specs = load()
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'validate'
    errs, n_ac = validate(specs)
    if cmd == 'validate':
        n = sum(len(s['stories']) for s in specs.values())
        print(f'{len(specs)} specs · {n} stories · {n_ac} acceptance criteria')
        if errs:
            print('✗ ' + '\n✗ '.join(errs)); sys.exit(1)
        print('✓ stories valid: template complete, AC numbering correct, all requirements traced')
    elif cmd == 'render':
        if errs:
            print('✗ refusing to render invalid specs:\n✗ ' + '\n✗ '.join(errs)); sys.exit(1)
        render(specs)
