# Design Specification v2: Five Main Screens

**Status:** v2 replaces v1. The client rejected v1 at the Gate 4 review, and its spec is kept as [design-spec-v1-retired.md](design-spec-v1-retired.md).
**Live prototype:** [rindataz.github.io/Agentic-School-Parent-System](https://rindataz.github.io/Agentic-School-Parent-System/) · source in [`app/`](../../app)

> Independent concept. It uses no Ministry of Education logos or marks, and every name and figure is fictional.

## What changed and why
| Client feedback on v1 | v2 response |
|---|---|
| "I hate the designs" | Editorial direction inspired by Thmanyah (ثمانية): a warm paper background, near-black ink, big bold Arabic headlines, one black block per screen, and colour used only to point at the thing that needs you. No Thmanyah logo, name or typeface is used. |
| "The Arabic is trashy. Use Saudi dialect." | Every parent-facing line has been rewritten in everyday Saudi Arabic, addressed to the mother in the feminine (ارفعي العذر، وش يساعدها، لين ٥ ميقا). A test fails the build if formal boilerplate such as يرجى or نفيدكم comes back. |
| "Don't build an entire design system" | One CSS file with 20 tokens and a handful of patterns, and no component library. Effort went into the screens. |
| "Big five screens that you can do well" | Five screens, each fully working, in Arabic and English. |
| "Be very conscious of users" | See the user principles below. Each one comes from the discovery interviews. |

## User principles
1. **Answer "does anything need me?" in one glance.** The home screen leads with a count ("عندك ٣ أشياء تحتاجك") or an all-clear, not with menus.
2. **One question per screen, in her words.** The excuse screen asks «ليش غابت لمى؟». It doesn't say "Absence excuse submission form".
3. **Say who will see it.** Every screen that shares something names the audience: "You and Khalid can see this", "Only the deputy and the principal can see the report", "Counseling message, only you can see it".
4. **Say what happens next.** After every action there's a line on timing and who acts next ("You'll hear back within one school day").
5. **Never punish a mistake.** A wrong file keeps the reason and note. A missing reason moves focus to the right place. A rejection always comes with the school's reason.
6. **Large and calm.** Touch targets are at least 48px, the base text is 16px, and status is never shown by colour alone.

## The five screens
| # | Screen | Stories | Acceptance criteria tested |
|---|---|---|---|
| 1 | **Parent home**: what needs you across all children, sorted by deadline; children cards | OVR-HOME-01 | AC-H1 to AC-H5 |
| 2 | **Absence excuse**: reason, note, report, privacy line, sent and status screens, withdraw | ABS-EXCUSE-01 | AC-H1, AC-H2, AC-H4, AC-U1, AC-U2 |
| 3 | **Early pickup and pass**: request, pending, live pass with a code that changes every 30 seconds, pass for another collector, cancel | PCK-REQUEST-01, PCK-PASS-01 | AC-H1, AC-H2, AC-H4, AC-H5, AC-U1 |
| 4 | **Messages and meeting**: threads with their audience, office hours, reply, meeting slots, decline with reason | MSG-THREAD-01, MSG-MEET-01 | AC-H1, AC-H3, AC-H4, AC-U1 |
| 5 | **School console, wakeela queue**: excuses and pickups with evidence, accept or approve, reject with a required reason, decisions log | ABS-REVIEW-01, PCK-REQUEST-01 | AC-H1 to AC-H3, AC-H5, AC-U1 |

The parent app and the console share one state. In **Side by side** view, an excuse sent on the phone appears in the console, and the deputy's decision reaches the phone straight away (and across browser tabs).

## Tokens
| Token | Value | Use |
|---|---|---|
| `--paper` | `#F4F0E8` | Page background |
| `--card` / `--soft` | `#FFFFFF` / `#EAE5DA` | Cards / quiet blocks |
| `--ink` / `--muted` | `#121212` / `#6B675F` | Text, primary buttons / secondary text |
| `--black` | `#0E0E0E` | The one hero block per screen, the pickup pass |
| `--coral` | `#FF5A36` | "Needs you" markers, new items |
| `--yellow` | `#FFD43B` | The single most important action on a screen |
| `--green` | `#0B8A5F` | All clear, accepted |
| Type | IBM Plex Sans Arabic 400/500/700 | Open-source (OFL) and self-hosted, so there's no font API. Headlines are 26–32px Bold with tight leading. |

Thmanyah's own typeface may be used free of charge but may not be hosted or redistributed, so the public prototype uses IBM Plex Sans Arabic. Designers can switch to the Thmanyah typeface locally in Figma.

## Figma
The Figma file keeps the v1 work, archived. The Figma Starter plan's MCP call limit was reached before v2 could be drawn, so v2 was built straight in code. It will be redrawn in the same Figma file once the limit resets. The code is the source of truth for v2.

## Out of scope for v2
Easy mode (REQ-033), offline states, delegation, the murshida, teacher and mudira consoles, and the gate. They stay specified in the stories and the v1 frames.
