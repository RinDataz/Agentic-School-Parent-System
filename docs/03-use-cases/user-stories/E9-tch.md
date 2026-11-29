# E9 · Teacher Console: User Story Specification

## Document Metadata

| Field | Value |
|---|---|
| Target release | Pilot |
| Epic | **Teacher Console** (E9) |
| Document status | Reviewed · decisions DEC-26–DEC-91 applied |
| Product Owner | Rinad Almjishai |
| Product Reviewer | Review Board |
| Product Designer | — |

## Purpose

Defines the teacher console functions for the pilot: recording attendance per period and publishing assignments and grades with optional comments, all synced to the Noor mock as the system of record. It is written for the teacher console, Noor integration and parent app teams, and for test.

## Rationale

Parent tasks are split across several platforms (F-01), and Gate 2 operations review (OPS-02) warned that entering attendance and grades both here and in Noor would mean double entry and figures that don't match. Noor therefore stays the official record: the console writes to the Noor mock, and parents see a figure only after Noor confirms it, labelled with its source and sync time (REQ-040).

## Personas

- Teacher (Ms. Hessa)
- Parent / guardian (Noura, Khalid)
- Wakeela shuoon al-tullab (Ms. Latifa)
- Murshida (Ms. Maha)

---

# User Stories

| User Story ID | Story | Priority | Requirements | Use cases |
|---|---|---|---|---|
| TCH-ATT-01 | Record attendance per period | Should | REQ-027 | UC-08 |
| TCH-GRADE-01 | Publish assignments and grades | Should | REQ-028 | UC-08 |

---

## Record attendance per period

**User Story**  
As a teacher, I can record attendance for each period from my class register, synced to Noor, so that parents see an absence the same day and I never enter it twice.

**Description**  
The class register opens for a class and period the teacher is assigned to, with one row per student and a Present / Absent toggle. Every student must be marked before saving. Saving sends the register to the Noor mock and shows a sync chip "Synced to Noor HH:MM". Parents see an absence only after Noor confirms it, within 5 minutes, labelled "Source: Noor · synced HH:MM"; the absence then appears in the parent's absences view with its excuse status (OVR-ABS-01) and can be excused (ABS-EXCUSE-01). If Noor is unreachable the register is kept locally, the chip shows "Not yet synced – retrying", the system retries every 2 minutes, nothing is shown to parents, and after 3 failed retries the teacher is alerted. A correction (absent to present) syncs the same way and replaces the parent view; Noor keeps both versions.

Period attendance entered here is a pilot-only feature. The register shows the 'needs care' marker only beside students the murshida has flagged for this teacher (CIR-REVIEW-01), never the reason. A teacher can correct her own register until 23:59 on the same school day; later corrections go through the wakeela, usually via a guardian's dispute (OVR-DISP-01) (DEC-89). Marks are Present or Absent only; there is no "Late" mark in the pilot (DEC-64).

**Roles**  
Teacher

**Preconditions**

- The teacher is signed in with the TCH role and assigned to the class and period (e.g. Ms. Hessa, 5/2, Period 1, Mathematics).
- The class roster is loaded from the Noor mock.
- The date is a school day (Sun–Thu, D-02).

**Steps**

1. Teacher opens Class 5/2 · Period 1 · Mathematics for Sunday 06 Dec 2026.
2. System shows the 25 students with Present / Absent toggles, unmarked, and Save disabled.
3. Teacher marks 24 students Present and Lama Absent, and taps Save at 07:15.
4. System saves the register, sends it to the Noor mock and shows "Synced to Noor 07:16" when Noor confirms. System shows Lama's period-1 absence in Noura's and Khalid's apps within 5 minutes, labelled "Source: Noor · synced 07:16".
5. At 07:40, Teacher changes Lama to Present and saves.
6. System syncs the correction, updates the parent view to present with the new sync time and keeps both versions in Noor history.

**Post Conditions**

- The register for that class, date and period is stored and confirmed by Noor.
- Parents see only Noor-confirmed attendance.

**Acceptance Criteria**

