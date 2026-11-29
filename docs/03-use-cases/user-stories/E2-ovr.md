# E2 · Child Overview: User Story Specification

## Document Metadata

| Field | Value |
|---|---|
| Target release | Pilot |
| Epic | **Child Overview** (E2) |
| Document status | Reviewed · decisions DEC-26–DEC-91 applied |
| Product Owner | Rinad Almjishai |
| Product Reviewer | Review Board |
| Product Designer | — |

## Purpose

This spec defines what a guardian sees about their children without leaving the app: the cross-child home inbox with its "All clear" state and easy mode, the one-screen child summary, grades with teacher comments, absences with excuse status, the timetable and school calendar, and the dispute of a wrong absence or grade. It is written for the design, engineering and test teams building the parent app and the staff side of disputes.

## Rationale

Discovery found that parents piece together their children's status from three or more platforms and chat groups (F-01), want verified information from the school rather than the child's version (F-08), and that older parents and parents of many children struggle most (F-07). Reviewers added that every view was per child, so a mother of 3 children in 2 schools opened 3 cards to learn nothing was wrong (PAR-03), that figures entered in two places would not match Noor (OPS-02), that a staff mistake became a permanent record with no way to dispute it (PAR-04), and that weak signal at school needs cached data with an 'updated at' time (PAR-07). These stories make Noor the labelled source of every figure and put every pending action one tap from the home screen.

## Personas

- Parent / guardian (Noura, working mother of Lama and Faisal in two schools; Khalid, travelling father)
- Older parent using easy mode (Abu Fahad, 58, father of five)
- Delegated caregiver with 'view' or 'pickup' permission (Sara)
- Teacher (Ms. Hessa, publishes grades, comments and assignments; answers grade disputes)
- Wakeela shuoon al-tullab (Ms. Latifa, answers absence disputes)
- Mudira (Ms. Nouf, receives overdue disputes)

---

# User Stories

| User Story ID | Story | Priority | Requirements | Use cases |
|---|---|---|---|---|
| OVR-HOME-01 | See what needs me across all children | Must | REQ-035, REQ-037, REQ-033 | UC-02 |
| OVR-CHILD-01 | View a child's summary | Must | REQ-004, REQ-040 | UC-02 |
| OVR-GRADES-01 | View grades with teacher comments | Should | REQ-005 | UC-02 |
| OVR-ABS-01 | View absences and their excuse status | Must | REQ-006 | UC-02, UC-03 |
| OVR-CAL-01 | View timetable and school calendar | Should | REQ-007 | UC-02 |
| OVR-DISP-01 | Dispute an absence or a grade | Should | REQ-044 | UC-04 |

---

## See what needs me across all children

**User Story**  
As a parent / guardian of several children, I can see on the home screen, with zero taps, every item that needs me across all my children and schools, sorted by deadline, and act on any of them in one tap, so that I know within seconds whether anything needs me today.

**Description**  
The home screen opens with a header count ("2 things need you") and a single cross-child inbox sorted by nearest deadline. Each item shows the child, a short title, the deadline and one action button, e.g. "Lama · Absence on Wed 25 Nov has no excuse · Excuse by Mon 30 Nov" with "Submit excuse", and "Faisal · Trip permission form · Due Wed 2 Dec" with "Open form". Deadlines come from the source: the form's own deadline, or for an unexcused absence the excuse window of 3 school days after the absence (D-05). Below the inbox each child has a card with today's attendance and its "Source: Noor · synced HH:MM" label (OVR-CHILD-01). Inbox items are things the guardian must do: an unexcused absence still inside its excuse window, an open form not yet submitted, an open meeting request, and a confidential declaration with "information requested" (shown only to the guardian who submitted it, with a neutral title). Excuse decisions, dispute outcomes, pickup decisions and passes are notifications and status labels, not inbox items, and Info items go to the digest (DEC-63). With nothing pending, the inbox reads "All clear" with the time of the last update.

The inbox is the same list for every guardian of a shared child: an item one guardian completes closes for the other, and the child card shows who did it. Items that a guardian's restriction flag forbids, and every household item for a caregiver, are never shown. Easy mode (chosen at onboarding or in Settings) shows base text of at least 20px, one row per child with a single status and icon, and at most 4 home actions, while keeping every task reachable. The home screen renders within 3 seconds on 4G (D-14); offline, it shows the last cached state.

**Roles**  
Parent / guardian, Parent / guardian in easy mode, Delegated caregiver (reduced home)

**Preconditions**

- The guardian is signed in and linked to at least one child (FAM-ONBOARD-01).
- Mock Noor data and school items (forms, excuses) exist for the linked children.

**Steps**

