# Madrasati Redesign: Requirements Specification

*Stage 2 of 6 · Status: awaiting Gate 2 approval · Independent concept,
not affiliated with the Ministry of Education.*

## Summary: 35 requirements across a parent app and three school consoles

The discovery brief (approved at Gate 1) found that parents' tasks are
scattered across platforms and still end in school visits, and that the
school has no formal, recorded way to reach parents. These requirements
answer both sides with one system: a parent mobile app, and a school
console with a dedicated view for the teacher, the murshida (student
counselor) and the mudir (principal).

Priority split: **21 Must** (60%), 14 Should. Every requirement traces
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

| Code | Role                                     | Requirements involving the role |
|------|------------------------------------------|---------------------------------|
| PAR  | Parent / guardian (wali al-amr)          | 21                              |
| CG   | Delegated caregiver (e.g. older sibling) | 3                               |
| TCH  | Teacher                                  | 12                              |
| MUR  | Murshida / murshid (student counselor)   | 13                              |
| MUD  | Mudir (principal)                        | 14                              |

## Capabilities at a glance

| Epic                           | Requirements | Must | Primary roles      |
|--------------------------------|--------------|------|--------------------|
| E1 Access & family             | 3            | 2    | CG, PAR            |
| E2 Child overview              | 4            | 2    | PAR                |
| E3 Absences & excuses          | 3            | 2    | MUD, PAR           |
| E4 Pickups & visits            | 3            | 1    | CG, MUD, PAR       |
| E5 Formal messaging & meetings | 5            | 3    | MUD, MUR, PAR, TCH |
| E6 Forms & surveys             | 3            | 2    | MUD, MUR, PAR, TCH |
| E7 Special circumstances       | 3            | 2    | MUD, MUR, PAR, TCH |
| E8 Behaviour & counseling      | 2            | 2    | MUR, PAR, TCH      |
| E9 Teacher console             | 2            | 1    | TCH                |
| E10 Mudir console              | 3            | 1    | MUD                |
| NFR Language & accessibility   | 2            | 1    | MUD, MUR, PAR, TCH |
| NFR Privacy & security         | 1            | 1    | MUD, MUR, PAR, TCH |
| NFR Performance                | 1            | 1    | PAR                |

## E1 Access & family

| ID      | Priority | Requirement                                                                                                                                                    | Acceptance check                                                                                        | Source       |
|---------|----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------|--------------|
| REQ-001 | Must     | The system shall let a parent sign in once (simulated national single sign-on) and see all of their children enrolled in government schools under one account. | After sign-in, a parent with 3 children sees 3 child cards without any further login.                   | F-01, EXT-03 |
| REQ-002 | Must     | The system shall let a parent delegate a named caregiver, for a chosen child, a chosen permission (pickup, view) and a time window.                            | A caregiver with pickup permission for today can book a pickup. The same caregiver is refused tomorrow. | F-06         |
| REQ-003 | Should   | The system shall let a parent revoke a delegation at any time, and shall log who granted and revoked it.                                                       | A revoked caregiver loses access immediately, and the audit log shows the grant and the revocation.     | F-06         |

## E2 Child overview

| ID      | Priority | Requirement                                                                                                                                              | Acceptance check                                                                             | Source     |
|---------|----------|----------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------|------------|
| REQ-004 | Must     | The system shall show, for each child on one screen, today's attendance, unexcused absences this term, the latest grades, and assignments due this week. | The child summary shows all four sections from mock data, with no navigation to another app. | F-01, F-08 |
| REQ-005 | Should   | The system shall show a child's grades per subject, with the teacher's comment when one exists.                                                          | The grades view lists every subject and shows a teacher comment where the data has one.      | F-01       |
| REQ-006 | Must     | The system shall list each absence with its date, its periods, and its excuse status (unexcused, excuse submitted, excused, rejected).                   | The absence list shows a status badge for each absence.                                      | F-02       |
| REQ-007 | Should   | The system shall show the child's weekly timetable and the school calendar (exams, holidays, events).                                                    | The timetable shows 5 days, and the calendar shows upcoming exam dates.                      | F-01       |

