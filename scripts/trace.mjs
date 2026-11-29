#!/usr/bin/env node
// Traceability: requirement → use case (Covers line) → Gherkin scenario (@REQ tag) → [later] Figma frame, code, test.
// Usage: node scripts/trace.mjs [--stage use-cases|testing] [--out docs/03-use-cases/traceability.md]
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const stage = opt('--stage', 'use-cases');
const out = opt('--out', stage === 'use-cases' ? 'docs/03-use-cases/traceability.md' : 'docs/06-testing/traceability.md');

const { requirements } = JSON.parse(readFileSync('docs/02-requirements/requirements.json', 'utf8'));
const ucDir = 'docs/03-use-cases';
const ls = (d) => (existsSync(d) ? readdirSync(d) : []);

// Use cases: "| Covers | REQ-001, REQ-002 |"
const ucByReq = {}, ucTitles = {};
for (const f of ls(ucDir).filter((f) => /^UC-\d+.*\.md$/.test(f))) {
  const text = readFileSync(join(ucDir, f), 'utf8');
  const uc = f.match(/^(UC-\d+)/)[1];
  ucTitles[uc] = (text.match(/^# (UC-\d+ .+)$/m) || [, uc])[1];
  const covers = (text.match(/\|\s*Covers\s*\|([^\n]+)/) || [, ''])[1].match(/REQ-\d{3}/g) || [];
  for (const r of covers) (ucByReq[r] ||= new Set()).add(uc);
}

// Gherkin: count scenarios tagged with each REQ (tags on the line(s) above Scenario)
const scenByReq = {};
let scenarios = 0;
for (const f of ls(join(ucDir, 'features')).filter((f) => f.endsWith('.feature'))) {
  const lines = readFileSync(join(ucDir, 'features', f), 'utf8').split('\n');
  let pending = [];
  for (const l of lines) {
    const t = l.trim();
    if (t.startsWith('@')) pending.push(...(t.match(/REQ-\d{3}/g) || []));
    else if (/^Scenario( Outline)?:/.test(t)) { scenarios++; for (const r of pending) scenByReq[r] = (scenByReq[r] || 0) + 1; pending = []; }
    else if (/^Feature:/.test(t)) pending = [];
  }
}

const rows = requirements.map((r) => {
  const ucs = [...(ucByReq[r.id] || [])].sort();
  const sc = scenByReq[r.id] || 0;
  const status = !ucs.length ? 'NO USE CASE' : !sc ? 'NO SCENARIO' : 'covered';
  return { ...r, ucs, sc, status };
});
const gaps = rows.filter((r) => r.status !== 'covered');
const mustGaps = gaps.filter((r) => r.priority === 'Must');

const md = [
  '# Traceability matrix: requirements → use cases → acceptance scenarios',
  '',
  `${Object.keys(ucTitles).length} use cases · ${scenarios} Gherkin scenarios · ${rows.length - gaps.length}/${rows.length} requirements covered`,
  '',
  '| Requirement | Priority | Use case(s) | Scenarios | Status |',
  '|---|---|---|---|---|',
  ...rows.map((r) => `| ${r.id} | ${r.priority} | ${r.ucs.join(', ') || '—'} | ${r.sc} | ${r.status === 'covered' ? '✅' : '❌ ' + r.status} |`),
  '',
].join('\n');
writeFileSync(out, md);
console.log(md.split('\n').slice(0, 3).join('\n'));
if (gaps.length) console.log('Gaps: ' + gaps.map((g) => `${g.id} (${g.status})`).join(', '));
process.exit(mustGaps.length ? 1 : 0);