1. Guardian (Noura) opens the app at 12:30.
2. System renders the home screen within 3 seconds on 4G with no tap needed: the header "2 things need you", the inbox sorted by nearest deadline (child, title, deadline, action button) and one card per child with today's status and "Source: Noor · synced 12:15".
3. Guardian taps "Submit excuse" on the item "Lama · Absence on Wed 25 Nov has no excuse".
4. System opens the excuse form for that absence directly, with the absence pre-filled (ABS-EXCUSE-01).
5. Guardian sends the excuse and returns to the home screen.
6. System removes the item from the inbox of every guardian of Lama and updates the header to "1 thing needs you".

**Post Conditions**

- The guardian has seen, with zero taps, whether anything needs them for any child.
- Every item acted on is closed for every guardian of that child.

**Acceptance Criteria**

- AC-H1: A parent of 3 children in 2 schools sees, on opening the app and with zero taps, every pending item with its child, title, deadline and action button, or "All clear"; the home screen renders within 3 seconds on a 4G profile. (REQ-035, REQ-037)
- AC-H2: Inbox items are sorted by nearest deadline first across all children and schools; an unexcused absence takes its deadline from the excuse window (3 school days after the absence, D-05) and a form from its own deadline. (REQ-037)
- AC-H3: Tapping an item's action button opens that item's action in one tap (e.g. "Submit excuse" opens the excuse form for that exact absence; "Open form" opens that form). (REQ-035)
- AC-H4: When no item is pending, the inbox shows "All clear" with a check icon and the time of the last update, above the child cards. (REQ-037)
- AC-H5: An item completed by one guardian disappears from every guardian's inbox for that child, and the child card shows who completed it and when, e.g. "Trip form submitted by Khalid · 11:58".
- AC-H6: With more than 10 pending items, the inbox shows the 5 nearest deadlines and "Show all 12"; the header always shows the full count.
- AC-H7: Turning on easy mode raises the base text to at least 20px and shows one row per child with the status "Needs you" or "All clear" and an icon, and at most 4 home actions ("My children", "Excuses", "Messages", "Pickup"); every task available in standard mode stays reachable from those rows and actions. (REQ-033)
- AC-U1: When offline, the home screen shows the last cached inbox and cards with the banner "You are offline · Updated 12:15"; an action that needs the school opens a saved draft that is sent when the connection returns.
- AC-U2: A caregiver's home shows only the children delegated to them, with only the permitted information (today's attendance, timetable, pickups); no household inbox items are shown and other children of the household do not appear.
- AC-U3: Items and actions that a guardian's restriction flag forbids (e.g. pickup for a 'no pickup' guardian) never appear in the inbox or in the easy-mode "Pickup" action for that child, and nothing on the screen reveals the flag; a declaration's "information requested" item appears only in the submitting guardian's inbox, titled "Confidential declaration · information requested".

**User Story ID:** OVR-HOME-01  
**Priority:** Must · **Requirements:** REQ-035, REQ-037, REQ-033 · **Use cases:** UC-02

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Pending count | Integer, header text "N things need you" | Read-only |
| Item child | Child first name | Read-only |
| Item type | Enum: Unexcused absence / School form / Meeting request / Declaration: information requested (submitter only) | Read-only |
| Item title | Text up to 60 characters, e.g. "Absence on Wed 25 Nov has no excuse" | Read-only |
| Item deadline | Date, e.g. "Excuse by Mon 30 Nov" / "Due Wed 2 Dec" | Read-only |
| Item action | Button label, e.g. "Submit excuse", "Open form" | Read-only |
| Child card status | Enum: Present / Absent / Not available from Noor, with "Source: Noor · synced HH:MM" | Read-only |
| Completed-by note | Text "<item> submitted by <guardian> · HH:MM" | Conditional (when another guardian completed an item today) |
| All clear state | Check icon, "All clear", last update time | Conditional (when pending count is 0) |
| Easy mode | Boolean; default from onboarding text-size choice | Yes |
| Easy-mode row status | Enum: Needs you / All clear, with icon | Conditional (when easy mode is on) |
| Offline banner | Text "You are offline · Updated HH:MM" | Conditional (when offline) |

**Open Questions**

- Q2: Resolved as assumption → DEC-60 (verify V-01, V-03): the deadline stays 3 school days and the action stays "Submit excuse" in this app.

**Data Gaps**

- DG-1: An aggregated pending-items feed across two schools. Working assumption: each school's items are fetched in parallel and merged on the device; the 3-second target applies to the first full render, and a school that has not answered by then shows a placeholder row "Loading Al-Fajr…" that fills in when it arrives.

---

## View a child's summary

**User Story**  
As a parent / guardian, I can open one screen per child that shows today's attendance, unexcused absences this term, the latest grades and assignments due this week, each labelled with its Noor source and sync time, so that I get the school's verified picture without opening another app.

