# E10 · Mudir Console: User Story Specification

## Document Metadata

| Field | Value |
|---|---|
| Target release | Pilot |
| Epic | **Mudir Console** (E10) |
| Document status | Reviewed · decisions DEC-26–DEC-91 applied |
| Product Owner | Rinad Almjishai |
| Product Reviewer | Review Board |
| Product Designer | — |

## Purpose

Defines the mudir console: the exceptions dashboard, targeted announcements with read rate, staff roles and visit slots, the tamper-evident audit log and data retention. It is written for the mudir console, platform (roles, audit, retention job) and test teams.

## Rationale

With no formal, recorded school-to-parent channel, the school cannot prove what happened or who saw what (F-03), and paper forms and entitlements slip through unnoticed (F-04). Operations reviewers asked that the mudir handle escalations, not routine approvals (OPS-01, OPS-07); privacy reviewers asked that dashboards show aggregates, never per-parent metrics (PRV-08), that every sensitive read be traceable (PRV-07) and that access end promptly on role change (PRV-09). The mudir sees exceptions and owners, counts and references, but never counseling notes or circumstance details.

## Personas

- Mudira (Ms. Nouf)
- Wakeela shuoon al-tullab (Ms. Latifa)
- Murshida (Ms. Maha)
- Teacher (Ms. Hessa)
- Gate attendant (Umm Saad)
- Parent / guardian (Noura, Khalid)
- Caregiver (Sara)

---

# User Stories

| User Story ID | Story | Priority | Requirements | Use cases |
|---|---|---|---|---|
| MUD-DASH-01 | Act on the exceptions dashboard | Must | REQ-029 | UC-11 |
| MUD-ANN-01 | Publish an announcement | Should | REQ-030 | UC-11 |
| MUD-ADMIN-01 | Manage staff roles and visit slots | Must | REQ-031, REQ-034 | UC-11 |
| MUD-AUDIT-01 | Review the audit log | Must | REQ-017 | UC-11 |
| MUD-RET-01 | Configure data retention | Should | REQ-048 | UC-11 |

---

## Act on the exceptions dashboard

**User Story**  
As the mudir, I can see what is late or at risk across the school, each item linked to its owner, and nudge or reassign it, so that I spend my time on what is going wrong rather than on routine approvals.