- AC-H1: Marking Lama absent for period 1 and saving makes the absence visible in Noura's app within 5 minutes of Noor's confirmation, labelled "Source: Noor · synced 07:16". (REQ-027)
- AC-H2: After a successful sync the register shows the chip "Synced to Noor 07:16".
- AC-H3: Correcting Lama to present syncs to Noor, and the parent view changes to present with the new sync time.
- AC-H4: A 'needs care' marker appears beside a student only when the murshida enabled it for this teacher, and it shows no reason.
- AC-U1: Opening the register of a class the teacher is not assigned to (e.g. 5/3) shows "You are not assigned to this class" and loads no student data.
- AC-U2: When the Noor mock is unreachable, the chip shows "Not yet synced – retrying", the system retries every 2 minutes, and parents see no absence until Noor confirms.
- AC-U3: After 3 failed retries the teacher receives the alert "Attendance for 5/2 Period 1 not synced to Noor".
- AC-U4: Save stays disabled while any student is unmarked, with the hint "Mark all 25 students before saving".
- AC-U5: A teacher whose role was removed is refused with "Access ended" when opening any register.
- AC-U6: On Mon 7 Dec, the 06 Dec Period 1 register opens read-only with "Corrections after the day go through the wakeela"; a direct change request is refused and logged.

**User Story ID:** TCH-ATT-01  
**Priority:** Should · **Requirements:** REQ-027 · **Use cases:** UC-08

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Class | Picker, teacher's assigned classes only | Yes |
| Date | Date (school day) | Yes (default today) |
| Period | Integer 1–7 with subject name | Yes |
| Student name | Text, from Noor roster | Read-only |
| Attendance mark | Enum: Present / Absent | Yes (per student) |
| 'Needs care' marker | Neutral icon with tooltip, no reason | Read-only (only when enabled for this teacher) |
| Sync status | Enum: "Synced to Noor HH:MM" / "Not yet synced – retrying" / "Sync failed" | Read-only |
| Recorded by and at | Teacher name, date-time | Read-only |
| Parent-facing label | Text "Source: Noor · synced HH:MM" | Read-only |

**Open Questions**

—

**Data Gaps**

- DG-1: Noor attendance write and confirmation payload. Working assumption: the mock accepts per-period marks and returns a confirmation time; a correction is stored as a new version and the previous one is kept.
- DG-2: Source and format of the per-day period timetable. Working assumption: the Noor mock timetable (ABS-NOTICE-01 DG-2).

---

## Publish assignments and grades

**User Story**  
As a teacher, I can publish assignments and record grades with an optional comment, so that parents see their child's progress with the context they need to help at home.

**Description**  
In Assessments the teacher creates an assessment (name, maximum score) for one of her classes and subject, enters a score per student and an optional comment of up to 300 characters, and taps Publish. The grades sync to the Noor mock; after Noor confirms, each grade appears in the parent's grades view for that subject with its comment and "Source: Noor · synced HH:MM" (OVR-GRADES-01). A grade saved without a comment publishes with no comment line. A changed published grade syncs as a correction and the parent view updates after the next Noor sync (D-25); grade disputes go to the grading teacher (D-07, OVR-DISP-01).

In Assignments the teacher publishes an assignment (title, description, due date, optional attachment per D-06) to one of her classes; it appears in the child summary of each student in that class for unrestricted guardians. Caregivers do not see grades or assignments under the 'view' or 'pickup' scopes. Grades can be saved as a draft per assessment; only "Publish" syncs them to Noor and makes them visible to parents (DEC-90). New assignments and grades are Info-tier notifications that go into the 16:00 digest (DEC-91).

**Roles**  
Teacher

**Preconditions**

- The teacher is signed in with the TCH role and assigned to the class and subject (e.g. Ms. Hessa, 5/2, Mathematics).
- The Noor mock is reachable for grades.

**Steps**