**Description**  
Tapping a child card opens the child summary with four sections on one screen: "Today's attendance" (e.g. "Present, periods 1–4 so far"), "Unexcused absences this term" (count), "Latest grades" (the three most recent grades, e.g. "Mathematics 18/20, Science 6/10, Arabic Language 19/20") and "Due this week" (assignments with subject, title and due date). Each section opens its detail view: Absences (OVR-ABS-01), Latest grades (OVR-GRADES-01), Timetable (OVR-CAL-01). The summary also offers "Notify the school of a future absence" (ABS-NOTICE-01) and "Add a caregiver" (FAM-DELEG-01).

Noor is the system of record for attendance and grades. Every attendance and grade figure on every screen carries the reusable label "Source: Noor · synced HH:MM". If Noor has not synced for more than 2 hours, figures keep their labels and a banner reads "School data may be out of date. Last update 07:05." (D-13). A figure without a sync time is never shown; "Not available from Noor" appears instead. Assignments come from teachers in the app (TCH-GRADE-01) and are labelled with the teacher's name rather than Noor. A caregiver sees only today's attendance and the timetable and pickup entry points. The pilot records Present or Absent per period only; there is no "Late" status (DEC-64).

**Roles**  
Parent / guardian, Delegated caregiver (reduced summary)

**Preconditions**

- The guardian is signed in and linked to the child.
- Mock Noor data for the child has been synced at least once.

**Steps**

1. Guardian (Noura) taps the card "Lama" on the home screen.
2. System shows Lama's summary on one screen: "Today's attendance: Present, periods 1–4 so far", "Unexcused absences this term: 1", "Latest grades: Mathematics 18/20, Science 6/10, Arabic Language 19/20", each labelled "Source: Noor · synced 12:15", and "Due this week" with 2 assignments.
3. Guardian taps a section, e.g. "Latest grades".
4. System opens that section's detail view (OVR-GRADES-01, OVR-ABS-01 or OVR-CAL-01) for the same child, keeping the Noor labels.

**Post Conditions**

- The guardian has seen the child's four status sections, each figure with its source and sync time.
- No attendance or grade figure was shown without a source label.

**Acceptance Criteria**

- AC-H1: The child summary shows the four sections "Today's attendance", "Unexcused absences this term", "Latest grades" and "Due this week" on one screen, populated from mock data, with no navigation to another app. (REQ-004)
- AC-H2: "Today's attendance" shows the status and the periods recorded so far (e.g. "Present, periods 1–4 so far"); "Latest grades" shows the three most recent grades with subject and score (e.g. "Mathematics 18/20"). (REQ-004)
- AC-H3: "Due this week" lists each assignment due from Sunday to Thursday of the current week with subject, title and due date (e.g. "Science: water cycle poster · Tue 1 Dec"); with none, it shows "No assignments due this week" instead of an empty area.
- AC-H4: No attendance or grade figure appears on the home cards, summary, grades or absences screens without a "Source: Noor · synced HH:MM" label. (REQ-040)
- AC-H5: Tapping a section opens its detail view for the same child in one tap.
- AC-U1: If Noor has not synced for more than 2 hours, every figure keeps its own label (e.g. "Source: Noor · synced 07:05") and the banner "School data may be out of date. Last update 07:05." is shown. (REQ-040)
- AC-U2: If the Noor feed returns a figure without a sync time, or a section fails to load, that figure shows "Not available from Noor" (with "Try again" on a load failure) and the other sections still render. (REQ-040)
- AC-U3: When offline, the last cached summary is shown with the banner "You are offline · Updated 12:15", and every figure keeps its Noor label.
- AC-U4: A caregiver opening a delegated child sees only "Today's attendance" and the timetable and pickup entry points; unexcused count, grades and assignments are not shown, and server requests for them are refused.
- AC-U5: Opening a child the user is not linked to (e.g. via a modified deep link) shows "You don't have access to this child.", returns no child data and logs the attempt.

**User Story ID:** OVR-CHILD-01  
**Priority:** Must · **Requirements:** REQ-004, REQ-040 · **Use cases:** UC-02

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Child name, grade, class, school | Text, e.g. "Lama · Grade 5 · 5/2 · Al-Yasmeen Primary School for Girls" | Read-only |
| Today's attendance status | Enum: Present / Absent / Not recorded yet / Not available from Noor | Read-only |
| Periods recorded today | Range text, e.g. "periods 1–4 so far" | Read-only |
| Unexcused absences this term | Integer | Read-only |
| Latest grades | Up to 3 entries: subject, score/maximum (LTR, e.g. "18/20") | Read-only |
| Assignment | Subject, title (up to 80 characters), due date, teacher name | Read-only |
| Noor source label | Text "Source: Noor · synced HH:MM"; variants: stale (>2 hours), missing | Read-only |
| Stale-data banner | Text "School data may be out of date. Last update HH:MM." | Conditional (when last sync > 2 hours) |
| Offline banner | Text "You are offline · Updated HH:MM" | Conditional (when offline) |

