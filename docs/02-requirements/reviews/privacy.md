# Privacy & Compliance Review: Stage 2 Requirements

*Independent reviewer. Not legal advice. Items marked "verify" need checking against the official SDAIA text.*

## 1. Verdict: block until the three blockers are fixed, then approve with changes

REQ-023 tiers circumstance data sensibly. Beyond that, privacy appears only as one untestable NFR, REQ-034 ("following PDPL principles"). The three riskiest flows are under-specified: the special-circumstance declaration, caregiver delegation and the gate pickup pass. There are no requirements at all for consent, retention, data-subject rights, read-access logging or custody conflicts. The prototype uses fictional data, but these requirements drive design and tests. Fix PRV-01 to PRV-03 and add M-01 to M-04, then approve.

## 2. Findings

| ID | Sev | REQs | Issue | Proposed change |
|---|---|---|---|---|
| PRV-01 | Blocker | 022, 023, 019, 021 | There is no consent or notice for the declaration. Its documents may hold health data, which the PDPL treats as sensitive. Small counts let the mudir re-identify a child ("1 orphan in 4B"). The teacher's flag is stigmatising even when there's nothing for them to act on. Built on generic forms, the non-responder lists leak who was asked. | REQ-023: "...the mudir sees school-level counts, hidden below 5. A teacher sees the flag only when the murshida enables it for that teacher, with an action." REQ-022: "...a dedicated flow, separate from REQ-019, with a purpose notice and explicit, withdrawable guardian consent." |
| PRV-02 | Blocker | 002, 003, 011 | There is no caregiver identity check (Q-04 is open), no minimum age, no custody check, and no definition of "view". Revocation is only a Should. | Make REQ-003 a Must. REQ-002: "...the caregiver must be an adult verified via (simulated) Nafath. 'View' covers attendance, timetable and pickups only. The school can suspend a delegation. The other guardian is notified." |
| PRV-03 | Blocker | 012 | A static code with a QR can be screenshotted, forwarded or replayed. The gate can't tell who is holding it. | Make REQ-012 a Must: "a signed, single-use token bound to the child and the named collector, valid only in the approved window (at most 60 min). The gate shows the collector's name and ID for staff to check. Re-scans are rejected and logged." |
| PRV-04 | Major | 014, 018 | Escalation sends the message content to "the second guardian", who may be estranged or court-restricted. | REQ-018: "...only to a guardian without restrictions (M-02), with the text 'Please contact the school', never the message body." |
| PRV-05 | Major | 025, 026, 029 | It's undefined who can read counseling cases (the raising teacher? the mudir, through the dashboard link?). There is no split between internal notes and shared updates. | Add: "Only the assigned murshida reads a case. The raising teacher sees status only. The mudir sees counts, with a logged break-glass action. Only shared updates reach the parent." |
| PRV-06 | Major | 008, 010, 019 | Medical reports and other documents have no access or retention rules. File-upload fields in REQ-019 let any staff member collect anything. REQ-010 may expose the reason on the roster. | Add: "Attachments are encrypted and viewable only by the processing role, with no bulk download. Upload fields need the mudir's approval and a stated purpose. The roster shows 'Planned absence' only." |
| PRV-07 | Major | 017 | Only contact is logged. Nobody's views of sensitive records, delegations or pass scans are logged. | Widen REQ-017 to cover reads of circumstance, case and attachment records, delegations, pass issue and scan, and role changes. Restrict who can view the log. |
| PRV-08 | Minor | 029, 030 | Per-parent read rates and response times amount to profiling parents. | Show aggregates and medians only. Disclose read receipts in the privacy notice. |
| PRV-09 | Minor | 034, 031 | REQ-034 can't be tested. Access isn't removed when staff leave. | Name the access rules per role, including CG. Revoke access within 24 hours of a role change. |

## 3. Missing requirements

**M-01 Notice and consent (Must).** The system shall show guardians an Arabic-first privacy notice before first use. It shall record consent (with time and version) for consent-based purposes and allow withdrawal.
*Check:* a declaration is blocked until consent is given. A withdrawal is logged and stops processing.

**M-02 Guardian and custody record (Must).** The system shall hold the verified guardians per child, plus school-entered restriction flags (no contact, no pickup). It shall enforce them in messaging, escalation, delegation and pickup.
*Check:* a guardian flagged "no pickup" can't request a pickup or appear on a pass, and the attempt is logged.

**M-03 Retention (Must).** The system shall delete or anonymise each data category (attachments, declarations, cases, messages, logs, passes) when its configured period ends.
*Check:* with a mock clock, an excuse attachment is purged N days after its decision, and the purge is logged.

**M-04 Data-subject requests (Should).** The system shall let a guardian request access to, a copy of, or correction of their own and their child's data. It shall track each request against a 30-day deadline.
*Check:* the request shows a due date, and an export can be generated.

**M-05 Fictional data (Must).** The prototype shall hold no real ID numbers, photos or medical documents.
*Check:* a seed-data review finds no real identifiers.

## Sources

- HSF Kramer (sensitive data includes health and needs explicit consent; 30-day response to rights requests; 72-hour breach notice): https://www.hsfkramer.com/it/insights/2023-11/saudi-arabias-personal-data-protection-law-%E2%80%93-what-you-need-to-know
- Bird & Bird (verified-guardian consent, Implementing Regulations Art. 13; child-appropriate notice, Art. 4): https://childreninthedigitalworld.twobirds.com/home/saudi-arabia
- Verify whether family or financial circumstance data counts as "sensitive" under the PDPL. Until confirmed, treat it as sensitive.
