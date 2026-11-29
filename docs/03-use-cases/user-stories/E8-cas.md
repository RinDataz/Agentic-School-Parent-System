# E8 · Behaviour & Counseling: User Story Specification

## Document Metadata

| Field | Value |
|---|---|
| Target release | Pilot |
| Epic | **Behaviour & Counseling** (E8) |
| Document status | Reviewed · decisions DEC-26–DEC-91 applied |
| Product Owner | Rinad Almjishai |
| Product Reviewer | Review Board |
| Product Designer | — |

## Purpose

Defines how a teacher raises a behaviour or academic concern that becomes a counseling case, and how the murshida manages that case: status, priority, private notes, referrals, deputy cover and progress updates shared with guardians. It is written for the teacher console, murshida console and parent child-thread teams, and for test.

## Rationale

There is no formal, recorded school-to-parent channel, so concerns surface late (F-03), and parents want verified information from the school rather than the child's version (F-08). Operations reviewers flagged that a single murshida carries 400+ students and needs priorities, overdue warnings and cover (OPS-06); privacy reviewers required counseling notes to stay with the murshida (PRV-05). Cases therefore expose status only to the raising teacher, nothing to the wakeel or gate, shared updates only when the murshida explicitly shares them (D-01 option A), and overdue thresholds per priority (D-15).

## Personas

- Teacher (Ms. Hessa)
- Murshida (Ms. Maha)
- Deputy murshida (account MUR-0219)
- Parent / guardian (Noura, Khalid)
- Caregiver (Sara)
- Wakeela shuoon al-tullab (Ms. Latifa)
- Mudira (Ms. Nouf)
- Gate attendant (Umm Saad)

---

# User Stories

| User Story ID | Story | Priority | Requirements | Use cases |
|---|---|---|---|---|
| CAS-RAISE-01 | Raise a concern about a student | Must | REQ-025 | UC-08 |
| CAS-MANAGE-01 | Manage a counseling case | Must | REQ-026, REQ-047 | UC-08 |

---

## Raise a concern about a student

**User Story**  
As a teacher, I can raise a behaviour or academic concern from a student's row in under a minute, so that the murshida follows it up early and I can show I raised it without carrying the case myself.

**Description**  
From a student's row in any of her class lists (register, assessments or roster), a teacher assigned to that student's class taps Raise concern, selects one or more concern types and writes a description of at least 20 characters. Submitting creates a case with status Open in the murshida's case queue, time-stamped "Opened <date> <time> by <teacher>", and shows the teacher a confirmation with the case reference and status only. If the student already has a case that is not Closed, the concern is linked to that case as an additional concern and the teacher sees that case's reference and status only.

My raised concerns lists each case the teacher raised or was linked to, with reference, student name, status and last-update time. The raising teacher never sees priority, private notes, referrals, shared parent updates or other teachers' concerns. Other teachers of the same student, the wakeel and the gate see no case, status or flag. A direct request for the case detail returns a refusal and is logged. When her concern is linked to an existing case, the raising teacher is told "Added to an existing case" with its reference and status, but never who raised the other concerns or what they said (DEC-86).

**Roles**  
Teacher

**Preconditions**

- The teacher is signed in with the TCH role and assigned to the student's class (e.g. Ms. Hessa, 5/2, Lama).
- An active MUR account exists for the school (Ms. Maha).

**Steps**

1. Teacher taps Raise concern on Lama's row in Class 5/2.
2. System opens the Raise concern sheet with the student's name and class, the type options and an empty description, with Raise concern disabled.
3. Teacher selects Academic and Attendance and writes "3 period-1 absences since 22 Nov; quiz scores fell from 17/20 to 9/20."
4. System enables Raise concern once at least one type is selected and the description has 20 or more characters.
5. Teacher taps Raise concern.
6. System creates case C-2026-0117 with status Open, records "Opened 06 Dec 2026 07:25 by Ms. Hessa", places it in the murshida's queue, notifies the murshida and shows the teacher "Concern raised · C-2026-0117 · Open".
7. Later, Teacher opens My raised concerns.
8. System shows "C-2026-0117 · Lama · In progress · last updated 06 Dec 09:46" and no notes, referrals or parent updates.

**Post Conditions**

- An Open case (or an additional concern on an existing case) exists in the murshida's queue.
- The raising teacher can track status only.

**Acceptance Criteria**

