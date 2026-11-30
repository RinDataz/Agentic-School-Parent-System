# Design Specification v2: Five Main Screens

**Status:** v2, revised on 2026-11-30 after client review. v1 is kept as [design-spec-v1-retired.md](design-spec-v1-retired.md).
**Live prototype:** [rindataz.github.io/Agentic-School-Parent-System](https://rindataz.github.io/Agentic-School-Parent-System/) · source in [`app/`](../../app)

> Independent concept. It uses no Ministry of Education logos or marks, and every name and figure is fictional.

## Direction
- **Simple and easy to skim.** Light surfaces, one accent colour, short lists, and no decorative blocks.
- **Short, neutral copy.** Labels are noun phrases ("تقديم عذر", "طلب استئذان", "سبب الرفض"). There are no explanatory sentences; a screen says what it is and nothing more. A test fails the build if any interface string is longer than 8 words.
- **Calm status.** Status is a small pill with a word (قيد المراجعة، معتمد، مرفوض), never colour alone.

## Review history
| Round | Client feedback | Response |
|---|---|---|
| v1 | "I hate the designs" | Retired. |
| v2 first pass | Editorial, Thmanyah-inspired style with Saudi-dialect copy | Rejected: too informal, too much explanation, read as machine-written. |
| v2 revised | "Simple and nice and easy for the eye to skim. Stop giving too much detail." | Neutral copy, explanatory lines removed, calm visual style. |

## The five screens
| # | Screen | Stories | Acceptance criteria tested |
|---|---|---|---|
| 1 | **Parent home**: "Needs action" list sorted by deadline, children | OVR-HOME-01 | AC-H1 to AC-H5 |
| 2 | **Submit excuse** for an absence or a late arrival: reason, notes, attachment, status, withdraw | ABS-EXCUSE-01 | AC-H1, AC-H2, AC-H4, AC-H5, AC-U1, AC-U2 |
| 3 | **Early pickup and pass**: request, in review, pass with a rotating code, pass held by another collector, cancel | PCK-REQUEST-01, PCK-PASS-01 | AC-H1, AC-H2, AC-H4, AC-H5, AC-U1 |
| 4 | **Messages and meeting**: threads marked shared or private, reply, meeting slots, decline with reason | MSG-THREAD-01, MSG-MEET-01 | AC-H1, AC-H3, AC-H4, AC-U1 |
| 5 | **School console, wakeela queue**: excuses and pickups, accept or approve, reject with a required reason, completed list | ABS-REVIEW-01, PCK-REQUEST-01 | AC-H1 to AC-H3, AC-H5, AC-U1 |

The parent app and the console share one state. In side-by-side view, an excuse sent from the phone appears in the console, and the decision reaches the phone straight away (and across browser tabs).

## Tokens
| Token | Value | Use |
|---|---|---|
| `--bg` / `--card` / `--line` | `#F5F6F4` / `#FFFFFF` / `#E6E8E4` | Page, surfaces, dividers |
| `--ink` / `--muted` | `#1B1F1D` / `#6A716D` | Text / secondary text |
| `--accent` | `#0F6B5C` | Primary actions, selected state, active tab |
| `--ok` / `--wait` / `--warn` | `#157347` / `#8A5A00` / `#B42318` | Status pills (each with a soft background) |
| Type | IBM Plex Sans Arabic 400/500/700 | Open source (OFL), self-hosted. Page titles are 22px; body text is 15px. |

## Figma
Not updated for v2, at the client's request. The code is the source of truth.

## Out of scope for v2
Easy mode (REQ-033), offline states, delegation, the murshida, teacher and mudira consoles, and the gate. They remain specified in the stories and the v1 frames.
