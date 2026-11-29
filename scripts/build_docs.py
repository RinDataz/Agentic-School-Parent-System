"""Generate derived markdown docs from the structured sources:
- docs/03-use-cases/README.md          (use-case index from the UC files and features)
Usage: python3 scripts/build_docs.py"""
import json, re, glob, os, collections

req = json.load(open('docs/02-requirements/requirements.json'))
roles = req['roles']

# ---------- use case index ----------
rows = []
for f in sorted(glob.glob('docs/03-use-cases/UC-*.md')):
    t = open(f).read()
    uc = re.search(r'^# (UC-\d+) (.+)$', t, re.M)
    actor = re.search(r'\|\s*Primary actor\s*\|\s*([^|\n]+)', t)
    covers = re.search(r'\|\s*Covers\s*\|([^\n]+)', t)
    feat = f"docs/03-use-cases/features/{uc.group(1)}.feature"
    n = len(re.findall(r'^\s*Scenario( Outline)?:', open(feat).read(), re.M)) if os.path.exists(feat) else 0
    rows.append((uc.group(1), uc.group(2), actor.group(1).strip() if actor else '', ', '.join(re.findall(r'REQ-\d{3}', covers.group(1) if covers else '')), n, os.path.basename(f)))
idx = [
    '# Use Cases',
    '',
    f'{len(rows)} fully dressed use cases cover all {len(req["requirements"])} requirements, with {sum(r[4] for r in rows)} Given/When/Then acceptance scenarios. '
    'Every scenario is tagged with the requirement it proves, and the Stage 6 automated tests are generated from these scenarios.',
    '',
    '**Cast (fictional):** Noura (mother, primary guardian), Khalid (father, co-guardian), Sara (older sister, caregiver), '
    'Lama (Grade 5, Al-Yasmeen Primary School for Girls), Faisal (Grade 8, Al-Fajr Intermediate School for Boys). '
    'Staff at Al-Yasmeen: Ms. Hessa (teacher), Ms. Latifa (wakeela shuoon al-tullab), Ms. Maha (murshida), Ms. Nouf (mudira), Umm Saad (gate attendant).',
    '',
    '| Use case | Primary actor | Requirements | Scenarios |',
    '|---|---|---|---|',
] + [f'| [{a} {b}]({f}) | {c} | {d} | {e} |' for a, b, c, d, e, f in rows] + [
    '',
    'See the [traceability matrix](traceability.md) for coverage per requirement.',
]
open('docs/03-use-cases/README.md', 'w').write('\n'.join(idx) + '\n')
print(f'README.md: {len(rows)} use cases')
