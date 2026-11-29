# UC-09 Declare a special circumstance confidentially
| | |
|---|---|
| Primary actor | Noura (PAR, primary guardian of Lama) |
| Supporting actors | Ms. Maha (MUR, murshida, sole reader of details); Ms. Hessa (TCH, may receive a 'needs care' flag); Ms. Nouf (MUD, sees school-level counts only); Khalid (PAR, co-guardian); Ms. Latifa (WKL) and Sara (CG), who see nothing |
| Level | User goal |
| Trigger | Ms. Maha opens the 2026–27 circumstances declaration window (01 Dec to 17 Dec 2026) and the guardians of Al-Yasmeen receive an Action notification "Confidential declaration: open until 17 Dec". |
| Preconditions | 1. Noura is signed in (simulated national sign-on) and has accepted the general privacy notice (REQ-041). 2. Noura is a linked guardian of Lama with no restriction flag. 3. The declaration window for Al-Yasmeen is open. |
| Success guarantee | Lama's declaration is stored with Noura's consent (time and notice version); its details are visible only in Ms. Maha's console; Ms. Maha has verified it and recorded the support provided with dates; Ms. Hessa sees a 'needs care' flag only because Ms. Maha enabled it for her, never the reason; Ms. Nouf sees only counts of 5 or more; every read is in the audit log. |
| Covers | REQ-022, REQ-023, REQ-024 |

## Stakeholders & interests
- **Noura (guardian):** wants Lama to receive the support she is entitled to without a paper form carried by the child, and without teachers or other parents learning the family's situation.
- **Khalid (co-guardian):** wants to know a declaration exists for his daughter.
- **Lama (student, not a user):** must not be stigmatised; only staff who can act should know anything, and no one but the murshida should know why.
- **Ms. Maha (murshida):** wants all declarations digitally, before the deadline, with documents attached, so no entitlement is missed; wants to choose which teacher, if any, gets a flag.
- **Ms. Hessa (teacher):** wants to know a student needs gentle handling when that is actionable, and nothing more.
- **Ms. Nouf (mudira):** wants to know the school's overall care load for planning, without being able to identify a child.
- **The school as data controller:** must follow PDPL need-to-know and consent principles (V-04 still open: whether this data is "sensitive" under PDPL).

## Main success scenario
1. Monday 07 Dec 2026, 20:10. Noura taps the notification and opens **Lama · Confidential declaration**.
2. The system shows the declaration on its own screen, separate from general forms, with the purpose notice (version CIR-1.0): who will see it (the murshida only), what it is used for (identifying entitlement to school support), how long it is kept (until 30 days after the end of the academic year), and how to withdraw consent.
3. Noura selects the category **Parent working away from home for extended periods**, writes "Lama's father travels for work about 20 days a month since Oct 2026", and attaches "employer-letter.pdf" (210 KB) in the field labelled "Purpose: confirms the circumstance for support eligibility".
4. The system shows the consent checkbox "I agree that the murshida may process this information for the stated purpose. I can withdraw at any time." with **Submit** disabled until it is ticked.
5. Noura ticks the consent box and taps **Submit**.
6. The system stores declaration **D-2026-0042** with status **Submitted**, records consent "Noura · 07 Dec 2026 20:14 · notice CIR-1.0", shows Noura "Submitted · only the murshida can see this", and places it in Ms. Maha's console only.
7. Tuesday 08 Dec 2026, 08:05. Ms. Maha opens D-2026-0042 in **Declarations**.
8. The system shows the category, text and attachment, and writes the audit entries "Declaration D-2026-0042 read by Ms. Maha 08:05" and "Attachment read by Ms. Maha 08:06".
9. Ms. Maha marks it **Verified** and adds the support entries "13 Dec 2026 – Weekly check-in, Sundays" and "13 Dec 2026 – Place in after-school homework club".
10. The system shows status "Verified · 08 Dec 2026 08:12 · Ms. Maha" with both dated support entries, and Noura's app updates to "Verified".
11. Ms. Maha opens **Care flags**, enables the 'needs care' flag for Lama for Ms. Hessa only, and leaves all other teachers unselected.
12. The system shows a 'needs care' marker beside Lama's name in Ms. Hessa's class 5/2 list, with the tooltip "Please contact the murshida for guidance", and no category, text or attachment. No other teacher sees a flag.
13. Thursday 17 Dec 2026, after the window closes, Ms. Nouf opens **Care overview** in the mudir console.
14. The system shows school-level counts per category, e.g. "Low income: 9 · Orphan: 6 · Parent working away: <5 · Parent deployed at the border: <5", with no names, classes or grades.