- AC-H1: A concern raised by Ms. Hessa about Lama appears in Ms. Maha's case queue as case "C-2026-0117" with status "Open" and "Opened 06 Dec 2026 07:25 by Ms. Hessa". (REQ-025)
- AC-H2: My raised concerns shows "C-2026-0117 · Lama · In progress · last updated 06 Dec 09:46" and does not contain the private note text, priority, referrals or shared updates. (REQ-025)
- AC-H3: When Lama already has a case that is not Closed, a new concern is added to that case as an additional concern and the teacher sees that case's reference and status only; no second case is created.
- AC-H4: When the case is closed, the raising teacher sees "Closed · <date>" in My raised concerns.
- AC-U1: Raise concern stays disabled until at least one type is selected and the description has at least 20 characters.
- AC-U2: Requesting the case detail URL directly returns "Case details are restricted to the murshida", shows status only, and the attempt is logged with actor "Ms. Hessa" and time.
- AC-U3: A teacher not assigned to the student's class cannot raise a concern; an API request is refused with "You are not assigned to this class".
- AC-U4: Another teacher of 5/2 who did not raise a concern, Ms. Latifa (wakeel) and Umm Saad (gate) see no case, status or flag for Lama.
- AC-U5: A teacher whose role was removed is refused with "Access ended" when raising a concern or opening My raised concerns.

**User Story ID:** CAS-RAISE-01  
**Priority:** Must · **Requirements:** REQ-025 · **Use cases:** UC-08

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Student name and class | Text, from the selected row | Read-only |
| Concern type | Multi-select: Behaviour / Academic / Attendance (at least one) | Yes |
| Description | Text, 20–1,000 characters | Yes |
| Case reference | Text, format C-YYYY-NNNN | Read-only |
| Opened by and at | Teacher name, date-time to the minute | Read-only |
| Case status (teacher view) | Enum: Open / In progress / Monitoring / Closed | Read-only |
| Last updated | Date-time | Read-only |
| Linked to existing case | Boolean with existing case reference | Read-only |

**Open Questions**

—

**Data Gaps**

—

---

## Manage a counseling case

**User Story**  
As the murshida, I can prioritise and progress each case, keep private notes and referrals, share chosen updates with the guardians, and hand over to a deputy when I am away, so that no student falls through the cracks and families get verified information from the school.

**Description**  
The case queue is sorted by priority and then days since last update, with an Overdue badge. Case detail shows the concern(s), the student's last 30 days of attendance and grades (each labelled with its Noor source and sync time), and three separated zones: private notes, referrals and "Shared with guardians" updates. Opening a case writes an audit entry. The murshida sets priority (Low, Normal, High) and status (Open, In progress, Monitoring, Closed); every status change stores actor and date-time to the minute and cannot be edited afterwards. Closing requires an outcome. The murshida can reopen a Closed case within 30 days of closing; after that a new case is raised and linked (DEC-88). The overdue thresholds are configurable per school (DEC-87). A case with no recorded update for 7 days (High), 14 days (Normal) or 30 days (Low) is flagged Overdue in her queue and appears on the mudir's overdue-cases list as reference and owner only (D-15, D-21).

Only text the murshida explicitly marks Share with guardians reaches parents: it is posted in the child thread under topic "Counseling – <murshida>" to every linked guardian without a restriction flag, with read times recorded separately. Under D-01 option A, the murshida alone may instead address a counseling update to one named guardian. Caregivers never receive counseling updates (D-20). Referrals store destination, date and outcome and are visible only to the murshida and an active deputy. Deputy cover can be given only to another holder of the murshida role, for a stated start and end time; the wakeel can never cover (D-16). Cover ends automatically and every deputy read is logged.

**Roles**  
Murshida, Deputy murshida (during cover), Parent / guardian (receives shared updates)

**Preconditions**

- The murshida is signed in with the MUR role.
- The case exists (e.g. C-2026-0117 for Lama, status Open).
- Noura and Khalid are linked guardians of Lama with no restriction flag.

**Steps**

1. Murshida opens C-2026-0117 from the case queue.
2. System shows the concern, Lama's Noor-labelled attendance and grades for 30 days and the three zones, and writes "Case C-2026-0117 read by Ms. Maha 09:40".
3. Murshida sets priority High, changes status to In progress and adds a private note.
4. System records "In progress · 06 Dec 2026 09:46 · Ms. Maha" and starts the 7-day no-update timer.
5. Murshida writes a parent update and taps Share with guardians (recipients: all unrestricted guardians).
6. System posts the update in Lama's child thread under "Counseling – Ms. Maha" to Noura and Khalid, records each read time separately and does not share the private note.
7. Before leave, Murshida assigns deputy cover to MUR-0219 from 13 Dec 2026 00:00 to 17 Dec 2026 23:59.
8. System grants MUR-0219 access to her open cases for that window only, logs the grant and each deputy read, and ends access at the end time.
9. Murshida later sets Monitoring, then Closed with the outcome "Attendance and quiz scores back to baseline."; System time-stamps each change, shares the closing update and shows the raising teacher "Closed · 10 Jan 2027".

**Post Conditions**

- The case carries an immutable, time-stamped status history.
- Guardians have only the explicitly shared updates.
- Deputy access exists only within the cover window.