**Open Questions**

—

**Data Gaps**

- DG-1: Mock Noor attendance and grades payload. Working assumption: one sync time per school feed, applied to every figure from that feed; "periods so far" is the list of periods with a recorded mark today.
- DG-2: Where assignments are mastered in the pilot. Working assumption: in this app only (TCH-GRADE-01), labelled with the teacher's name rather than the Noor source label.

---

## View grades with teacher comments

**User Story**  
As a parent / guardian, I can see my child's grades for every subject this term with the teacher's comment where there is one, so that I understand how my child is doing in each subject from the school's own record.

**Description**  
The grades view lists every subject the child takes this term, each with its latest grade, the assessment name and, where one exists, the teacher's comment with the teacher's name, e.g. "Mathematics 18/20 · Ms. Hessa: 'Excellent work on fractions'". Subjects without a comment show the grade only; subjects without any grade yet show "No grade yet". Comments are mastered in this system (TCH-GRADE-01) and labelled "Comment · Ms. Hessa · 06 Dec", while the grade keeps its Noor label (DEC-65). Comments longer than 2 lines show the first 2 lines and "Read more", expanding in place. Tapping a subject shows every grade recorded for it this term, newest first.

Every grade carries "Source: Noor · synced HH:MM" and follows the stale, missing and offline rules of OVR-CHILD-01. Each grade offers the secondary action "I think this is wrong" (OVR-DISP-01); a grade under dispute shows its dispute label next to the grade, not in place of it. Caregivers have no access to grades.

**Roles**  
Parent / guardian

**Preconditions**

- The guardian is signed in and linked to the child.
- Mock Noor data holds the child's subjects and grades for the current term.

**Steps**

1. Guardian (Noura) taps "Latest grades" on Lama's summary.
2. System lists every subject Lama takes this term with its latest grade, assessment name, teacher comment where one exists and "Source: Noor · synced 12:15".
3. Guardian taps the subject "Mathematics".
4. System shows every Mathematics grade this term, newest first, each with assessment name, date, score, comment where one exists and its Noor label, and the secondary action "I think this is wrong".

**Post Conditions**

- The guardian has seen every subject's grades with any teacher comments, each with its Noor source and sync time.

**Acceptance Criteria**

- AC-H1: The grades view lists every subject the child takes this term, including subjects with no grade yet, which show "No grade yet". (REQ-005)
- AC-H2: Where the data has a teacher comment, it is shown with the teacher's name next to the grade (e.g. "Mathematics 18/20 · Ms. Hessa: 'Excellent work on fractions'"); a grade without a comment shows the grade only, with no empty placeholder. (REQ-005)
- AC-H3: A comment longer than 2 lines shows the first 2 lines and "Read more", which expands the full comment in place without leaving the screen.
- AC-H4: Tapping a subject lists every grade for it this term, newest first, with assessment name, date, score/maximum and comment where one exists.
- AC-H5: Every grade shows "Source: Noor · synced HH:MM"; a grade a teacher publishes with a comment (TCH-GRADE-01) appears after the next Noor sync with the new sync time.
- AC-H6: Each grade offers "I think this is wrong" as a secondary action; a grade under dispute shows "Under review · reply due <date>" beside the grade, which keeps its own value.
- AC-U1: If Noor is more than 2 hours stale the stale banner is shown; a grade without a sync time shows "Not available from Noor" instead of the score; offline, the last cached grades show with "You are offline · Updated HH:MM".
- AC-U2: A caregiver sees no grades entry point, and a server request for grades by a caregiver is refused and logged.

**User Story ID:** OVR-GRADES-01  
**Priority:** Should · **Requirements:** REQ-005 · **Use cases:** UC-02

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Subject | Text, e.g. "Mathematics", "Arabic Language" | Read-only |
| Assessment name | Text, e.g. "Quiz 3" | Read-only |
| Assessment date | Date | Read-only |
| Score | Number / maximum, shown as an LTR run (e.g. "18/20"), or "No grade yet" | Read-only |
| Teacher name | Text, e.g. "Ms. Hessa" | Conditional (when a comment exists) |
| Teacher comment | Text up to 300 characters (TCH-GRADE-01); 2-line preview with "Read more"; labelled with teacher name and date | Conditional (when the data has one) |
| Noor source label | Text "Source: Noor · synced HH:MM" | Read-only |
| Dispute label | Text, e.g. "Under review · reply due Thu 3 Dec" | Conditional (when a dispute is open or closed on the grade) |

