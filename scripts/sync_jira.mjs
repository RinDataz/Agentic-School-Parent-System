#!/usr/bin/env node
// Requirements-as-code → Jira.
// Reads docs/02-requirements/requirements.json (+ optional user-stories.json) and upserts
// one Epic per capability and one Story per requirement. Idempotent: issues are matched by label
// (epic-E1, REQ-001), so re-running only updates what changed.
//
// Env: JIRA_BASE_URL (https://<site>.atlassian.net), JIRA_EMAIL, JIRA_API_TOKEN, JIRA_PROJECT (e.g. MDR)
// Usage: node scripts/sync_jira.mjs [--dry-run]

import { readFileSync, existsSync } from 'node:fs';

const DRY = process.argv.includes('--dry-run');
const { JIRA_BASE_URL, JIRA_EMAIL, JIRA_API_TOKEN, JIRA_PROJECT = 'MDR' } = process.env;
if (!DRY && !(JIRA_BASE_URL && JIRA_EMAIL && JIRA_API_TOKEN)) {
  console.error('Missing JIRA_BASE_URL / JIRA_EMAIL / JIRA_API_TOKEN (or use --dry-run).');
  process.exit(2);
}

const spec = JSON.parse(readFileSync('docs/02-requirements/requirements.json', 'utf8'));
const storiesPath = 'docs/02-requirements/user-stories.json';
const stories = existsSync(storiesPath) ? JSON.parse(readFileSync(storiesPath, 'utf8')).stories : {};
const PRIORITY = { Must: 'High', Should: 'Medium', Could: 'Low' };

const auth = 'Basic ' + Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64');
async function jira(method, path, body) {
  const res = await fetch(`${JIRA_BASE_URL}${path}`, {
    method,
    headers: { Authorization: auth, Accept: 'application/json', 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status} ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

// Minimal Atlassian Document Format builder.
const p = (text) => ({ type: 'paragraph', content: text ? [{ type: 'text', text }] : [] });
const h = (text) => ({ type: 'heading', attrs: { level: 3 }, content: [{ type: 'text', text }] });
const adf = (...blocks) => ({ type: 'doc', version: 1, content: blocks });

async function findByLabel(label) {
  if (DRY) return null;
  const r = await jira('POST', '/rest/api/3/search/jql', {
    jql: `project = ${JIRA_PROJECT} AND labels = "${label}"`, fields: ['summary'], maxResults: 2,
  });
  return r.issues?.[0]?.key ?? null;
}

async function upsert(label, fields) {
  const key = await findByLabel(label);
  if (DRY) { console.log(`[dry-run] upsert ${label}: ${fields.issuetype.name} "${fields.summary}"`); return `${JIRA_PROJECT}-?`; }
  if (key) { await jira('PUT', `/rest/api/3/issue/${key}`, { fields }); console.log(`updated ${key}  ${label}`); return key; }
  const created = await jira('POST', '/rest/api/3/issue', { fields });
  console.log(`created ${created.key}  ${label}`);
  return created.key;
}

// Guard: the target project must support Epics and Stories (a Jira Software project).
if (!DRY) {
  const proj = await jira('GET', `/rest/api/3/project/${JIRA_PROJECT}`);
  const types = (proj.issueTypes ?? []).map((t) => t.name);
  if (!types.includes('Epic') || !types.includes('Story')) {
    console.log(`::warning::Project ${JIRA_PROJECT} has issue types [${types.join(', ')}], not Epic and Story. Skipping sync. Use a Jira Software (Scrum) project.`);
    process.exit(0);
  }
}

const epics = [...new Set(spec.requirements.map((r) => r.epic))];
const epicKeys = {};
for (const epic of epics) {
  const code = epic.split(' ')[0];
  epicKeys[epic] = await upsert(`epic-${code}`, {
    project: { key: JIRA_PROJECT }, issuetype: { name: 'Epic' }, summary: epic,
    labels: [`epic-${code}`, 'requirements-as-code'],
    description: adf(p(`Capability area from the requirements specification. Synced automatically from ${'docs/02-requirements/requirements.json'}.`)),
  });
}

for (const r of spec.requirements) {
  const s = stories[r.id];
  const summary = `[${r.id}] ${s?.title ?? r.statement.replace(/^The system shall /, '').replace(/\.$/, '')}`.slice(0, 250);
  const roles = r.roles.map((x) => spec.roles[x]).join(', ');
  await upsert(r.id, {
    project: { key: JIRA_PROJECT }, issuetype: { name: 'Story' }, summary,
    parent: DRY ? undefined : { key: epicKeys[r.epic] },
    priority: { name: PRIORITY[r.priority] ?? 'Medium' },
    labels: [r.id, `moscow-${r.priority.toLowerCase()}`, ...r.roles.map((x) => `role-${x.toLowerCase()}`), 'requirements-as-code'],
    description: adf(
      ...(s ? [h('User story'), p(s.story)] : []),
      h('Requirement'), p(r.statement),
      h('Acceptance check'), p(r.acceptance),
      ...(s?.criteria?.length ? [h('Acceptance criteria'), ...s.criteria.map((c) => p(`• ${c}`))] : []),
      h('Traceability'), p(`Roles: ${roles} · Priority: ${r.priority} · Sources: ${r.source.join(', ')}`),
    ),
  });
}
console.log(`Done: ${epics.length} epics, ${spec.requirements.length} stories${DRY ? ' (dry run)' : ''}.`);