**Acceptance Criteria**

- AC-H1: Changing status to "In progress" at 06 Dec 2026 09:46 adds "In progress · 06 Dec 2026 09:46 · Ms. Maha" to the status history, and history entries offer no edit or delete; reopening a case closed 10 Jan 2027 on 25 Jan 2027 adds "Reopened · 25 Jan 2027 · Ms. Maha", while after 9 Feb 2027 "Reopen" is not offered and "Raise linked case" is. (REQ-026)
- AC-H2: A shared update appears in Lama's child thread under "Counseling – Ms. Maha" for both Noura and Khalid, with a separate read time for each; the private note is not shown to either. (REQ-026)
- AC-H3: A High-priority case with no update from 06 Dec 2026 09:46 shows the badge "Overdue" at 13 Dec 2026 09:46 and appears on the mudir's overdue list as "C-2026-0117 · owner Ms. Maha" with no student name or content. (REQ-047)
- AC-H4: MUR-0219 can open C-2026-0117 on 15 Dec 2026 10:00 and the read is logged with actor "MUR-0219"; at 18 Dec 2026 00:01 the request is refused with "Cover period ended". (REQ-047)
- AC-H5: A referral to "Al-Wafa Centre" dated 15 Dec 2026 with outcome "Attended 2 sessions" appears in the case history with both dates, and not in the raising teacher's view.
- AC-H6: The murshida can address a counseling update to one named guardian only; it then appears only in that guardian's child thread.
- AC-U1: Assigning deputy cover to Ms. Latifa is refused with "Deputy cover must hold the murshida role"; a cover end before its start is rejected with "End must be after start".
- AC-U2: Closing without an outcome is blocked with "Enter the case outcome".
- AC-U3: A guardian with a "no contact" restriction flag is excluded from shared updates and the exclusion is logged; Sara (caregiver) receives no counseling update.
- AC-U4: Ms. Latifa (wakeel) requesting case notes is refused with "The wakeel role cannot see counseling details" and the attempt is logged.

**User Story ID:** CAS-MANAGE-01  
**Priority:** Must · **Requirements:** REQ-026, REQ-047 · **Use cases:** UC-08

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Case reference | Text C-YYYY-NNNN | Read-only |
| Concern(s) | List: type, description, raised by, date-time | Read-only |
| Attendance and grades (30 days) | List with "Source: Noor · synced HH:MM" labels | Read-only |
| Priority | Enum: Low / Normal / High (default Normal) | Yes |
| Status | Enum: Open / In progress / Monitoring / Closed (reopen to In progress within 30 days of closing) | Yes |
| Status history | List: status, actor, date-time to the minute (append-only) | Read-only |
| Overdue flag | Boolean; thresholds High 7 / Normal 14 / Low 30 calendar days since last update | Read-only |
| Private note | Text, max 2,000 characters, with author and date-time | No |
| Shared update | Text, max 1,000 characters | No |
| Shared update recipients | Enum: All unrestricted guardians (default) / One named guardian | Conditional (when sharing) |
| Guardian read time | Date-time per guardian | Read-only |
| Referral destination | Text or picker, e.g. "External – Al-Wafa Centre" | Conditional (when recording a referral) |
| Referral date | Date | Conditional (when recording a referral) |
| Referral outcome | Text, max 300 characters, with date | No |
| Deputy account | Picker filtered to MUR role holders | Conditional (when assigning cover) |
| Cover start / end | Date-time pair, end after start | Conditional (when assigning cover) |
| Cover countdown | Time remaining | Read-only |
| Case outcome | Text, max 300 characters | Conditional (when Closed) |

**Open Questions**

- Q3: Resolved as assumption → DEC-61 (verify V-02): the thread topic uses the configurable counselor title, e.g. "Counseling – Ms. Maha".

**Data Gaps**

- DG-1: Noor mock read contract for the last 30 days of attendance and grades. Working assumption: the same mock feed as OVR-CHILD-01, filtered to 30 days, with its sync time on each figure.

---

# Cross-Service Dependencies

- TCH-ATT-01 and TCH-GRADE-01: the student row and Noor-labelled records from which a concern is raised.
- MSG-THREAD-01: shared updates are posted in the child thread under the counseling topic (D-01 option A).
- FAM-GUARD-01: guardian links and restriction flags decide recipients.
- FAM-DELEG-01: caregivers never receive counseling updates (D-20).
- MUD-DASH-01: overdue cases feed the mudir's overdue-cases list (reference and owner only, D-21).
- MUD-ADMIN-01: only MUR role holders are offered as deputies; role removal ends access.
- MUD-AUDIT-01: case reads, deputy grants and refused attempts are logged.
- MUD-RET-01: cases are anonymised 1 year after closing.