**Open Questions**

- Q1: Resolved as assumption → DEC-65 (verify V-06): comments are stored in this system with their own label; the grade keeps "Source: Noor".

**Data Gaps**

- DG-1: Mock Noor grades payload. Working assumption: the mock returns the term's subject list and assessment IDs that stay stable across syncs; comments come from this system (DEC-65).

---

## View absences and their excuse status

**User Story**  
As a parent / guardian, I can see every absence this term with its date, its periods and its excuse status, so that I know which absences still need an excuse and what the school decided on the others.

**Description**  
The absences view lists every absence recorded in Noor this term, newest first, with date, periods and one of four status badges: "Unexcused", "Excuse submitted", "Excused" or "Rejected". Badges differ by icon and text, not colour alone. Planned-absence notices sent in advance (ABS-NOTICE-01) appear as their own rows, e.g. "Planned absence · Wed 2 Dec · Notice sent", until Noor records the absence.

Tapping an absence opens its detail with the actions its status allows. An unexcused absence within the excuse window (3 school days, D-05) offers "Submit excuse" (ABS-EXCUSE-01) and shows the deadline. "Excuse submitted" shows who sent it and when. "Excused" shows who decided and when, including a mudira override. "Rejected" shows the wakeela's reason in full and offers only "Message the school", since appeals are not in the pilot (D-24). Every absence also offers the secondary action "I think this is wrong" (OVR-DISP-01), and a dispute label sits beside the badge, never in place of it. An excuse saved offline keeps the badge "Unexcused" and adds the chip "Excuse waiting to send" until it is sent (DEC-66). Caregivers see dates, periods and badges but no actions.

**Roles**  
Parent / guardian, Delegated caregiver (read-only list)

**Preconditions**

- The guardian is signed in and linked to the child.
- Mock Noor data holds the child's absences for the current term.

**Steps**

1. Guardian (Noura) taps "Absences" on Lama's summary.
2. System lists each absence this term, newest first, with date, periods, status badge and "Source: Noor · synced 12:15", e.g. "Wed 25 Nov · Periods 1–7 · Unexcused" and "Tue 3 Nov · Periods 1–2 · Excused".
3. Guardian taps "Wed 25 Nov · Periods 1–7 · Unexcused".
4. System shows the absence detail with "Excuse by Mon 30 Nov", the primary action "Submit excuse" and the secondary action "I think this is wrong".

**Post Conditions**

- The guardian has seen every absence this term with its status, and can act on any absence that still needs an excuse.

**Acceptance Criteria**

- AC-H1: The absence list shows every absence this term with its date, its periods and a status badge reading exactly one of "Unexcused", "Excuse submitted", "Excused" or "Rejected". (REQ-006)
- AC-H2: Each of the four badges has its own icon and text and meets 4.5:1 contrast, so no status relies on colour alone.
- AC-H3: An unexcused absence within the excuse window shows its deadline (e.g. "Excuse by Mon 30 Nov") and the primary action "Submit excuse", which opens the excuse form for that absence.
- AC-H4: "Excuse submitted" shows the submitter and time (e.g. "Khalid · Sun 29 Nov 10:05") and "View excuse"; "Excused" shows the decider and time (e.g. "Excused · Ms. Latifa · Mon 30 Nov 08:20"), and an override shows "Excused by the mudira".
- AC-H5: "Rejected" shows the wakeela's reason in full, never truncated, with "Message the school" as the only follow-up action; no appeal action is offered.
- AC-H6: A planned-absence notice appears as "Planned absence · <date> · Notice sent" and is not counted in "Unexcused absences this term".
- AC-H7: A disputed absence shows the dispute label (e.g. "Under review · reply due Thu 3 Dec") beside its status badge, which keeps its Noor status.
- AC-U1: Once the excuse window has passed, an unexcused absence shows no "Submit excuse" action and reads "The time to excuse this absence has passed. You can message the school."
- AC-U2: A caregiver with 'view' or 'pickup' permission sees dates, periods and badges only, with no "Submit excuse", "I think this is wrong" or rejection reason.
- AC-U3: Stale, missing and offline data follow OVR-CHILD-01: the stale banner when Noor is more than 2 hours old, "Not available from Noor" for an absence without a sync time, and the cached list with "You are offline · Updated HH:MM" offline; an excuse saved offline keeps the badge "Unexcused" with the chip "Excuse waiting to send".

