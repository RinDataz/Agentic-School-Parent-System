# Design Specification: Digital Identity, Design System and Screens

**Figma file:** [Madrasati Redesign: Design System & Screens (concept)](https://www.figma.com/design/iAvffw3LszEGSEewQ005UV)
**Tokens in code:** [`design/tokens.css`](../../design/tokens.css) and [`design/tokens.json`](../../design/tokens.json), with the same names as the Figma variables.

> Independent concept. It uses no Ministry of Education logos or marks, and every name and figure is fictional.

## Summary
The identity is built for trust and calm rather than bureaucracy:
- **Indigo** carries authority and formality.
- **Saffron** marks something that needs your attention.
- **Palm green** means all clear.
- **Clay** is for problems.
- **Warm sand** neutrals replace a cold government grey.

Everything is set in **Readex Pro**, a typeface designed for Arabic and Latin together, and every layout is right-to-left first. Fifteen screens cover the parent app, five school roles and the gate. Each screen is built from component instances, and every color, gap and radius is bound to a design token.

## Digital identity
| Element | Decision | Why |
|---|---|---|
| Logo | A school arch inside a house, with a saffron dot for the child | Home and school as one relationship, with the child at the centre |
| Primary | Indigo 600 `#253F96` | Formal and trustworthy, and distinct from government green so it never reads as an official app |
| Attention | Saffron 500 `#E8A33D` | Warm, not alarming. Used for "needs action", never for errors |
| Success / danger / info | Palm `#1E8A5A` · Clay `#C2412D` · Sky `#2A7DB8` | Status colors always carry a text label as well (WCAG 1.4.1) |
| Neutrals | Sand scale `#FAF8F4` → `#17140F` | A warm canvas that's easier on long reading sessions |
| Type | Readex Pro, 12 text styles, including **Easy/Body 20px** and **Easy/Heading 26px** | Arabic-first legibility, plus easy mode for older parents (REQ-033) |

## Design system (Figma)
| Layer | Contents |
|---|---|
| Variables | 37 primitives (hidden from pickers) → 27 semantic color tokens → 14 spacing and radius tokens. Every token is scoped and has web code syntax. |
| Styles | 12 text styles and 2 elevation styles |
| Components | Icon set (18 icons) · Logo · Button (4 styles × 2 states) · Status Badge (6 tones) · Text Field (3 states) · App Header · Tab Bar (4 states) · Inbox Item (4 urgency tones) · Child Card (2 states) · Absence Row · Console Sidebar (4 role variants) · Exception Card (4 tones) · Queue Row |
| Rules | Minimum touch target 48px · forward chevrons point left in RTL · errors are never shown by color alone · every figure that comes from Noor shows "Source: Noor · synced HH:MM" (REQ-040) |

## Screens
| Frame | Screen | Stories | Use cases | Key requirements |
|---|---|---|---|---|
| P1 | Parent home: cross-child inbox and children | OVR-HOME-01, OVR-CHILD-01 | UC-02 | REQ-035, REQ-037, REQ-004, REQ-040 |
| P3 | Submit an absence excuse | ABS-EXCUSE-01 | UC-03 | REQ-008 |
| P4 | Pickup pass (offline, rolling QR, single use) | PCK-PASS-01 | UC-06 | REQ-012, REQ-045 |
| P5 | Formal message thread and meeting request | MSG-THREAD-01, MSG-MEET-01 | UC-07 | REQ-014, REQ-015, REQ-016, REQ-036 |
| P6 | Easy-mode home | OVR-HOME-01 | UC-02 | REQ-033 |
| C1 | Mudira: exceptions dashboard | MUD-DASH-01, CIR-REVIEW-01 | UC-11, UC-09 | REQ-029, REQ-023 (D-18 small-count suppression) |
| C2 | Wakeela: excuse and early-leave queue | ABS-REVIEW-01, PCK-REQUEST-01 | UC-03, UC-06 | REQ-009, REQ-038, REQ-011 |
| C3 | Murshida: counseling case, with shared updates kept apart from private notes | CAS-MANAGE-01 | UC-08 | REQ-026, REQ-047, REQ-034 |
| C4 | Teacher: period attendance and raising concerns | TCH-ATT-01, CAS-RAISE-01 | UC-08 | REQ-027, REQ-025, REQ-040, REQ-023 |
| G1 | Gate: pass verified, ID check, handover | PCK-GATE-01 | UC-06 | REQ-039, REQ-012 |

## Privacy built into the screens
- **Mudira (C1):** sees care counts only. "Fewer than 5" is hidden, and so is the next-smallest count (D-18), so nothing can be worked out by subtraction.
- **Teacher (C4):** sees a "needs care" flag only when the murshida has enabled it, never the reason. She also doesn't see why a planned absence was planned (DEC-73).
- **Murshida (C3):** private notes sit in a separate panel from updates shared with parents. A visibility line spells out who sees what.
- **Gate (G1):** sees only the pass data needed to hand the child over. Every scan goes to the audit log.
- **Excuse attachments (P3):** labelled "visible to the wakeela only".

## Known limits and follow-ups
- **Dark theme:** the semantic layer is ready for it, but the Figma Starter plan allows only one mode per collection. Dark mode needs a paid plan or a duplicated collection.
- **Pages:** the Starter plan caps the file at 3 pages, so all screens sit on the "Screens" page in two sections.
- **Screens not yet drawn:** P2 (all-clear home), FAM delegation, forms, the circumstance declaration and the audit log. Their behaviour is fully specified in the stories, and they are next in the design backlog.
