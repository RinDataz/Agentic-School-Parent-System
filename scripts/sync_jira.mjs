#!/usr/bin/env node
// Requirements-as-code → Jira.
// Reads the story specifications (docs/03-use-cases/stories/E*.json) and upserts
// one Epic per specification and one Story per user story ID. Idempotent: issues are matched by label
// (epic-E1, FAM-ONBOARD-01), so re-running only updates what changed.
//
// Env: JIRA_BASE_URL (https://<site>.atlassian.net), JIRA_EMAIL, JIRA_API_TOKEN, JIRA_PROJECT (e.g. MDR)
// Usage: node scripts/sync_jira.mjs [--dry-run]

import { readFileSync, existsSync, readdirSync } from 'node:fs';

const DRY = process.argv.includes('--dry-run');
const { JIRA_BASE_URL, JIRA_EMAIL, JIRA_API_TOKEN, JIRA_PROJECT = 'MDR' } = process.env;
if (!DRY && !(JIRA_BASE_URL && JIRA_EMAIL && JIRA_API_TOKEN)) {
  console.error('Missing JIRA_BASE_URL / JIRA_EMAIL / JIRA_API_TOKEN (or use --dry-run).');
  process.exit(2);
}

const spec = JSON.parse(readFileSync('docs/02-requirements/requirements.json', 'utf8'));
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

// Resolve issue types from the project: Epic is required; Story preferred, then Task or Feature.
let STORY_TYPE = 'Story';
if (!DRY) {
  const proj = await jira('GET', `/rest/api/3/project/${JIRA_PROJECT}`);
  const types = (proj.issueTypes ?? []).map((t) => t.name);
  STORY_TYPE = ['Story', 'Task', 'Feature'].find((t) => types.includes(t));
  if (!types.includes('Epic') || !STORY_TYPE) {
    console.log(`::warning::Project ${JIRA_PROJECT} (${proj.projectTypeKey}) has issue types [${types.join(', ')}]. ` +
      'A Jira Software project (Scrum or Kanban) is needed for epics and stories. Skipping sync.');
    process.exit(0);
  }
  console.log(`Project ${JIRA_PROJECT}: epics + ${STORY_TYPE} issues`);
}

// Story specs (house template) are the backlog source. Each spec file is one epic.
const specDir = 'docs/03-use-cases/stories';
const specs = readdirSync(specDir).filter((f) => /^E\d+\.json$/.test(f))
  .sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)))
  .map((f) => JSON.parse(readFileSync(`${specDir}/${f}`, 'utf8')));
const bullets = (xs) => xs.map((x) => p(`• ${x}`));
let nStories = 0;
for (const spec of specs) {
  const epicKey = await upsert(`epic-${spec.epic}`, {
    project: { key: JIRA_PROJECT }, issuetype: { name: 'Epic' }, summary: `${spec.epic} · ${spec.epicName}`,
    labels: [`epic-${spec.epic}`, 'requirements-as-code'],
    description: adf(h('Purpose'), p(spec.purpose), h('Rationale'), p(spec.rationale)),
  });
  for (const s of spec.stories) {
    nStories++;
    await upsert(s.id, {
      project: { key: JIRA_PROJECT }, issuetype: { name: STORY_TYPE }, summary: `[${s.id}] ${s.title}`,
      parent: DRY ? undefined : { key: epicKey },
      priority: { name: PRIORITY[s.priority] ?? 'Medium' },
      labels: [s.id, ...s.covers, `moscow-${s.priority.toLowerCase()}`, 'requirements-as-code'],
      description: adf(
        h('User Story'), p(s.userStory), h('Description'), p(s.description),
        h('Roles'), p(s.roles.join(', ')), h('Preconditions'), ...bullets(s.preconditions),
        h('Steps'), ...s.steps.map((x, i) => p(`${i + 1}. ${x}`)), h('Post Conditions'), ...bullets(s.postConditions),
        h('Acceptance Criteria'), ...s.acceptanceCriteria.map((a) => p(`${a.id}: ${a.text}`)),
        h('Traceability'), p(`Requirements: ${s.covers.join(', ')} · Use cases: ${s.useCases.join(', ')}`),
        ...(s.openQuestions.length ? [h('Open Questions'), ...bullets(s.openQuestions)] : []),
        ...(s.dataGaps.length ? [h('Data Gaps'), ...bullets(s.dataGaps)] : []),
      ),
    });
  }
}
console.log(`Done: ${specs.length} epics, ${nStories} stories${DRY ? ' (dry run)' : ''}.`);