**User Story ID:** OVR-ABS-01  
**Priority:** Must · **Requirements:** REQ-006 · **Use cases:** UC-02, UC-03

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Absence date | Date, e.g. "Wed 25 Nov 2026" (LTR run) | Read-only |
| Periods | Range or list, e.g. "Periods 1–7" | Read-only |
| Status badge | Enum: Unexcused / Excuse submitted / Excused / Rejected | Read-only |
| Excuse deadline | Date: absence date + 3 school days (D-05) | Conditional (when Unexcused) |
| Excuse submitted by / at | Guardian name and date-time | Conditional (when an excuse exists) |
| Decided by / at | Staff name (wakeela or mudira) and date-time | Conditional (when Excused or Rejected) |
| Override marker | Text "Excused by the mudira" / "Rejected by the mudira" | Conditional (when overridden) |
| Rejection reason | Text up to 300 characters, shown in full | Conditional (when Rejected) |
| Planned-absence row | Date, "All day" or periods, "Notice sent" | Conditional (when a notice exists) |
| Dispute label | Text, e.g. "Under review · reply due Thu 3 Dec" | Conditional (when a dispute exists) |
| Noor source label | Text "Source: Noor · synced HH:MM" | Read-only |
| Offline excuse chip | Text "Excuse waiting to send" | Conditional (when an excuse draft is waiting to send) |

**Open Questions**

- Q1: Resolved as assumption → DEC-59 and DEC-60 (verify V-01, V-03): 3-school-day window and the wakeela as decider are used as working values.

**Data Gaps**

- DG-1: Which system masters "Excused". Working assumption: Noor masters the absence and this system masters the excuse status; at each sync the absence is matched by its Noor ID and keeps its excuse status.

---

## View timetable and school calendar

**User Story**  
As a parent / guardian, I can see my child's weekly timetable and the school calendar of upcoming exams, holidays and events, so that I can plan around the school week without asking my child.

**Description**  
The timetable shows the current school week, Sunday to Thursday, with the subject for each period; in Arabic the columns run right to left with Sunday at the right. On Friday and Saturday it shows the coming week. Below it, the school calendar lists upcoming items of the child's own school by date, each typed as Exam, Holiday or Event, e.g. "Mid-term exams: Sun 6 Dec – Thu 10 Dec", "Holiday: Thu 17 Dec", "Open day: Tue 22 Dec". A holiday that falls in the shown week marks that day "Holiday" in the timetable. Tapping an item shows its detail.

With children in two schools, each child's view shows only that child's school calendar. A caregiver sees the timetable of the delegated child only; the calendar is hidden for caregivers, since the 'view' scope is attendance, timetable and pickups only (REQ-002, DEC-67). Offline, the last cached timetable and calendar are shown with their 'updated at' time.

**Roles**  
Parent / guardian, Delegated caregiver (timetable only)

**Preconditions**

- The guardian is signed in and linked to the child.
- The child's school has a published timetable and calendar in the mock data.

**Steps**

1. Guardian (Noura) taps "Timetable" on Lama's summary.
2. System shows Lama's timetable for the current week, Sunday to Thursday, with the subject per period, and below it Al-Yasmeen's upcoming calendar items sorted by date with their type.
3. Guardian taps "Mid-term exams: Sun 6 Dec – Thu 10 Dec".
4. System shows the item detail: title, type "Exam", date range and the school's description.

**Post Conditions**

- The guardian has seen the child's 5-day timetable and the upcoming calendar items of the child's school.

**Acceptance Criteria**

- AC-H1: The timetable shows 5 school days, Sunday to Thursday, with the subject for each period; in Arabic Sunday is the rightmost column. (REQ-007)
- AC-H2: The calendar lists upcoming exams, holidays and events of the child's school sorted by date, each with its type, and shows upcoming exam dates such as "Mid-term exams: Sun 6 Dec – Thu 10 Dec". (REQ-007)
- AC-H3: Each child's calendar shows only that child's school's items; Lama's view never shows Al-Fajr items and Faisal's never shows Al-Yasmeen items.
- AC-H4: On Friday or Saturday the timetable shows the coming week, and a holiday that falls in the shown week marks that day "Holiday" instead of its periods.
- AC-H5: Tapping a calendar item opens its detail with title, type, date or date range and description.
- AC-U1: With no upcoming items the calendar shows "No upcoming exams, holidays or events"; with no published timetable the timetable shows "The timetable isn't available yet."
- AC-U2: When offline, the last cached timetable and calendar are shown with "You are offline · Updated HH:MM".
- AC-U3: A caregiver sees the delegated child's timetable only, with no calendar section; outside the delegation window the timetable is not available to them.