**Description**  
Exceptions shows six cards required by REQ-029, each with a count, oldest age and owner: Chronic absentees (5 or more unexcused absences this term, D-23 · owner wakeel), Excuses pending over 1 school day (owner wakeel), Staff replies past expected time (thread reference and staff owner; a parent message is past its expected time when it has no staff reply by the expected reply time shown to the parent, i.e. the end of office hours on the next school day, DEC-49), Overdue counseling cases (case reference and owner only, never the student's name or content, D-21), Forms not returned before deadline (form, missing count, creator as owner) and Today's pickups (approved early pickups · owner wakeel, gate attendant). Disputes unanswered after 3 school days appear as a seventh card, per D-07 (DEC-50), with the wakeel or grading teacher as owner. Lists are populated from mock data; an empty list shows "Nothing needs action" with the last-check time.

Opening an item routes to an owner summary (reference, age, owner) with Remind owner (sends the owner a task linked to her queue and logs it) or Reassign (to another holder of the same role; counseling cases only to another MUR holder). The dashboard never opens counseling notes or circumstance details and has no per-parent figures: parent-related numbers are aggregates or medians only.

**Roles**  
Mudir

**Preconditions**

- The mudir is signed in with the MUD role for Al-Yasmeen.
- Mock data for 412 students, 22 staff and the term so far is loaded.

**Steps**

1. Mudir opens Exceptions on Sunday 13 Dec 2026 at 10:00.
2. System shows the six exception cards plus unanswered disputes, each with count, oldest age and owner link.
3. Mudir taps "Excuses pending over 1 school day (4)".
4. System shows the owner summary: 4 excuse references with their ages, owner Ms. Latifa, and the actions Remind owner and Reassign.
5. Mudir taps Remind owner.
6. System sends Ms. Latifa the task "4 excuses pending over 1 school day" linked to her queue, logs the reminder and shows "Reminder sent to Ms. Latifa · 10:02".
7. Mudir opens "Overdue counseling cases".
8. System shows "C-2026-0117 · 7 days without update · owner Ms. Maha" with no student name, note or content.

**Post Conditions**

- The owner has a task for the reminded exception, and the reminder is logged.
- No confidential content was displayed to the mudir.

**Acceptance Criteria**

- AC-H1: The dashboard shows the lists "Chronic absentees", "Excuses pending over 1 school day", "Staff replies past expected time", "Overdue counseling cases", "Forms not returned before deadline" and "Today's pickups", each populated from mock data with a link to its responsible role, plus a seventh card "Disputes unanswered over 3 school days". (REQ-029)
- AC-H2: "Excuses pending over 1 school day" shows 4 items linked to owner Ms. Latifa, and Remind owner creates a task in her queue and a log entry.
- AC-H3: "Overdue counseling cases" shows "C-2026-0117" with owner Ms. Maha and no student name or note.
- AC-H4: "Forms not returned before deadline" shows "Science museum trip – permission (5/2) · 1 of 25 missing · owner Ms. Hessa".
- AC-H5: Reassigning an overdue case offers only other MUR role holders; reassigning an excuse offers only WKL role holders.
- AC-H6: Noura's message sent Tue 8 Dec 21:00 with "Expected reply by Wed 9 Dec, 14:00" and no reply appears at 14:01 on Wed 9 Dec in "Staff replies past expected time" with the thread reference and owner Ms. Hessa, and leaves the list when she replies. (REQ-029)
- AC-U1: No list or drill-down shows a figure for an individual parent (e.g. response time, read speed or a guardian ranking); parent-related figures are aggregates or medians only. (REQ-029)
- AC-U2: Opening an overdue case or a circumstance-related item never opens case notes or declaration details; a direct request is refused with "Case details are restricted to the murshida".
- AC-U3: An empty list shows "Nothing needs action" with the time of the last check.
- AC-U4: A non-mudir role opening the Exceptions URL is refused with "Only the mudir can view this dashboard".

**User Story ID:** MUD-DASH-01  
**Priority:** Must · **Requirements:** REQ-029 · **Use cases:** UC-11

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Exception list name | Enum: Chronic absentees / Excuses pending over 1 school day / Staff replies past expected time / Overdue counseling cases / Forms not returned before deadline / Today's pickups / Disputes unanswered over 3 school days | Read-only |
| Count | Integer | Read-only |
| Oldest age | Duration in school days or hours | Read-only |
| Owner | Staff name and role | Read-only |
| Item reference | Text (excuse, case, thread, form, pass or dispute reference); student name only for absentees, excuses and pickups | Read-only |
| Last check time | Date-time | Read-only |
| Reminder note | Text, max 200 characters | No |
| Reassign to | Picker filtered to holders of the owner's role | Conditional (when reassigning) |

**Open Questions**

—

**Data Gaps**

- DG-1: Noor mock term-attendance feed for chronic absentees. Working assumption: the mock returns unexcused absence days per student for the term; excuse status comes from this system (OVR-ABS-01 DG-1).

---

## Publish an announcement

**User Story**  
As the mudir, I can publish an announcement to the whole school, a grade or a class and see how many students' families have read it, so that important news reaches the right families.

**Description**  
Announcements › New offers a target picker (School / Grade / Class) showing the student count, a text body and an optional attachment (D-06). On Publish the announcement is delivered to the linked guardians of the targeted students only, as an Info-tier item that follows the guardian's notification settings and daily 16:00 digest (D-04, MSG-NOTIF-01). Guardians with a "no contact" restriction flag are skipped; caregivers never receive announcements (D-20).

The sent list shows each announcement's read rate as "Read rate: Z% · X of Y students", where a student counts as reached when at least one linked guardian has read it. No per-parent breakdown is shown. Only the mudir publishes announcements in the pilot. An announcement can't be edited after publishing; the mudir can withdraw it, which removes it from inboxes and unsent digests and leaves "Withdrawn by the school" for guardians who already have it; a correction is a new announcement (DEC-51). The mudir may mark a time-critical announcement "Important", which makes it Action tier: pushed, but still held during quiet hours (DEC-52).

**Roles**  
Mudir

**Preconditions**

- The mudir is signed in with the MUD role.
- Targeted students have linked guardians.

**Steps**

1. Mudir opens Announcements › New and writes "Mid-year exams for Grade 5 begin Sunday 03 Jan 2027. Timetable attached." with the timetable PDF.
2. System shows the target picker with counts.
3. Mudir selects Grade 5 (3 classes, 75 students) and taps Publish.
4. System delivers the announcement to the unrestricted guardians of the 75 Grade 5 students only (Noura and Khalid each for Lama) and shows "Read rate: 0% · 0 of 75 students reached".
5. Mudir opens the sent list the next day.
6. System shows "Read rate: 64% · 48 of 75 students" with no per-parent breakdown.

**Post Conditions**

- The announcement is in the targeted guardians' apps and in the audit log as a school-to-parent contact.
- The read rate updates as guardians read it.

**Acceptance Criteria**

- AC-H1: An announcement targeted to Grade 5 reaches the guardians of the 75 Grade 5 students, including Noura and Khalid for Lama, and no guardian of a Grade 4 or Grade 6 student. (REQ-030)
- AC-H2: When guardians of 48 of the 75 students have read it, the sent list shows "Read rate: 64% · 48 of 75 students"; a student counts once as reached when either guardian reads it, and a second guardian reading does not increase X. (REQ-030)
- AC-H3: An announcement targeted to class 5/2 reaches only the guardians of its 25 students. (REQ-030)
- AC-H4: An announcement marked "Important" ("School closed tomorrow, Wed 9 Dec") is pushed to each targeted guardian at once as Action tier, held until quiet hours end for a guardian in quiet hours, and is not added to the digest.
- AC-H5: Withdrawing a published announcement removes it from inboxes and from digests not yet sent; a guardian who already opened it sees "Withdrawn by the school · 08 Dec 10:15"; the withdrawal is logged and the announcement has no Edit action.
- AC-U1: A guardian with a "no contact" restriction flag does not receive it; the student still counts in Y and can be reached through the other guardian.
- AC-U2: Sara (caregiver, 'view' delegation) does not receive the announcement.
- AC-U3: Publishing with an empty body is blocked with "Write the announcement text"; publishing without a target is blocked with "Choose who receives this".
- AC-U4: The read-rate view offers no list of which guardians have or have not read the announcement.
- AC-U5: A teacher, murshida or wakeel requesting Announcements › New is refused with "Only the mudir can publish announcements".

**User Story ID:** MUD-ANN-01  
**Priority:** Should · **Requirements:** REQ-030 · **Use cases:** UC-11

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Announcement text | Text, max 1,000 characters | Yes |
| Attachment | PDF / JPG / PNG, max 5 MB | No |
| Target type | Enum: School / Grade / Class | Yes |
| Target value | Grade or class picker with student count | Conditional (when Grade or Class) |
| Published by and at | Mudir name, date-time | Read-only |
| Read rate | Text "Read rate: Z% · X of Y students" | Read-only |
| Notification tier | Enum: Info (default) / Action when marked "Important" | Yes (default Info) |
| Announcement state | Enum: Published, Withdrawn (with time) | Read-only |

**Open Questions**

—

**Data Gaps**

—

---

## Manage staff roles and visit slots

**User Story**  
As the mudir, I can assign and remove staff roles and classes and publish visit and meeting slots, so that the console reflects how my school runs, people never keep access they shouldn't, and parents can book time with the school.

**Description**  
Staff & roles lists every staff account with role chips (TCH, MUR, WKL, MUD, GATE), assigned classes and subjects, and an "access ends" status. The mudir assigns or removes roles and classes; each change is written to the audit log with actor and time. Removing a role ends that account's sessions immediately in the prototype (and never later than 24 hours after the change) and refuses later requests with "Access ended", logging each refused attempt. The role model enforces REQ-034: parents see only their own children; caregivers only their delegated scope; teachers only their classes; the gate only pass data; the wakeel no counseling details; the mudir no circumstance details. The wakeel can never be given counseling access, and the last mudir cannot be removed.

Visit slots lets the mudir publish slots for any host, and every staff member publishes her own slots in "My slots" (DEC-28), with date, start time, length and purpose (e.g. six 20-minute slots on Tue 15 Dec 2026 10:00–12:00 for "Meet the mudira"). Published slots become bookable in the parent app (PCK-SLOT-01); a booked slot is removed for everyone else at once and the mudir sees "N of M booked". Overlapping slots for the same host are rejected. A host, or the mudir, can withdraw a booked slot with a reason; the guardian is notified and offered the host's next free slots (DEC-38). Staff accounts are imported from the mock Noor staff list; the mudir assigns roles, and can add an account by hand for staff not on the list (e.g. a gate attendant), verified through the simulated single sign-on (DEC-41).

Role restriction test matrix (each refused with the exact message): Noura (PAR) requesting a non-child's grades → "You don't have access to this child."; Sara (CG, pickup) requesting Lama's grades → "Outside your delegated access"; Ms. Hessa (TCH) requesting 5/3's register → "You are not assigned to this class"; Umm Saad (GATE) requesting Lama's messages → "The gate sees pass data only"; Ms. Latifa (WKL) requesting C-2026-0117 notes → "The wakeel role cannot see counseling details"; Ms. Nouf (MUD) requesting D-2026-0042 → "Circumstance details are restricted to the murshida".

**Roles**  
Mudir

**Preconditions**

- The mudir is signed in with the MUD role.
- Staff accounts exist (e.g. T-0417, a substitute teacher whose cover ended on 10 Dec 2026).

**Steps**

1. Mudir opens Staff & roles and removes the TCH role from T-0417.
2. System writes a role-change entry (actor Ms. Nouf, 13 Dec 2026 10:10), ends T-0417's sessions and marks the account "Access ended".
3. Mudir assigns Ms. Hessa as class teacher of 5/2 for the second term and saves.
4. System applies the assignment, writes a role-change entry and updates Ms. Hessa's allowed classes.
5. Mudir opens Visit slots and creates six 20-minute slots on Tue 15 Dec 2026 from 10:00 to 12:00, purpose "Meet the mudira", and taps Publish.
6. System validates for overlaps and past times and makes the six slots bookable in the parent app.
7. Parent (Noura) books 10:20.
8. System removes 10:20 for all other parents and shows the mudir "1 of 6 booked".

**Post Conditions**

- Role changes are effective and logged; removed staff are refused.
- Published slots are bookable and booked slots are exclusive.

**Acceptance Criteria**

- AC-H1: Published slots become bookable in the parent app: Noura sees 6 slots on 15 Dec 2026 and can book 10:20. (REQ-031)
- AC-H2: After Noura books 10:20, Khalid and other parents are no longer offered 10:20, and the mudir sees "1 of 6 booked".
- AC-H3: Removing the TCH role from T-0417 writes a role-change entry with actor "Ms. Nouf" and time "13 Dec 2026 10:10" to the audit log.
- AC-H4: Each of the six role requests in the restriction test matrix is refused with its exact message. (REQ-034)
- AC-H5: Ms. Nouf withdraws the booked 10:20 slot with the reason "Ministry visit"; Noura receives "Your meeting on Tue 15 Dec 10:20 was cancelled by the school: Ministry visit" with the next free slots, and the withdrawal is logged. (REQ-031)
- AC-U1: A request from T-0417 to class 5/2 at 13 Dec 2026 10:30 is refused with "Access ended" and the refused attempt is logged. (REQ-034)
- AC-U2: Giving Ms. Latifa (WKL) access to counseling cases is refused with "The wakeel role cannot see counseling details".
- AC-U3: Removing the MUD role from the only mudir is refused with "A school must keep at least one mudir".
- AC-U4: Publishing a slot that overlaps an existing one is rejected with "Overlaps 10:00–10:20"; a slot in the past is rejected with "Slot must be in the future".
- AC-U5: A non-mudir opening Staff & roles is refused with "Only the mudir can manage staff roles"; a teacher publishing a slot for another host is refused with "You can publish only your own slots", while her own slots in "My slots" become bookable. (REQ-031)

**User Story ID:** MUD-ADMIN-01  
**Priority:** Must · **Requirements:** REQ-031, REQ-034 · **Use cases:** UC-11

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Staff name and account ID | Text, e.g. "T-0417" | Read-only |
| Role | Multi-select: TCH / MUR / WKL / MUD / GATE | Yes (at least one for an active account) |
| Assigned classes and subjects | Multi-select | Conditional (when TCH) |
| Assignment effective from | Date (default today) | Yes |
| Access status | Enum: Active / Access ended (with time) | Read-only |
| Slot date | Date, school day, today or later | Yes |
| Slot start and end | Time range within school hours | Yes |
| Slot length | Enum: 10 / 15 / 20 / 30 minutes | Yes |
| Slot purpose | Text, max 80 characters, e.g. "Meet the mudira" | Yes |
| Slot host | Staff picker for the mudir (default: the mudir); fixed to herself for other staff | Yes |
| Mode | Enum: In person / Phone call | Yes |
| Booking status | Enum: Bookable / Held / Booked (by guardian) | Read-only |
| Booked count | Text "N of M booked" | Read-only |

**Open Questions**

—

**Data Gaps**

- DG-1: Source of staff identities and class assignments. Working assumption: a mock Noor staff list import with national ID, name and class/subject assignments; roles are assigned in this system (DEC-41).

---

## Review the audit log

**User Story**  
As the mudir, I can inspect a tamper-evident log of every school-to-parent contact and every sensitive read and change, so that the school can prove what happened and who saw what.

**Description**  
The audit log records, each with actor and time: every school-to-parent contact (message, meeting request, announcement, form and reminder), every read of circumstance, case and attachment records, every delegation, every pass issue and scan, every role change, consent withdrawals, retention purges and refused access attempts. Entries are append-only and hash-chained; no role can edit or delete them and the console offers no edit or delete control. An integrity badge shows "Integrity verified · N entries" or, if the stored chain was altered outside the system, "Integrity broken at entry N".

The log shows record references only, never record content (e.g. "08 Dec 2026 08:05 · Ms. Maha · read · Declaration D-2026-0042"). Filters: event type, actor, date range. The "School-to-parent contacts" filter lists sender, recipient guardian, channel and time. Only the mudir can view the log; any other role is refused and the refused attempt is itself logged. Entries are kept for 2 years and then removed by the retention job from the oldest end, with a signed checkpoint so the chain still verifies (DEC-54). The log cannot be exported in the pilot (DEC-53).

**Roles**  
Mudir

**Preconditions**

- The mudir is signed in with the MUD role.
- Logged events exist (e.g. Ms. Maha read D-2026-0042 on 08 Dec 2026 08:05 and C-2026-0117 on 06 Dec 2026 09:40).

**Steps**

1. Mudir opens Audit log.
2. System shows the most recent entries, the filters and the integrity badge.
3. Mudir filters "Reads of circumstance, case and attachment records" for 06–13 Dec 2026.
4. System lists "08 Dec 2026 08:05 · Ms. Maha · read · Declaration D-2026-0042" and "06 Dec 2026 09:40 · Ms. Maha · read · Case C-2026-0117", each with actor, action, record reference and time, and "Integrity verified · 1,284 entries".
5. Mudir switches the filter to "School-to-parent contacts".
6. System lists each message, meeting request and announcement with sender, recipient guardian, channel and time.

**Post Conditions**

- The mudir has viewed the log; no entry was changed.

**Acceptance Criteria**

- AC-H1: Each listed event type (school-to-parent contact, circumstance/case/attachment read, delegation, pass issue, pass scan, role change) appears in the log with actor and time. (REQ-017)
- AC-H2: Filtering by "Reads of circumstance, case and attachment records" shows "08 Dec 2026 08:05 · Ms. Maha · read · Declaration D-2026-0042" and no declaration content.
- AC-H3: Filtering by "School-to-parent contacts" shows sender, recipient guardian, channel and time for each contact.
- AC-H4: With an unaltered chain the badge shows "Integrity verified" with the entry count.
- AC-U1: Entries offer no edit or delete control, and a direct request to change or delete an entry is rejected. (REQ-017)
- AC-U2: Ms. Latifa, Ms. Maha, Ms. Hessa or Umm Saad opening the audit log URL see "Only the mudir can view the audit log", and the refused attempt is logged. (REQ-017)
- AC-U3: When the stored chain is altered outside the system, the badge shows "Integrity broken at entry 1,102".
- AC-U4: A date range with the end before the start is rejected with "End date must be on or after start date".
- AC-U5: The audit log offers no export or download; a direct export request is refused with "Exports are not available in the pilot" and the refused attempt is logged.

**User Story ID:** MUD-AUDIT-01  
**Priority:** Must · **Requirements:** REQ-017 · **Use cases:** UC-11

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Timestamp | Date-time to the second | Read-only |
| Actor | Name and role, or system job name (e.g. "Retention job") | Read-only |
| Action | Enum: contact / read / delegation / pass issue / pass scan / role change / consent withdrawal / purge / refused | Read-only |
| Record reference | Text, e.g. "Declaration D-2026-0042" (no content) | Read-only |
| Recipient guardian and channel | Text (contacts only) | Read-only (contacts) |
| Entry hash / chain position | System value | Read-only |
| Integrity badge | Enum: "Integrity verified · N entries" / "Integrity broken at entry N" | Read-only |
| Filter – event type | Enum: School-to-parent contacts / Reads of circumstance, case and attachment records / Delegations / Pass issues and scans / Role changes / Refused access / Retention purges | No |
| Filter – actor | Staff or guardian picker | No |
| Filter – date range | Date pair | No |

**Open Questions**

- Q1: Resolved as assumption → DEC-54 (verify V-04): audit entries are kept 2 years, references only, then removed with a signed checkpoint.

**Data Gaps**

—

---

## Configure data retention

**User Story**  
As the mudir, I can see and set how long each type of sensitive record is kept, and rely on a nightly job to delete or anonymise expired records with every purge logged, so that the school keeps only what it needs.

**Description**  
Retention shows one row per record type with its period and start event (D-22 defaults): excuse attachments 90 days after the decision; pickup passes 30 days after their window; declarations 30 days after the academic year ends; counseling cases 1 year after closing; messages 2 years; form responses and uploads 90 days after the form closes (DEC-58); audit log 2 years (DEC-54). The mudir can shorten a period but not lengthen it beyond the default, which is set centrally (DEC-57); the change shows how many records will be purged at the next run, needs confirmation, and is logged with old and new values. A nightly retention job (02:00) deletes or anonymises records at the end of their period: an excuse attachment is deleted and the excuse shows "Attachment removed – retention period ended"; a declaration's text and attachment are deleted, keeping only an anonymised count; a closed case is anonymised (student identity removed, status history kept); passes and messages are deleted. A record under an open dispute (OVR-DISP-01) is skipped with "Purge deferred – open dispute" and retried nightly. Every purge is written to the audit log.

In prototype demo mode, Retention › Mock clock lets the mudir set the simulated date and run the job; the panel is marked "Demo mode" and is hidden outside it, where the job uses the server clock.

**Roles**  
Mudir

**Preconditions**

- The mudir is signed in with the MUD role.
- Retention periods are configured (D-22 defaults).
- For the demo: demo mode is on and excuse E-2026-0311 for Lama was decided on 10 Dec 2026 with attachment "medical-report.jpg".

**Steps**

1. Mudir opens Retention.
2. System shows each record type with its period, start event and the next items due.
3. Mudir opens Mock clock, sets 11 Mar 2027 02:00 and taps Run retention job.
4. System deletes "medical-report.jpg" from E-2026-0311, keeps the excuse with "Attachment removed – retention period ended" and logs "11 Mar 2027 02:00 · Retention job · purged · E-2026-0311 attachment".
5. Mudir changes the message period from 2 years to 18 months and taps Save.
6. System shows "N records will be purged at the next nightly run" and asks for confirmation.
7. Mudir confirms.
8. System saves the new period, logs the change with old and new values and applies it from the next run.

**Post Conditions**

- Expired records are deleted or anonymised and each purge is logged.
- Any period change is logged and effective from the next run.

**Acceptance Criteria**

- AC-H1: With the mock clock at 11 Mar 2027 02:00, the job deletes the attachment "medical-report.jpg" of E-2026-0311 and the audit log contains "11 Mar 2027 02:00 · Retention job · purged · E-2026-0311 attachment". (REQ-048)
- AC-H2: After the purge, E-2026-0311 still exists and shows "Attachment removed – retention period ended".
- AC-H3: When D-2026-0042 reaches 31 Jul 2027, its text and attachment are deleted, only an anonymised count entry remains, and the purge is logged.
- AC-H4: A counseling case 1 year after closing is anonymised: the student identity is removed, the status history remains, and the purge is logged.
- AC-H5: Changing a period asks for confirmation showing the number of records affected, and the saved change is logged with old and new values.
- AC-U1: A record under an open dispute is skipped, the log shows "Purge deferred – open dispute", and it is retried at the next nightly run.
- AC-U2: A period that is empty, zero or not a whole number is rejected with "Enter a period of at least 1 day".
- AC-U3: Outside demo mode the Mock clock panel is not shown and a request to it is refused.
- AC-U4: A non-mudir opening Retention is refused with "Only the mudir can change retention settings".
- AC-U5: Changing the message period from 2 years to 3 years is refused with "Periods can only be shortened at school level"; shortening it to 18 months is accepted after confirmation.

**User Story ID:** MUD-RET-01  
**Priority:** Should · **Requirements:** REQ-048 · **Use cases:** UC-11

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Record type | Enum: Excuse attachment / Pickup pass / Declaration / Counseling case / Message / Form response and upload / Audit log entry | Read-only |
| Retention period | Integer with unit (days / months / years), ≥ 1 day and ≤ the central default | Yes |
| Start event | Enum: Decision / Pass window end / Academic year end + 30 days / Case closed / Sent / Form closed / Entry written | Read-only |
| Purge action | Enum: Delete / Anonymise | Read-only |
| Next items due | List: reference, due date | Read-only |
| Records affected by change | Integer | Read-only |
| Change log | Old value, new value, actor, date-time | Read-only |
| Mock clock date-time | Date-time (demo mode only) | Conditional (demo mode) |
| Purge log entry | Date-time · Retention job · purged/anonymised/deferred · reference | Read-only |

**Open Questions**

- Q1: Resolved as assumption → DEC-55 (verify V-04): the D-22 periods stand, with declarations treated as sensitive personal data.

**Data Gaps**

- DG-1: Whether purges must reach copies in Noor or notification provider logs. Working assumption: purges cover this system's copies only; Noor's official records are outside its retention scope; push payloads carry no content (DEC-35), so provider logs hold nothing to purge.

---

# Cross-Service Dependencies

- ABS-REVIEW-01: excuses pending over 1 school day and chronic absentees feed the dashboard; excuse attachments are purged by retention.
- MSG-THREAD-01 and MSG-MEET-01: staff replies past expected time; contacts and meeting requests are logged.
- CAS-MANAGE-01: overdue cases feed the dashboard as reference and owner only (D-21); cases are anonymised by retention.
- FRM-TRACK-01: forms not returned before the deadline feed the dashboard.
- PCK-REQUEST-01, PCK-PASS-01 and PCK-GATE-01: today's pickups; pass issues and scans are logged; passes are purged by retention.
- PCK-SLOT-01: published visit slots become bookable in the parent app.
- CIR-REVIEW-01: Care overview counts with D-18 suppression; declaration reads are logged.
- FAM-DELEG-01 and FAM-DELEG-02: delegations are logged; caregivers excluded from announcements.
- OVR-DISP-01: open disputes defer purges; unanswered disputes reach the dashboard (D-07).
- MSG-NOTIF-01: announcements are Info tier and follow the daily digest.
