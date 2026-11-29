#!/usr/bin/env node
// Guards the requirements file on every PR: IDs unique, fields complete, sources traceable,
// "shall" wording, Must share ≤ 60%, every role known. Exits non-zero with a readable report.
import { readFileSync } from 'node:fs';

const spec = JSON.parse(readFileSync('docs/02-requirements/requirements.json', 'utf8'));
const errors = [];
const ids = new Set();
for (const r of spec.requirements) {
  if (!/^REQ-\d{3}$/.test(r.id)) errors.push(`${r.id}: bad id format`);
  if (ids.has(r.id)) errors.push(`${r.id}: duplicate id`);
  ids.add(r.id);
  for (const f of ['epic', 'roles', 'priority', 'source', 'statement', 'acceptance'])
    if (!r[f] || (Array.isArray(r[f]) && !r[f].length)) errors.push(`${r.id}: missing ${f}`);
  if (r.statement && !/\bshall\b/.test(r.statement)) errors.push(`${r.id}: statement must use "shall"`);
  if (!['Must', 'Should', 'Could', "Won't"].includes(r.priority)) errors.push(`${r.id}: bad priority ${r.priority}`);
  for (const role of r.roles ?? []) if (!spec.roles[role]) errors.push(`${r.id}: unknown role ${role}`);
  for (const s of r.source ?? []) if (!/^(F|EXT|Q|REV)-\d{2}$|^(PRV|PAR|OPS)-\d{2}$/.test(s)) errors.push(`${r.id}: untraceable source ${s}`);
}
const must = spec.requirements.filter((r) => r.priority === 'Must').length;
const share = must / spec.requirements.length;
if (share > 0.6) errors.push(`Must share is ${(share * 100).toFixed(0)}% (limit 60%)`);

console.log(`${spec.requirements.length} requirements · ${must} Must (${(share * 100).toFixed(0)}%)`);
if (errors.length) { console.error('✗ ' + errors.join('\n✗ ')); process.exit(1); }
console.log('✓ requirements valid and traceable');