**User Story ID:** OVR-CAL-01  
**Priority:** Should · **Requirements:** REQ-007 · **Use cases:** UC-02

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Week shown | Date range Sunday–Thursday | Read-only |
| Day | Enum: Sunday / Monday / Tuesday / Wednesday / Thursday | Read-only |
| Period number and time | Integer 1–7 with start–end time (LTR run) | Read-only |
| Subject | Text | Read-only |
| Holiday marker | Text "Holiday" in place of a day's periods | Conditional (when the day is a holiday) |
| Calendar item title | Text up to 80 characters | Read-only |
| Calendar item type | Enum: Exam / Holiday / Event | Read-only |
| Calendar item date(s) | Date or date range | Read-only |
| Calendar item description | Text up to 500 characters | No |
| Offline banner | Text "You are offline · Updated HH:MM" | Conditional (when offline) |

**Open Questions**

—

**Data Gaps**

- DG-1: Source of the timetable and the school calendar. Working assumption: the timetable comes from the Noor mock and the calendar is entered by the school in this system; neither is an attendance or grade figure, so neither needs the Noor sync label, but both show "Updated HH:MM" offline.

---

## Dispute an absence or a grade

**User Story**  
As a parent / guardian, I can dispute an absence or a grade I believe is wrong and get a reasoned answer by a known date, so that my child's official record is accurate without a school visit.

**Description**  
From an absence or grade detail, the guardian taps the secondary action "I think this is wrong". The form "Dispute a record" shows the record pre-filled and read-only (e.g. "Lama · Absence · Mon 30 Nov 2026 · Period 3 · Source: Noor · synced 14:00"), a required field "What is wrong?" (up to 500 characters), an optional attachment (PDF, JPG or PNG, up to 5 MB, D-06) and the due date "The school will reply by Thu 3 Dec." The due date is 3 school days after the send time, counting Sunday to Thursday only and skipping holidays in the school calendar.

Absence disputes go to the wakeel shuoon al-tullab of the child's school; grade disputes go to the teacher who recorded the grade (D-07). If the recording teacher no longer teaches that class and subject, the dispute goes to the teacher who now does, or to the wakeel if there is none, with the same due date (DEC-68). Staff at the other school never see them. Both guardians see "Under review · reply due <date>" beside the record's own badge. The responder records "Corrected" or "Upheld" with a required reason, which both guardians see in full with the responder's name and time. A correction is made in Noor, so the record shows "Corrected · waiting for Noor update" until the next sync (D-25). A dispute without an outcome after 3 school days becomes "Response overdue" and goes to the mudira's exceptions list (D-07, MUD-DASH-01). There is one open dispute per record, and a closed dispute cannot be reopened in the pilot. Excuse decisions cannot be disputed here (D-24).

**Roles**  
Parent / guardian, Wakeel shuoon al-tullab (absence disputes), Teacher (grade disputes), Mudira (overdue disputes)

**Preconditions**

- The guardian is signed in and linked to the child.
- The absence or grade is shown in the app with its Noor label (OVR-ABS-01, OVR-GRADES-01).
- No dispute is open on that record.

**Steps**

1. Guardian (Noura) opens "Mon 30 Nov · Period 3 · Unexcused" on Lama's absence list and taps "I think this is wrong".
2. System opens "Dispute a record" with the record pre-filled and read-only, the required field "What is wrong?", the optional attachment and "The school will reply by Thu 3 Dec."
3. Guardian types "Lama was at the Quran competition rehearsal in the school hall during period 3, supervised by school staff." and taps "Send dispute".
4. System records the dispute with submitter and time, shows "Under review · reply due Thu 3 Dec" on the record to both guardians, and places it in Ms. Latifa's "Disputes" queue with the due date.
5. Wakeela (Ms. Latifa) checks with the recording teacher, corrects the attendance in Noor, selects "Corrected" and enters the reason "Lama attended the Quran competition rehearsal with school approval. Attendance corrected in Noor."
6. System closes the dispute with responder and time, notifies both guardians "Your dispute about Lama's absence on Mon 30 Nov: Corrected.", shows "Corrected · Ms. Latifa · Tue 1 Dec 09:40" with the reason and "waiting for Noor update", and after the next Noor sync removes the absence and updates the count with the new sync label.

**Post Conditions**

- The dispute is recorded with its record, text, submitter and times, and is closed with an outcome and a reason, or flagged overdue.
- Both guardians see the outcome; a corrected figure shows only after the Noor sync, with its new sync time.

**Acceptance Criteria**