## Extensions
- 2a. *The declaration campaign has ended:* the declaration stays available all year; a declaration submitted after 17 Dec 2026 reaches the murshida's queue as usual. The campaign window only drives the notification and one reminder (DEC-82).
- 3a. *Noura tries to attach a 12 MB file:* the system rejects it with "Attach a PDF, JPG or PNG up to 5 MB".
- 5a. *Noura taps Submit without ticking consent:* the button is disabled; if forced through the API, the system rejects the request with "Consent required" and stores nothing.
- 6a. *Khalid opens Lama's profile:* he sees "Confidential declaration submitted by Noura · 07 Dec 2026 · Verified" but not the category, text or attachment, and cannot withdraw it. *(D-17; DEC-84: Khalid may also submit a declaration of his own, which Noura then sees as existence and status only.)*
- 6b. *Ms. Latifa (WKL), Sara (CG) or Umm Saad (GATE) look up Lama:* no declaration, status or flag is shown.
- 9a. *The attachment does not match the circumstance:* Ms. Maha marks the declaration **Needs information** with the message "Please attach a letter dated within the last 3 months". Noura sees the request and can resubmit; status history keeps both entries with dates.
- 11a. *Ms. Maha enables no flag:* Ms. Hessa and every other teacher see no marker for Lama.
- 11b. *Ms. Maha later disables the flag for Ms. Hessa:* the marker disappears from Ms. Hessa's view at the next screen refresh, and the change is logged.
- 12a. *Ms. Hessa requests the declaration URL directly:* the system returns "Restricted to the murshida" and logs the attempt with her name and time.
- 14a. *Exactly one category is below 5 and the school total is shown:* the system also suppresses the next-smallest category to "<5" so the hidden value cannot be derived by subtraction.
- 14b. *Ms. Nouf requests the list of declared students or one declaration:* the system refuses with "Circumstance details are restricted to the murshida" and logs the attempt.
- W1. *Noura withdraws consent on 05 Jan 2027:* she taps **Withdraw consent** and confirms. The system sets D-2026-0042 to **Withdrawn**, stops processing (no new support entries can be added), removes Ms. Hessa's 'needs care' flag, notifies Ms. Maha "Consent withdrawn for D-2026-0042", excludes it from Ms. Nouf's counts, and logs "Consent withdrawn by Noura · 05 Jan 2027 18:30". Existing records are then kept only as long as required and purged by the retention job (UC-11).

## Business rules
- BR-1 The circumstances declaration is a dedicated flow, never built as or listed among general forms, and available all year (REQ-022, DEC-82). Categories: orphan, parent deployed at the border, low income, parent working away from home for extended periods, and other (description required, DEC-83).
- BR-2 A declaration cannot be submitted without the purpose notice being displayed and explicit consent being ticked; consent is stored with guardian, time and notice version (REQ-022).
- BR-3 Withdrawing consent stops all further processing immediately and is logged (REQ-022).
- BR-4 Category, free text and attachments are visible only to the murshida (and an active deputy murshida during cover, UC-08) (REQ-023).
- BR-5 The mudir sees school-level counts per category only; any count from 1 to 4 is shown as "<5", with complementary suppression so a hidden count can't be derived (REQ-023).
- BR-6 A teacher sees a 'needs care' marker only for students the murshida has flagged for that specific teacher, and never the reason, category or documents (REQ-023).
- BR-7 Verification has the statuses Submitted, Needs information, Verified, Withdrawn; each change and each support entry carries a date and the murshida's name (REQ-024).
- BR-8 Attachments: PDF, JPG or PNG, maximum 5 MB, with the field's purpose stated beside it (REQ-022).

## UI notes for design (Stage 4)
- Parent app: **Confidential declaration** screen, visually distinct from Forms (lock icon, own entry point in the child profile), with the purpose notice expanded before the fields and a sticky disabled Submit until consent is ticked.
- Parent app: status states Submitted, Needs information, Verified, Withdrawn, and a **Withdraw consent** confirmation sheet explaining what stops.
- Murshida console: **Declarations** queue (filter by status and category), **Declaration detail** with Verify / Needs information actions and a dated support log, and **Care flags** with a per-teacher picker.
- Teacher console: the 'needs care' marker as a small neutral icon (not red, no text label in the list) with a tooltip pointing to the murshida.
- Mudir console: **Care overview** tile showing counts and "<5" chips, with a footnote "Counts below 5 are hidden to protect students".
- RTL: the consent checkbox sits on the right of its label in Arabic; the notice is written Arabic-first in short sentences, with the English version on toggle.