## E3 Absences & excuses

| ID      | Priority | Requirement                                                                                                                                       | Acceptance check                                                                                                | Source |
|---------|----------|---------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------|--------|
| REQ-008 | Must     | The system shall let a parent submit an excuse for an absence, with a reason category, a note and an optional attachment (e.g. a medical report). | After submission, the absence status changes to 'Excuse submitted' and the school sees the excuse in its queue. | F-02   |
| REQ-009 | Must     | The system shall let the mudir (or a delegated administrator) accept or reject an excuse with a reason, and shall notify the parent.              | Accepting sets the status to 'Excused'. Rejecting needs a reason and notifies the parent.                       | F-02   |
| REQ-010 | Should   | The system shall let a parent notify the school in advance of a planned absence.                                                                  | A future-dated absence notice appears on the teacher's roster for that day.                                     | F-05   |

## E4 Pickups & visits

| ID      | Priority | Requirement                                                                                                                     | Acceptance check                                                                                                           | Source     |
|---------|----------|---------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------|------------|
| REQ-011 | Must     | The system shall let a parent, or an authorized caregiver, request an early pickup for a child, with the date, time and reason. | The request appears in the school's 'Today's pickups' list with the requester's name.                                      | F-02, F-06 |
| REQ-012 | Should   | The system shall issue an approved pickup pass (a code with a QR) that the school gate can verify.                              | An approved pickup shows a pass with a unique code. Verifying the code in the school console marks the pickup 'Completed'. | F-02       |
| REQ-013 | Should   | The system shall let a parent book a visit or meeting slot from the times the school publishes.                                 | A parent books an available slot, and the slot is no longer offered to others.                                             | F-02, F-05 |

## E5 Formal messaging & meetings

| ID      | Priority | Requirement                                                                                                                                              | Acceptance check                                                                                                   | Source |
|---------|----------|----------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------|--------|
| REQ-014 | Must     | The system shall provide formal messages between school staff and a child's parent, threaded per child and per topic.                                    | A teacher sends a message about a child, and the parent sees it in that child's thread.                            | F-03   |
| REQ-015 | Must     | The system shall show staff when a parent has received and read a message, with timestamps.                                                              | Message status moves from Sent to Delivered to Read, each with a time.                                             | F-03   |
| REQ-016 | Should   | The system shall let staff send a meeting request with proposed times, and let the parent accept one, propose another or decline with a reason.          | Accepting a proposed time creates a confirmed meeting on both sides.                                               | F-03   |
| REQ-017 | Must     | The system shall keep a tamper-evident audit log of every school-to-parent contact attempt and response.                                                 | The audit log lists each message and meeting request with sender, time, read time and outcome. It can't be edited. | F-03   |
| REQ-018 | Should   | The system shall escalate an urgent message that hasn't been read within a set time (default 4 hours) to the second guardian, and flag it to the sender. | An urgent message unread after the threshold shows 'Escalated', and the second guardian receives it.               | F-03   |

## E6 Forms & surveys

| ID      | Priority | Requirement                                                                                                                                                          | Acceptance check                                                                              | Source |
|---------|----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------|--------|
| REQ-019 | Must     | The system shall let staff create a form or survey (short text, choice, yes/no, date, file upload) with a deadline, and target a class, a grade or the whole school. | A form published to one class appears for every parent in that class.                         | F-04   |
| REQ-020 | Must     | The system shall let a parent complete and submit a form in the app before its deadline.                                                                             | A submitted form shows 'Submitted' to the parent and counts toward completion for the school. | F-04   |
| REQ-021 | Should   | The system shall show staff a live completion rate per form and the list of parents who haven't responded, with one-tap reminders.                                   | Completion shows X of Y. Sending a reminder notifies only the non-responders.                 | F-04   |

## E7 Special circumstances

