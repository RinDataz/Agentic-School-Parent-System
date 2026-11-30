# Madrasati Redesign: Requirements Specification

*Stage 2 of 6 · Version 1.1 · ✅ Approved at Gate 2 (all reviewer
changes accepted) · Independent concept, not affiliated with the
Ministry of Education.*

## Summary: 48 requirements across a parent app and three school consoles

The discovery brief (approved at Gate 1) found that parents' tasks are
scattered across platforms and still end in school visits, and that the
school has no formal, recorded way to reach parents. These requirements
answer both sides with one system: a parent mobile app, and a school
console with a dedicated view for the teacher, the murshida (student
counselor) and the mudir (principal).

Priority split: **28 Must** (58%), 20 Should. Every requirement traces
to a discovery finding (F-##) or an external source (EXT-##), and each
has a pass/fail acceptance check that the Stage 6 automated tests will
prove.

## Scope decisions from Gate 1

- **In:** Parent mobile app
- **In:** Teacher console
- **In:** Murshida (student counselor) console
- **In:** Mudir (principal) console
- **In:** Government (public) schools
- **Out:** Student app (stretch goal)
- **Out:** Private schools
- **Out:** Real integration with Noor, Madrasati or Nafath (simulated
  with mock services)

## Who uses the system

| Code | Role                                                         | Requirements involving the role |
|------|--------------------------------------------------------------|---------------------------------|
| PAR  | Parent / guardian (wali al-amr)                              | 30                              |
| CG   | Delegated caregiver (e.g. older sibling)                     | 4                               |
| TCH  | Teacher                                                      | 15                              |
| MUR  | Murshida / murshid (student counselor)                       | 15                              |
| MUD  | Mudir (principal)                                            | 17                              |
| WKL  | Wakeel shuoon al-tullab (vice-principal for student affairs) | 7                               |
| GATE | Gate attendant                                               | 2                               |

## Capabilities at a glance

| Epic                           | Requirements | Must | Primary roles           |
|--------------------------------|--------------|------|-------------------------|
| E1 Access & family             | 4            | 4    | CG, PAR                 |
| E2 Child overview              | 7            | 4    | MUD, PAR, TCH, WKL      |
| E3 Absences & excuses          | 4            | 3    | MUD, PAR, WKL           |
| E4 Pickups & visits            | 5            | 3    | CG, GATE, PAR, WKL      |
| E5 Formal messaging & meetings | 7            | 2    | MUD, MUR, PAR, TCH, WKL |
| E6 Forms & surveys             | 3            | 2    | MUD, MUR, PAR, TCH      |
| E7 Special circumstances       | 3            | 2    | MUD, MUR, PAR, TCH      |
| E8 Behaviour & counseling      | 3            | 2    | MUR, PAR, TCH           |
| E9 Teacher console             | 2            | 0    | TCH                     |
| E10 Mudir console              | 3            | 1    | MUD                     |
| NFR Language & accessibility   | 2            | 1    | MUD, MUR, PAR, TCH      |
| NFR Privacy & security         | 4            | 3    | MUD, MUR, PAR, TCH, WKL |
| NFR Performance                | 1            | 1    | PAR                     |

## E1 Access & family

| ID      | Priority | Requirement                                                                                                                                                                                                                                                                          | Acceptance check                                                                                                                                                                      | Source               |
|---------|----------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------|
| REQ-001 | Must     | The system shall let a parent sign in once (simulated national single sign-on) and see all of their children enrolled in government schools under one account.                                                                                                                       | After sign-in, a parent with 3 children sees 3 child cards without any further login.                                                                                                 | F-01, EXT-03         |
| REQ-002 | Must     | The system shall let a parent delegate an adult caregiver, verified through the (simulated) national single sign-on, for a chosen child, a defined permission ('pickup', or 'view' = attendance, timetable and pickups only) and a time window, and shall notify the other guardian. | An unverified or under-18 caregiver can't be added. A verified caregiver with pickup permission for today can book a pickup, is refused tomorrow, and the other guardian is notified. | F-06, PRV-02, PAR-05 |
| REQ-003 | Must     | The system shall let a parent revoke a delegation at any time, and shall log who granted and revoked it.                                                                                                                                                                             | A revoked caregiver loses access immediately, and the audit log shows the grant and the revocation.                                                                                   | F-06, PRV-02, PAR-05 |
| REQ-036 | Must     | The system shall link two or more guardians to each child, each with their own sign-in, shared message threads and an individual read status.                                                                                                                                        | The mother and the father both see a teacher's message, and staff see two separate read times.                                                                                        | PAR-01               |

## E2 Child overview

| ID      | Priority | Requirement                                                                                                                                                     | Acceptance check                                                                             | Source     |
|---------|----------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------|------------|
| REQ-004 | Must     | The system shall show, for each child on one screen, today's attendance, unexcused absences this term, the latest grades, and assignments due this week.        | The child summary shows all four sections from mock data, with no navigation to another app. | F-01, F-08 |
| REQ-005 | Should   | The system shall show a child's grades per subject, with the teacher's comment when one exists.                                                                 | The grades view lists every subject and shows a teacher comment where the data has one.      | F-01       |
| REQ-006 | Must     | The system shall list each absence and late arrival with its date, its periods or arrival time, and its excuse status (unexcused, excuse submitted, excused, rejected).                          | The attendance list shows a status badge for each absence and late arrival.                                      | F-02       |
| REQ-007 | Should   | The system shall show the child's weekly timetable and the school calendar (exams, holidays, events).                                                           | The timetable shows 5 days, and the calendar shows upcoming exam dates.                      | F-01       |
| REQ-037 | Must     | The system shall show a cross-child home inbox of items needing parent action, sorted by deadline, with an 'all clear' state.                                   | A parent of 3 children in 2 schools sees all pending items on one screen, or 'All clear'.    | PAR-03     |
| REQ-040 | Must     | The system shall treat Noor as the system of record for attendance and grades (mocked in the prototype) and show the source and last sync time on every figure. | No attendance or grade figure appears without a 'Source: Noor · synced HH:MM' label.         | OPS-02     |
| REQ-044 | Should   | The system shall let a parent dispute an absence or a grade, require a staff response within 3 school days, and show the outcome.                               | A disputed absence shows 'Under review', then 'Corrected' or 'Upheld' with a reason.         | PAR-04     |

## E3 Absences & excuses

| ID      | Priority | Requirement                                                                                                                                                                                 | Acceptance check                                                                                                                          | Source       |
|---------|----------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------|--------------|
| REQ-008 | Must     | The system shall let a parent submit an excuse for an absence or a late arrival, with a reason category, a note and an optional attachment (e.g. a medical report).                                           | After submission, the absence or late-arrival status changes to 'Excuse submitted' and the school sees the excuse in its queue.                           | F-02         |
| REQ-009 | Must     | The system shall route each excuse to the wakeel shuoon al-tullab, who accepts or rejects it with a reason, shall let the mudir override with a logged reason, and shall notify the parent. | A new excuse lands in the wakeel's queue. Accepting sets 'Excused'. Rejecting needs a reason. A mudir override is logged with its reason. | F-02, OPS-01 |
| REQ-010 | Should   | The system shall let a parent notify the school in advance of a planned absence.                                                                                                            | A future-dated absence notice appears on the teacher's roster for that day.                                                               | F-05         |
| REQ-038 | Must     | The system shall provide a wakeel shuoon al-tullab role that by default approves or rejects excuses and early-leave requests, with mudir override.                                          | New excuses and pickup requests land in the wakeel's queue. A mudir override is logged with its reason.                                   | OPS-01       |

## E4 Pickups & visits

| ID      | Priority | Requirement                                                                                                                                                                                                    | Acceptance check                                                                                                          | Source               |
|---------|----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|----------------------|
| REQ-011 | Must     | The system shall let a parent, or an authorized caregiver, request an early pickup for a child, with the date, time and reason.                                                                                | The request appears in the wakeel's 'Today's pickups' queue with the requester's name and is approved or rejected there.  | F-02, F-06, OPS-01   |
| REQ-012 | Must     | The system shall issue an approved pickup pass as a signed, single-use token bound to the child and the named collector, valid only in the approved window (at most 60 minutes), which the gate role verifies. | A valid pass shows the collector's name at the gate. A re-scan, an expired pass or a revoked pass is rejected and logged. | F-02, PRV-03, PAR-08 |
| REQ-013 | Should   | The system shall let a parent book a visit or meeting slot from the times the school publishes.                                                                                                                | A parent books an available slot, and the slot is no longer offered to others.                                            | F-02, F-05           |
| REQ-039 | Must     | The system shall provide a gate role with a scan-only screen showing the child's name and class and the named collector, and recording the handover.                                                           | A gate user can't open grades, messages or cases. A handover is logged with time and collector.                           | OPS-03, PRV-03       |
| REQ-045 | Should   | The system shall display an approved pickup pass and the last-synced child status without connectivity.                                                                                                        | In airplane mode the pass shows, and the status shows its 'updated at' time.                                              | PAR-07               |

## E5 Formal messaging & meetings

| ID      | Priority | Requirement                                                                                                                                                                                                                                                    | Acceptance check                                                                                                                                                     | Source                       |
|---------|----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------|
| REQ-014 | Must     | The system shall provide formal messages between school staff and a child's parent, threaded per child and per topic.                                                                                                                                          | A teacher sends a message about a child, and the parent sees it in that child's thread.                                                                              | F-03                         |
| REQ-015 | Should   | The system shall show staff when a parent has received and read a message, with timestamps.                                                                                                                                                                    | Message status moves from Sent to Delivered to Read, each with a time.                                                                                               | F-03, OPS-04, PRV-08         |
| REQ-016 | Should   | The system shall let staff send a meeting request with proposed times, and let the parent accept one, propose another or decline with a reason.                                                                                                                | Accepting a proposed time creates a confirmed meeting on both sides.                                                                                                 | F-03                         |
| REQ-017 | Must     | The system shall keep a tamper-evident audit log of every school-to-parent contact, and of every read of circumstance, case and attachment records, every delegation, pass issue and scan, and every role change.                                              | Each listed event appears in the log with actor and time. Entries can't be edited. Only the mudir can view the log.                                                  | F-03, PRV-07                 |
| REQ-018 | Should   | The system shall escalate an urgent message that hasn't been read within 4 school hours: to the other guardian (only if no restriction flag applies, and with the text 'Please contact the school', never the message body), and as a call task to the wakeel. | The escalation timer pauses outside school hours. The second guardian sees no message content. A restricted guardian is skipped. A call task appears for the wakeel. | F-03, PRV-04, OPS-05, PAR-02 |
| REQ-043 | Should   | The system shall classify notifications as Urgent, Action or Info, deliver Info as a daily digest, and honour parent quiet hours except for Urgent.                                                                                                            | 5 announcements produce 1 digest. An urgent message pushes during quiet hours.                                                                                       | PAR-02                       |
| REQ-046 | Should   | The system shall queue non-urgent parent messages sent outside staff office hours and tell the parent when to expect a reply.                                                                                                                                  | A message sent at 21:00 doesn't notify the teacher, and the parent sees the expected reply time.                                                                     | OPS-04                       |

## E6 Forms & surveys

| ID      | Priority | Requirement                                                                                                                                                                                                                                                  | Acceptance check                                                                                          | Source               |
|---------|----------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------|----------------------|
| REQ-019 | Must     | The system shall let staff create a form or survey (short text, choice, yes/no, date) with a deadline, targeting a class, a grade or the school. Forms reaching more than one class need wakeel or mudir approval. File-upload fields need a stated purpose. | A teacher's class form publishes immediately. A school-wide form stays 'Pending approval' until approved. | F-04, OPS-08, PRV-06 |
| REQ-020 | Must     | The system shall let a parent complete and submit a form in the app before its deadline.                                                                                                                                                                     | A submitted form shows 'Submitted' to the parent and counts toward completion for the school.             | F-04                 |
| REQ-021 | Should   | The system shall show staff a live completion rate per form and the list of parents who haven't responded, with one-tap reminders.                                                                                                                           | Completion shows X of Y. Sending a reminder notifies only the non-responders.                             | F-04                 |

## E7 Special circumstances

| ID      | Priority | Requirement                                                                                                                                                                                                                  | Acceptance check                                                                                                                                                   | Source             |
|---------|----------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------|
| REQ-022 | Must     | The system shall provide a confidential circumstances declaration (e.g. orphan, parent deployed at the border, low income), separate from general forms, with a purpose notice and explicit, withdrawable guardian consent.  | The declaration can't be submitted without consent. When submitted, it appears only in the murshida's console. Withdrawing consent stops processing and is logged. | F-04, PRV-01       |
| REQ-023 | Must     | The system shall restrict circumstance details to the murshida. The mudir sees only school-level counts, hidden when below 5. Teachers see a 'needs care' flag only when the murshida enables it for them, never the reason. | Tested per role: the murshida sees details. The mudir sees counts, or '\<5'. A teacher sees no flag unless it is enabled, and never the reason.                    | F-04, Q-02, PRV-01 |
| REQ-024 | Should   | The system shall let the murshida verify a declaration and record the support provided.                                                                                                                                      | A verified declaration shows its status and support entries with dates.                                                                                            | F-04               |

## E8 Behaviour & counseling

| ID      | Priority | Requirement                                                                                                                               | Acceptance check                                                                                                                                    | Source         |
|---------|----------|-------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------|----------------|
| REQ-025 | Must     | The system shall let a teacher raise a behaviour or academic concern about a student, which creates a case in the murshida's console.     | A concern raised by a teacher appears as an open case for the murshida. The raising teacher can see the case status only, not the counseling notes. | F-03, PRV-05   |
| REQ-026 | Must     | The system shall let the murshida manage a case (open, in progress, monitoring, closed), and share progress updates with the parent.      | Each status change is time-stamped, and a shared update appears in the parent's child thread.                                                       | F-03, F-08     |
| REQ-047 | Should   | The system shall let the murshida set case priority, assign time-limited deputy cover and record referrals, and shall flag overdue cases. | A high-priority case with no update for 7 days is flagged. Deputy access ends when the cover period ends.                                           | OPS-06, PRV-05 |

## E9 Teacher console

| ID      | Priority | Requirement                                                                                                      | Acceptance check                                                               | Source       |
|---------|----------|------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------|--------------|
| REQ-027 | Should   | The system shall let a teacher record attendance per period in the pilot, synced to Noor as the official record. | Marking a student absent for period 1 makes the absence visible to the parent. | F-01, OPS-02 |
| REQ-028 | Should   | The system shall let a teacher publish assignments and record grades with an optional comment.                   | A published grade with a comment appears in the parent's grades view.          | F-01         |

## E10 Mudir console

| ID      | Priority | Requirement                                                                                                                                                                                                                                                                 | Acceptance check                                                                                                    | Source                     |
|---------|----------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------|----------------------------|
| REQ-029 | Must     | The system shall give the mudir an exceptions dashboard: chronic absentees, excuses pending over 1 school day, staff replies past their expected time, overdue counseling cases, forms not returned before the deadline, and today's pickups. Each item links to its owner. | Each exception list is populated from mock data and links to the responsible role. No per-parent metrics are shown. | F-03, F-04, OPS-07, PRV-08 |
| REQ-030 | Should   | The system shall let the mudir publish announcements to the whole school, a grade or a class, and see their read rate.                                                                                                                                                      | An announcement reaches the targeted parents and shows a read rate.                                                 | F-01                       |
| REQ-031 | Should   | The system shall let the mudir manage staff roles and publish visit and meeting slots.                                                                                                                                                                                      | Published slots become bookable in the parent app.                                                                  | F-03                       |

## NFR Language & accessibility

| ID      | Priority | Requirement                                                                                                                                                                     | Acceptance check                                                                                                             | Source       |
|---------|----------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------|--------------|
| REQ-032 | Must     | The system shall be Arabic-first and right-to-left, with an English option, and meet WCAG 2.2 AA (labels, contrast, focus, screen-reader alerts).                               | Every screen renders correctly in RTL Arabic and LTR English. An automated accessibility scan reports no serious violations. | F-07         |
| REQ-033 | Should   | The system shall offer an easy mode for older parents: base text of at least 20px, short Arabic labels with icons, one row per child with a status, and at most 4 home actions. | Turning on easy mode raises the base text size to at least 20px and keeps every task reachable.                              | F-07, PAR-06 |

## NFR Privacy & security

| ID      | Priority | Requirement                                                                                                                                                                                                                                                                                                                | Acceptance check                                                                                       | Source             |
|---------|----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------|--------------------|
| REQ-034 | Must     | The system shall enforce role-based access: parents see only their own children; caregivers see only what was delegated; teachers see only their classes; the gate sees only pass data; the wakeel sees no counseling details; the mudir sees no circumstance details. Staff access ends within 24 hours of a role change. | Each role's restriction is covered by a test, and a removed staff member is refused access.            | Q-02, F-04, PRV-09 |
| REQ-041 | Must     | The system shall show guardians an Arabic-first privacy notice before first use, record consent with time and version for consent-based purposes, and allow consent to be withdrawn.                                                                                                                                       | First sign-in shows the notice. Consent is stored with its version. Withdrawal is logged.              | PRV-01, M-01       |
| REQ-042 | Must     | The system shall hold a guardian and custody record per child, with school-entered restriction flags (no contact, no pickup), enforced in messaging, escalation, delegation and pickup.                                                                                                                                    | A guardian flagged 'no pickup' can't request a pickup or appear on a pass, and the attempt is logged.  | M-02, PRV-04       |
| REQ-048 | Should   | The system shall delete or anonymise attachments, declarations, cases, messages and passes when their configured retention period ends.                                                                                                                                                                                    | With a mock clock, an excuse attachment is purged after its retention period, and the purge is logged. | M-03               |

## NFR Performance

| ID      | Priority | Requirement                                                                                                                                                           | Acceptance check                                                                                                                        | Source       |
|---------|----------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------|--------------|
| REQ-035 | Must     | The system shall show, on the home screen with zero taps, whether anything needs the parent across all their children, and shall let them act on any item in one tap. | A parent of 3 children in 2 schools sees every pending item, or 'All clear', on opening the app. Each item opens its action in one tap. | F-01, PAR-03 |

## Open questions from Stage 1

- Q-02 (who may see special-circumstance data): answered by REQ-023 and
  REQ-034. Details go to the murshida only, the mudir sees counts, and
  teachers see a flag.
- Q-03 (student view): out of scope, kept as a stretch goal.
- Q-05 (school types): government schools only.
- Q-01 (visits per term) and Q-04 (verifying delegation through the
  national sign-on): still open. The prototype simulates sign-on.

## What happens next

- Jira: one epic per capability and one user story per requirement, with
  the REQ ID in each summary.
- Stage 3: use cases (Google Docs) and Given/When/Then acceptance
  scenarios.

## Gate 2 checklist (approver: project sponsor)

- The scope matches the Gate 1 decisions.
- The priorities are right, especially the Must items.
- The privacy rules for special circumstances (REQ-023) are acceptable.
