"""Render docs/02-requirements/requirements.json as an HTML spec for Google Docs import.
Usage: python3 scripts/render_requirements.py OUT.html"""
import json, html, collections, sys

d = json.load(open('docs/02-requirements/requirements.json'))
R = d['requirements']
pri = collections.Counter(r['priority'] for r in R)
epics = collections.OrderedDict()
for r in R:
    epics.setdefault(r['epic'], []).append(r)
e = html.escape
out = [f"""<html><body><h1>Madrasati Redesign: Requirements Specification</h1>
<p><i>Stage 2 of 6 · Status: awaiting Gate 2 approval · Independent concept, not affiliated with the Ministry of Education.</i></p>
<h2>Summary: {len(R)} requirements across a parent app and three school consoles</h2>
<p>The discovery brief (approved at Gate 1) found that parents' tasks are scattered across platforms and still end in school visits, and that the school has no formal, recorded way to reach parents. These requirements answer both sides with one system: a parent mobile app, and a school console with a dedicated view for the teacher, the murshida (student counselor) and the mudir (principal).</p>
<p>Priority split: <b>{pri['Must']} Must</b> ({round(100*pri['Must']/len(R))}%), {pri['Should']} Should. Every requirement traces to a discovery finding (F-##) or an external source (EXT-##), and each has a pass/fail acceptance check that the Stage 6 automated tests will prove.</p>
<h2>Scope decisions from Gate 1</h2><ul>"""]
out += [f"<li><b>In:</b> {e(x)}</li>" for x in d['scope']['in']]
out += [f"<li><b>Out:</b> {e(x)}</li>" for x in d['scope']['out']]
out.append("</ul><h2>Who uses the system</h2><table border='1' cellpadding='6'><tr><th>Code</th><th>Role</th><th>Requirements involving the role</th></tr>")
for k, v in d['roles'].items():
    out.append(f"<tr><td>{k}</td><td>{e(v)}</td><td>{sum(k in r['roles'] for r in R)}</td></tr>")
out.append("</table><h2>Capabilities at a glance</h2><table border='1' cellpadding='6'><tr><th>Epic</th><th>Requirements</th><th>Must</th><th>Primary roles</th></tr>")
for k, v in epics.items():
    rs = sorted({x for r in v for x in r['roles']})
    out.append(f"<tr><td>{e(k)}</td><td>{len(v)}</td><td>{sum(r['priority']=='Must' for r in v)}</td><td>{', '.join(rs)}</td></tr>")
out.append("</table>")
for k, v in epics.items():
    out.append(f"<h2>{e(k)}</h2><table border='1' cellpadding='6'><tr><th>ID</th><th>Priority</th><th>Requirement</th><th>Acceptance check</th><th>Source</th></tr>")
    for r in v:
        out.append(f"<tr><td>{r['id']}</td><td>{r['priority']}</td><td>{e(r['statement'])}</td><td>{e(r['acceptance'])}</td><td>{', '.join(r['source'])}</td></tr>")
    out.append("</table>")
out.append("""<h2>Open questions from Stage 1</h2><ul>
<li>Q-02 (who may see special-circumstance data): answered by REQ-023 and REQ-034. Details go to the murshida only, the mudir sees counts, and teachers see a flag.</li>
<li>Q-03 (student view): out of scope, kept as a stretch goal.</li>
<li>Q-05 (school types): government schools only.</li>
<li>Q-01 (visits per term) and Q-04 (verifying delegation through the national sign-on): still open. The prototype simulates sign-on.</li></ul>
<h2>What happens next</h2><ul>
<li>Jira: one epic per capability and one user story per requirement, with the REQ ID in each summary.</li>
<li>Stage 3: use cases (Google Docs) and Given/When/Then acceptance scenarios.</li></ul>
<h2>Gate 2 checklist (approver: project sponsor)</h2><ul>
<li>The scope matches the Gate 1 decisions.</li>
<li>The priorities are right, especially the Must items.</li>
<li>The privacy rules for special circumstances (REQ-023) are acceptable.</li></ul></body></html>""")
open(sys.argv[1], 'w').write('\n'.join(out))