| ID      | Priority | Requirement                                                                                                                                                        | Acceptance check                                                                                            | Source     |
|---------|----------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------|------------|
| REQ-022 | Must     | The system shall provide a confidential circumstances declaration (e.g. orphan, parent deployed at the border, low income) with supporting documents.              | A parent submits a declaration, and it appears only in the murshida's console.                              | F-04       |
| REQ-023 | Must     | The system shall restrict circumstance details to the murshida, and show the mudir only aggregate counts. Teachers see only a 'needs care' flag, never the reason. | Tested per role: the murshida sees details, the mudir sees counts only, and the teacher sees only the flag. | F-04, Q-02 |
| REQ-024 | Should   | The system shall let the murshida verify a declaration and record the support provided.                                                                            | A verified declaration shows its status and support entries with dates.                                     | F-04       |

## E8 Behaviour & counseling

| ID      | Priority | Requirement                                                                                                                           | Acceptance check                                                                                 | Source     |
|---------|----------|---------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------|------------|
| REQ-025 | Must     | The system shall let a teacher raise a behaviour or academic concern about a student, which creates a case in the murshida's console. | A concern raised by a teacher appears as an open case for the murshida, with the teacher's note. | F-03       |
| REQ-026 | Must     | The system shall let the murshida manage a case (open, in progress, monitoring, closed), and share progress updates with the parent.  | Each status change is time-stamped, and a shared update appears in the parent's child thread.    | F-03, F-08 |

## E9 Teacher console

| ID      | Priority | Requirement                                                                                           | Acceptance check                                                               | Source |
|---------|----------|-------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------|--------|
| REQ-027 | Must     | The system shall give a teacher their classes and rosters, and let them record attendance per period. | Marking a student absent for period 1 makes the absence visible to the parent. | F-01   |
| REQ-028 | Should   | The system shall let a teacher publish assignments and record grades with an optional comment.        | A published grade with a comment appears in the parent's grades view.          | F-01   |

## E10 Mudir console

| ID      | Priority | Requirement                                                                                                                                                                      | Acceptance check                                                                | Source     |
|---------|----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------|------------|
| REQ-029 | Must     | The system shall give the mudir a school dashboard: today's attendance rate, pending excuses, today's pickups, open counseling cases, form completion, and parent response time. | The dashboard shows all six indicators from mock data, each linked to its list. | F-03, F-04 |
| REQ-030 | Should   | The system shall let the mudir publish announcements to the whole school, a grade or a class, and see their read rate.                                                           | An announcement reaches the targeted parents and shows a read rate.             | F-01       |
| REQ-031 | Should   | The system shall let the mudir manage staff roles and publish visit and meeting slots.                                                                                           | Published slots become bookable in the parent app.                              | F-03       |

## NFR Language & accessibility

| ID      | Priority | Requirement                                                                                                                                       | Acceptance check                                                                                                             | Source |
|---------|----------|---------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------|--------|
| REQ-032 | Must     | The system shall be Arabic-first and right-to-left, with an English option, and meet WCAG 2.2 AA (labels, contrast, focus, screen-reader alerts). | Every screen renders correctly in RTL Arabic and LTR English. An automated accessibility scan reports no serious violations. | F-07   |
| REQ-033 | Should   | The system shall offer an 'easy mode' with larger text and simplified navigation for older parents.                                               | Turning on easy mode raises the base text size to at least 20px and keeps every task reachable.                              | F-07   |

## NFR Privacy & security

| ID      | Priority | Requirement                                                                                                                                             | Acceptance check                                                                                              | Source     |
|---------|----------|---------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------|------------|
| REQ-034 | Must     | The system shall enforce role-based access, so that staff see only students in their school and teachers only their classes, following PDPL principles. | Tested: a teacher can't open a student outside their classes, and a parent can't open another family's child. | Q-02, F-04 |

## NFR Performance

| ID      | Priority | Requirement                                                                                                | Acceptance check                                                                 | Source |
|---------|----------|------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------|--------|
| REQ-035 | Must     | The system shall let a parent reach a child's full status within 30 seconds and 2 taps of opening the app. | Measured in an automated test and the usability test: 2 taps or fewer from home. | F-01   |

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