1. Teacher opens Assessments › New and enters "Fractions Quiz 2" with maximum score 20 for 5/2 Mathematics.
2. System shows the class list with a score field and an optional comment field per student.
3. Teacher enters 9 for Lama with the comment "Struggled with equivalent fractions; please review pages 34–36 at home" and taps Publish.
4. System validates the scores, syncs the grades to the Noor mock and, on confirmation, shows each grade in the parents' grades view with its comment and "Source: Noor · synced 07:22".
5. Teacher opens Assignments › New, enters the title "Fractions worksheet 3", the description, due date Wed 09 Dec 2026, and taps Publish.
6. System publishes the assignment to the child summary of each 5/2 student and notifies the unrestricted guardians at Info tier.

**Post Conditions**

- Grades are recorded in Noor and visible to guardians with optional comments.
- The assignment is visible to the class's guardians.

**Acceptance Criteria**

- AC-H1: A published grade "9/20" for "Fractions Quiz 2" with a comment appears in Noura's Mathematics grades view for Lama with that comment and "Source: Noor · synced 07:22". (REQ-028)
- AC-H2: A grade published without a comment appears with no comment line.
- AC-H3: A published assignment appears in the child summary of every 5/2 student, with title, description, due date and any attachment.
- AC-H4: Changing a published grade sends a correction to Noor, and the parent view shows the new score after the next Noor sync.
- AC-H5: Tapping "Save draft" on "Fractions Quiz 2" stores the scores and comments without syncing; the assessment shows "Draft · not visible to parents" and nothing reaches Noor or the parents until "Publish". (REQ-028)
- AC-U1: A score below 0 or above the maximum is rejected with "Score must be between 0 and 20" (using the assessment's maximum).
- AC-U2: A comment longer than 300 characters cannot be entered and the remaining-character count is shown.
- AC-U3: When the Noor mock is unreachable, grades show "Not yet synced – retrying" and are not shown to parents until Noor confirms.
- AC-U4: Creating an assessment or assignment for a class or subject the teacher is not assigned to is refused with "You are not assigned to this class".
- AC-U5: An assignment with a due date before today is rejected with "Due date must be today or later"; an attachment over 5 MB or not PDF, JPG or PNG is rejected with "Attach a PDF, JPG or PNG up to 5 MB".

**User Story ID:** TCH-GRADE-01  
**Priority:** Should · **Requirements:** REQ-028 · **Use cases:** UC-08

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Class and subject | Picker, teacher's assignments only | Yes |
| Assessment name | Text, max 80 characters | Yes |
| Assessment date | Date | Yes (default today) |
| Maximum score | Integer 1–100 | Yes |
| Score | Number 0 to maximum, one decimal | Conditional (per student to publish; blank means not graded) |
| Grade comment | Text, max 300 characters | No |
| Sync status | Enum: "Synced to Noor HH:MM" / "Not yet synced – retrying" | Read-only |
| Assignment title | Text, max 80 characters | Yes |
| Assignment description | Text, max 1,000 characters | Yes |
| Due date | Date, today or later | Yes |
| Assignment attachment | PDF / JPG / PNG, max 5 MB | No |
| Published by and at | Teacher name, date-time | Read-only |
| Assessment state | Enum: Draft, Published | Read-only |

**Open Questions**

—

**Data Gaps**

- DG-1: Noor grade write payload. Working assumption: numeric score and maximum per student per assessment; comments stay in this system (DEC-65).
- DG-2: Whether Noor holds assignments. Working assumption: no; assignments are stored in this app only and labelled with the teacher's name (OVR-CHILD-01 DG-2).

---

# Cross-Service Dependencies

- OVR-ABS-01 and ABS-EXCUSE-01: recorded absences appear in the parent's absences view and can be excused (D-05).
- OVR-GRADES-01: published grades and comments appear in the parent's grades view.
- OVR-CHILD-01: assignments appear in the child summary.
- OVR-DISP-01: grade disputes are routed to the grading teacher (D-07).
- CAS-RAISE-01: concerns are raised from the register and assessment rows.
- CIR-REVIEW-01: the 'needs care' marker is set by the murshida per teacher.
- MUD-ADMIN-01: class and subject assignments, and role removal ending access.