- AC-H1: After a dispute is sent, both guardians see "Under review" on the absence, and after the responder records an outcome they see "Corrected" or "Upheld" with the responder's name, the time and the full reason. (REQ-044)
- AC-H2: The reply-due date is 3 school days after the send time, counting Sunday to Thursday only and skipping school-calendar holidays: a dispute sent Mon 30 Nov 17:05 shows "Thu 3 Dec", one sent Thu 3 Dec 21:30 shows "Tue 8 Dec". (REQ-044)
- AC-H3: An absence dispute appears only in the queue of the wakeel of the child's school; a grade dispute appears only in the queue of the teacher who recorded the grade, or, if she no longer teaches that class and subject, of the teacher who now does (the wakeel if none), with the due date unchanged; staff at the other school never see either.
- AC-H4: A "Corrected" record shows "Corrected · waiting for Noor update" until the next Noor sync; after it, the corrected figure (or the removed absence) appears with the new "Source: Noor · synced HH:MM" label. An "Upheld" record keeps its original value.
- AC-U1: Sending with an empty "What is wrong?" keeps the form, moves focus to the field and shows "Tell the school what is wrong" (announced to screen readers); typing stops at 500 characters with a visible counter; a file that is not PDF, JPG or PNG or is over 5 MB shows "Attach a PDF, JPG or PNG up to 5 MB" and keeps the rest of the form.
- AC-U2: If no outcome is recorded by the end of the third school day, the dispute is marked "Response overdue", appears on the mudira's exceptions dashboard with the responder as owner, and both guardians see "Reply overdue · referred to the mudira". (REQ-044)
- AC-U3: Staff cannot save "Corrected" or "Upheld" with an empty reason; the dispute stays "Under review".
- AC-U4: If a dispute is already open on the record, the other guardian sees "Khalid disputed this record on Mon 30 Nov at 16:50 · Under review · reply due Thu 3 Dec" with "View dispute" and no new form; a closed dispute cannot be reopened, and the record offers "Message the school" instead.
- AC-U5: Caregivers see no dispute action, and an excuse decision cannot be disputed: on a rejected excuse the app shows "Appeals of excuse decisions are not available yet. You can message the school."
- AC-U6: When offline, "Send dispute" saves a draft and shows "Waiting for connection"; the dispute is sent when the connection returns, and the due date is calculated from the actual send time.

**User Story ID:** OVR-DISP-01  
**Priority:** Should · **Requirements:** REQ-044 · **Use cases:** UC-04

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Record reference | Child, record type, date, period or assessment, value, Noor label (e.g. "Lama · Absence · Mon 30 Nov 2026 · Period 3 · Source: Noor · synced 14:00") | Read-only |
| Record type | Enum: Absence / Grade | Read-only |
| What is wrong? | Text, 1–500 characters | Yes |
| Attachment | File: PDF, JPG or PNG, up to 5 MB, one file | No |
| Reply due date | Date: send time + 3 school days | Read-only |
| Dispute status | Enum: Draft (offline) / Under review / Response overdue / Corrected / Upheld | Read-only |
| Submitted by / at | Guardian name and date-time | Read-only |
| Assigned responder | Staff user: wakeel of the child's school (absence) or recording teacher (grade) | Read-only |
| Outcome (staff) | Enum: Corrected / Upheld | Yes (to close) |
| Outcome reason (staff) | Text, 1–500 characters, shown to both guardians in full | Yes (to close) |
| Responded by / at | Staff name and date-time | Read-only |
| Noor update status | Enum: Waiting for Noor update / Updated HH:MM | Conditional (when Corrected) |

**Open Questions**

- Q1: Resolved as assumption → DEC-59 (verify V-01): absence disputes go to the wakeela.

**Data Gaps**

- DG-1: Stable Noor record identifiers for absences and grades. Working assumption: the mock keeps the same record ID through a correction and re-sync.
- DG-2: The school calendar feed used to skip holidays. Working assumption: as OVR-CAL-01 DG-1 (school-entered calendar).

---

# Cross-Service Dependencies

- All E2 stories depend on FAM-ONBOARD-01 (account and linked children) and on FAM-GUARD-01 (shared state across guardians, restriction flags).
- Caregiver views in OVR-HOME-01, OVR-CHILD-01, OVR-ABS-01 and OVR-CAL-01 follow the scope granted in FAM-DELEG-01 and end on FAM-DELEG-02.
- OVR-HOME-01 and OVR-ABS-01 link into ABS-EXCUSE-01 (submit excuse) and ABS-NOTICE-01 (planned absence); excuse decisions come from ABS-REVIEW-01.
- OVR-HOME-01 shows form items from FRM-FILL-01 and meeting requests from MSG-MEET-01; Info items are routed to the digest in MSG-NOTIF-01.
- Attendance and grades come from mock Noor, fed in the pilot by TCH-ATT-01 and TCH-GRADE-01; the offline 'updated at' behaviour matches PCK-PASS-01.
- OVR-DISP-01 sends overdue disputes to MUD-DASH-01, and "Message the school" opens MSG-THREAD-01.
