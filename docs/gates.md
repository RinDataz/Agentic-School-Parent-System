# Gate log

Every stage ends with a human decision. The log records who approved what, when, and with which scope changes.

| Gate | Stage | Decision | Date | Notes |
|---|---|---|---|---|
| 1 | Discovery | ✅ Approved | 2026-11-29 | Scope: parent app **plus a detailed school console** with teacher, murshida and mudir views. Student app out of scope (stretch goal). Government schools only. |
| 2 | Requirements | ✅ Approved (option A) | 2026-11-29 | Three independent reviewer agents raised 29 findings (6 blockers). All proposed changes accepted: v1.1 has 48 requirements, 28 Must (58%). Added wakeel and gate roles, a second guardian, consent, a secure pickup pass and Noor as system of record. 4 facts flagged for verification (V-01–V-04). |
| 3 | Use cases | ✅ Approved | 2026-11-29 | D-01 option A: threads are shared by default, and only the murshida may address a counseling message to one guardian. Defaults D-02 to D-25 accepted as written. User stories reformatted to the house template: 35 stories in 10 epic specifications. |
| 4 | Design | 🔁 v1 rejected → v2 built | 2026-11-30 | v1 (indigo design system, 10 Figma screens) rejected by the client: wrong feel, Arabic too formal. v2 is an editorial, Thmanyah-inspired direction with Saudi-dialect Arabic, a minimal token set and five main screens, built in code because the Figma MCP limit was reached. Awaiting client review. |
| 5 | Prototype | ⏳ Pending | 2026-11-30 | Bilingual (AR/EN) clickable prototype on GitHub Pages: parent app + wakeela console sharing live state. 32 Playwright tests mapped to 7 stories and 28 acceptance criteria, all passing. |
| 6 | Testing & results | | | |
