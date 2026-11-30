# Agentic School–Parent System

**A Madrasati redesign, delivered end to end by a team of AI agents with a human approving every stage.**

> Independent concept project. It is not affiliated with, endorsed by or connected to the Saudi Ministry of Education.
> Madrasati, Noor and Tawakkalna are referenced only to describe today's experience. All data in this repo is fictional.

## The problem
Parents of children in Saudi government schools juggle Noor, Madrasati, Tawakkalna and WhatsApp or Telegram groups, and routine tasks still end in a school visit.
Schools have the mirror-image problem: teachers and the murshida (student counselor) have no formal, recorded way to reach a parent quickly.
Vulnerable students can even lose government support because a paper form carried home by a child never came back.
[Read the discovery brief →](docs/01-discovery/discovery-brief.md)

## The solution
- **Parent app** (mobile, Arabic-first): every child's status on one screen, absence excuses, early-pickup passes, school forms, confidential circumstance declarations, and formal messages with read receipts.
- **School console:** separate views for the **teacher** (classes, concerns, forms), the **wakeel shuoon al-tullab** (excuses, early-leave approvals), the **murshida** (counseling cases, confidential circumstance declarations), the **mudir** (exceptions dashboard, overrides, audit log) and the **gate attendant** (pickup pass verification).

## How it was built: an agentic delivery pipeline
| Stage | Agent | Tools | Output | Gate |
|---|---|---|---|---|
| 1 Discovery | `discovery-analyst` | Web research, Google Drive | [Discovery brief](docs/01-discovery/discovery-brief.md) | ✅ |
| 2 Requirements | `requirements-engineer` | Google Drive, Jira | [48 requirements](docs/02-requirements/requirements.md), [independently reviewed](docs/02-requirements/gate2-review.md) | ✅ |
| 3 Use cases & stories | `use-case-writer` ×3, story writers ×3, `review-board` | Confluence, Jira | [11 use cases, 70 scenarios](docs/03-use-cases/README.md), [35 user stories, 343 acceptance criteria](docs/03-use-cases/user-stories/README.md), [66 logged decisions](docs/03-use-cases/decision-log.md) | ✅ |
| 4 Design | `ux-designer`, `review-board` | Figma, code | [v2: five main screens, Saudi-dialect Arabic](docs/04-design/design-spec.md) ([v1 retired](docs/04-design/design-spec-v1-retired.md)) | 🔁 |
| 5 Prototype | `prototype-engineer` | GitHub Pages | [Live bilingual prototype](https://rindataz.github.io/Agentic-School-Parent-System/) · [demo script](docs/05-prototype/README.md) | ⏳ |
| 6 Testing | `qa-engineer` | Playwright, GitHub Actions | [32 browser tests mapped to story ACs](tests/e2e) | ⏳ |

Every artifact carries traceable IDs, so you can follow any line of code back to an interview:
finding `F-04` → requirement `REQ-022` → use case → Figma frame → code → test.
Gate decisions are recorded in the [gate log](docs/gates.md). Between gates, a standing **review board** agent sense-checks every artifact, resolves conflicts and open questions under delegated authority, and records each call in the [decision log](docs/03-use-cases/decision-log.md). Only facts that need real-world confirmation are escalated.

## Automation
| Workflow | Trigger | What it does |
|---|---|---|
| Quality gate | Every PR and push | Validates requirements (unique IDs, "shall" wording, evidence traceability, Must share at or below 60%) and checks that every requirement has a use case and an acceptance scenario |
| Sync requirements to Jira | Requirements change on `main` | Upserts one epic per capability and one story per requirement, matched by label (no duplicates) |
| Publish docs to Confluence | Any `docs/` change on `main` | Mirrors every project document into the Confluence space, and skips unchanged pages using a content hash |
| Prototype | Changes to `app/` or `tests/` | Runs the Playwright suite on desktop and phone, writes a story → AC → result table to the run summary, then deploys `app/` to GitHub Pages |

## Repo map
```
docs/        stage outputs (discovery → testing) and the gate log
pipeline/    stage definitions
agents/      agent definitions for each stage
skills/      reusable skills the agents load
scripts/     automation (document rendering, traceability)
design/      design tokens exported from Figma (CSS + JSON)
app/         the bilingual prototype (vanilla HTML/CSS/JS, GitHub Pages)
tests/e2e/   Playwright tests named by story and acceptance criterion
```
