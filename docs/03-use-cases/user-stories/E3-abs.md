# E3 · Absences & Excuses: User Story Specification

## Document Metadata

| Field | Value |
|---|---|
| Target release | Pilot |
| Epic | **Absences & Excuses** (E3) |
| Document status | Reviewed · decisions DEC-26–DEC-91 applied |
| Product Owner | Rinad Almjishai |
| Product Reviewer | Review Board |
| Product Designer | — |

## Purpose

This spec defines how a guardian excuses a past absence or announces a planned one from the parent app, and how the wakeela shuoon al-tullab decides excuses in the school console, with a logged mudira override. It is written for the design, build and test teams of the parent app and the wakeela and mudira consoles.

## Rationale

Discovery found that routine actions such as excusing an absence still need a school visit or a paper note carried by the child (F-02), and that the service assumes a parent who is free during school hours (F-05). The Gate 2 review found that excuses were routed to the mudir although this is the wakeel shuoon al-tullab's job in government schools (OPS-01), and that the parent needs offline queuing for excuses (PAR-07). The stories below route every excuse to the wakeela, keep the mudira for overrides and exceptions only, and let the parent finish the task from a phone in under 2 minutes.

## Personas

- Parent / guardian (Noura, primary guardian; Khalid, co-guardian)
- Caregiver (Sara) — cannot excuse, sees status only within her delegation
- Teacher (Ms. Hessa) — sees planned absences on her roster
- Wakeela shuoon al-tullab (Ms. Latifa) — decides excuses
- Mudira (Ms. Nouf) — overrides with a logged reason, sees overdue excuses

---

# User Stories

| User Story ID | Story | Priority | Requirements | Use cases |
|---|---|---|---|---|
| ABS-EXCUSE-01 | Submit an absence excuse | Must | REQ-008 | UC-03 |
| ABS-NOTICE-01 | Notify the school of a planned absence | Should | REQ-010 | UC-03 |
| ABS-REVIEW-01 | Review excuses as the wakeela | Must | REQ-009, REQ-038 | UC-03 |

---

## Submit an absence excuse

**User Story**  
As a guardian, I can submit an excuse for my child's absence with a reason, a note and an optional medical report from my phone so that I don't have to visit the school or send a paper note with my child.

**Description**  
From the home inbox item ("Lama · Absence on Wed 25 Nov has no excuse · Excuse by Mon 30 Nov") or from the absence detail (OVR-ABS-01), a linked guardian opens "Excuse an absence". The absence header (child, date, periods, "Source: Noor · synced HH:MM") is pre-filled and read-only. The guardian picks one reason category, writes a note of up to 300 characters and may attach one PDF, JPG or PNG of up to 5 MB (D-06). An excuse can be submitted up to 3 school days after the absence (D-05, to verify with V-01 and V-03). One active excuse is allowed per absence, whichever guardian sends it.

On send, the absence becomes "Excuse submitted" for every guardian of the child, the inbox item disappears for both guardians, and the excuse enters the wakeela's "Excuses" queue of the child's own school (ABS-REVIEW-01). If the phone is offline, the excuse is kept as a draft on the device and sent automatically when the connection returns. Caregivers never see the excuse action. Easy mode presents the same form as 3 single-question screens. An excuse cannot be edited after sending; until it is decided, the submitter can withdraw it and send a new one inside the window (DEC-69). Absences covering only some periods use the same reason list (DEC-64).

**Roles**  
Parent / guardian

**Preconditions**

- The guardian is signed in and linked to the child (FAM-ONBOARD-01, FAM-GUARD-01).
- The absence exists in the mock Noor data with status "Unexcused" (e.g. "Lama · Wed 25 Nov 2026 · Periods 1–7").
- The absence is no more than 3 school days old (D-05).
- No other guardian has an active excuse for the same absence.

**Steps**

1. Noura taps "Submit excuse" on the home item "Lama · Absence on Wed 25 Nov has no excuse".
2. System opens "Excuse an absence" with the read-only header "Lama · Wed 25 Nov 2026 · Periods 1–7 · Source: Noor · synced 12:15", reason chips (Illness, Medical appointment, Family emergency, Bereavement, Official travel, Other), the "Note" field with the hint "Briefly describe the reason", "Add attachment", and a disabled "Send excuse" button.
3. Noura selects "Illness", types "Lama had a fever of 38.5 and stayed home on the doctor's advice." and taps "Add attachment".
4. System opens the phone's file picker.
5. Noura picks "medical-report-25-nov.pdf" (420 KB).
6. System shows the file name and size with "Remove", the notice "Only the school's student affairs staff can open this file. It is deleted after the school's retention period.", and enables "Send excuse".
7. Noura taps "Send excuse".
8. System stores the excuse with Noura as submitter and the send time (Sun 29 Nov 2026, 12:31), sets the absence status to "Excuse submitted", removes the inbox item for Noura and Khalid, places the excuse in Ms. Latifa's "Excuses" queue and shows "Excuse sent to Al-Yasmeen Primary School for Girls. You'll be notified of the decision."

**Post Conditions**

- The excuse is stored with reason, note, attachment reference, submitter and send time.
- The absence shows "Excuse submitted" to every linked guardian of the child.
- The excuse is in the wakeela's "Excuses" queue of the child's school and in no other school's queue.
- An audit entry records the submission (submitter, child, absence, time).

**Acceptance Criteria**

- AC-H1: After Noura sends a complete excuse, the absence status changes to "Excuse submitted" for Noura and for Khalid. (REQ-008)
- AC-H2: After Noura sends the excuse, it appears in Ms. Latifa's "Excuses" queue with reason, note and attachment, and does not appear in Ms. Nouf's decision queue. (REQ-008)
- AC-H3: An excuse for Faisal's absence is routed to the wakeel of Al-Fajr Intermediate School for Boys; Al-Yasmeen staff never see it.
- AC-H4: Until a decision is made, the submitting guardian can tap "Withdraw excuse" and confirm; the absence returns to "Unexcused" for both guardians, the excuse leaves Ms. Latifa's queue, the withdrawal is logged, and a new excuse can be sent while the window is open. (REQ-008)
- AC-H5: A late arrival is excused through the same flow: Faisal arrived at 7:35, Noura taps "Submit excuse" on the home item, chooses "Transport delay" and sends; Faisal's card shows "Excuse in review". (REQ-006, REQ-008)
- AC-U1: Tapping "Send excuse" without a reason moves focus to "Reason" and shows "Choose a reason"; with "Other", the note needs at least 20 characters and "Send excuse" stays disabled until it is met; a screen reader announces each error and nothing is sent.
- AC-U2: Picking a 9 MB video shows "Attach a PDF, JPG or PNG up to 5 MB"; the file is not attached and the reason and note already entered are kept.
- AC-U3: When the phone is offline, tapping "Send excuse" saves a draft on the device, shows "Waiting for connection · will send automatically" and keeps the status "Unexcused"; when the connection returns the excuse is sent, recorded with the actual send time and the status becomes "Excuse submitted". (REQ-008)
- AC-U4: When Khalid has already sent an excuse for the absence, Noura sees "Khalid sent an excuse for this absence on Sun 29 Nov at 10:05 · Status: Excuse submitted" with "View excuse" and no new form.
- AC-U5: When the absence is more than 3 school days old, no excuse form opens and Noura sees "The time to excuse this absence ended on Mon 30 Nov. Message the school instead."
- AC-U6: Sara (caregiver) never sees a "Submit excuse" action, and an excuse sent from her session directly to the server is refused with "Only a guardian can excuse an absence" and logged.

**User Story ID:** ABS-EXCUSE-01  
**Priority:** Must · **Requirements:** REQ-008 · **Use cases:** UC-03

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Child name | Text (from household record) | Read-only |
| Absence date | Date (from Noor), e.g. Wed 25 Nov 2026 | Read-only |
| Periods absent | Text (from Noor), e.g. "Periods 1–7" | Read-only |
| Data source and sync time | Text "Source: Noor · synced HH:MM" | Read-only |
| Excuse deadline | Date (absence date + 3 school days, D-05) | Read-only |
| Reason category | Enum: Illness, Medical appointment, Family emergency, Bereavement, Official travel, Other | Yes |
| Note | Text, 1–300 characters; at least 20 when reason is Other | Yes |
| Attachment | File: PDF, JPG or PNG, up to 5 MB, max 1 file | No |
| Attachment name and size | Text, e.g. "medical-report-25-nov.pdf · 420 KB" | Conditional (when an attachment is added) |
| Submitter | Guardian user reference | Read-only |
| Submitted at | Timestamp (actual send time, also after an offline draft) | Read-only |
| Absence status | Enum: Unexcused, Excuse submitted, Excused, Rejected (withdrawing returns to Unexcused) | Read-only |
| Send state | Enum: Draft (offline), Sending, Sent | Read-only |
| Receiving school | Text (child's school), e.g. Al-Yasmeen Primary School for Girls | Read-only |

**Open Questions**

- Q1: Resolved as assumption → DEC-60 (verify V-03): 3 school days, configurable per school; no hand-off to Noor or Tawakkalna in the pilot.

**Data Gaps**

- DG-1: The Noor absence payload and write-back of the excuse status. Working assumption: the mock returns absence ID, date, period list and sync time; the excuse status is not written back to Noor in the pilot (OVR-ABS-01 DG-1).
- DG-2: Storage and encryption for excuse attachments and the purge job contract. Working assumption: encrypted storage held in the Kingdom, readable only through the console viewer; the nightly retention job deletes files 90 days after the decision (D-22, MUD-RET-01).

---

## Notify the school of a planned absence

**User Story**  
As a guardian, I can tell the school in advance that my child will be absent on a future day so that the teachers know before the day and the absence is excused without my filling in a second form.

**Description**  
From the child's summary (OVR-CHILD-01), a linked guardian taps "Notify the school of a future absence", picks one school day or a range of up to 5 consecutive school days, starting no more than 30 days ahead (DEC-70), "All day" or a period range, a reason category and a note, and sends. Past dates and non-school days are refused; today is accepted only before 07:00, when school starts, for a child who woke up ill (DEC-72). Each day of the notice shows on the child's absence list as "Planned absence · Wed 2 Dec · Notice sent" and on the roster of every teacher who teaches the child that day, labelled "Planned absence (parent notice)" with the periods only: teachers never see the reason category, the note or any attachment (DEC-73). The sender or the other guardian can cancel a notice day until 07:00 on that day; rosters update at once (DEC-71).

When Noor records the absence on that day, the system links it to the notice and places it in the wakeela's "Excuses" queue as an excuse with the notice's reason and note, so the guardian doesn't re-enter it (ABS-REVIEW-01). One notice is allowed per child per day. Caregivers cannot send notices. The same offline draft behaviour as ABS-EXCUSE-01 applies.

**Roles**  
Parent / guardian, Teacher (roster view)

**Preconditions**

- The guardian is signed in and linked to the child.
- The school calendar for the chosen date is loaded (school days and holidays).
- The child's timetable for the chosen day lists the teaching staff (OVR-CAL-01).

**Steps**

1. Noura taps "Notify the school of a future absence" on Lama's summary.
2. System opens the notice form with a date picker that allows future school days up to 30 days ahead (and today before 07:00), an optional "to" date for up to 5 school days, the choice "All day" or "From period – to period", the reason chips and the "Note" field.
3. Noura picks Wed 2 Dec 2026, "All day", reason "Medical appointment", types "Dental surgery at 09:00" and taps "Send notice".
4. System validates the date, stores the notice with Noura as sender and the time, shows "Planned absence · Wed 2 Dec · Notice sent" on Lama's absence list for Noura and Khalid, and shows "Notice sent to Al-Yasmeen Primary School for Girls".
5. Ms. Hessa opens her class 5/2 roster for Wed 2 Dec.
6. System shows Lama with the label "Planned absence (parent notice)", and the periods, without the reason category or the note.
7. On Wed 2 Dec Noor records Lama absent for Periods 1–7.
8. System links the absence to the notice, sets the absence status to "Excuse submitted" and places it in Ms. Latifa's "Excuses" queue with the notice's reason and note and the tag "From advance notice".

**Post Conditions**

- The notice is stored and visible to every linked guardian of the child.
- The notice appears on the roster of each teacher who teaches the child that day.
- When Noor records the absence, it is linked to the notice and queued for the wakeela as an excuse.

**Acceptance Criteria**

- AC-H1: After Noura sends a notice for Wed 2 Dec, Ms. Hessa's roster for Wed 2 Dec 2026 shows Lama with "Planned absence (parent notice)". (REQ-010)
- AC-H2: A notice for "Periods 3–4" appears only on the rosters of the teachers of periods 3 and 4 that day. (REQ-010)
- AC-H3: Lama's absence list shows "Planned absence · Wed 2 Dec · Notice sent" for both Noura and Khalid; a notice for Wed 2 – Thu 3 Dec shows one row per school day.
- AC-H4: When Noor records Lama absent on Wed 2 Dec, the absence shows "Excuse submitted" and appears in Ms. Latifa's queue with the notice's reason and note, without Noura entering anything.
- AC-H5: Noura taps "Cancel notice" on the Wed 2 Dec row before 07:00 that day; the row disappears for both guardians and the label disappears from the teachers' rosters; after 07:00 the action is not offered.
- AC-U1: Choosing a past date, today after 07:00, or a date more than 30 days ahead is refused with "Choose a school day from today (before 07:00) up to 30 days ahead" and nothing is sent; at 06:40 a notice for today is accepted.
- AC-U2: Choosing a Friday, a Saturday or a holiday in the school calendar is refused with "No school on this day"; a range longer than 5 school days is refused with "A notice can cover up to 5 school days".
- AC-U3: A second notice for the same child and day shows "A notice for Wed 2 Dec was already sent by Noura" and no new form.
- AC-U4: The teacher's roster never shows the reason category, the guardian's note or any attachment; only the label and the periods.
- AC-U5: Sara (caregiver) sees no "Notify the school of a future absence" action, and a notice sent from her session is refused and logged.

**User Story ID:** ABS-NOTICE-01  
**Priority:** Should · **Requirements:** REQ-010 · **Use cases:** UC-03

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Child name | Text | Read-only |
| Planned date | Date, or date range of up to 5 consecutive school days; from today (before 07:00) to 30 days ahead | Yes |
| Periods | Enum: All day / Period range (from 1–7, to 1–7, from ≤ to) | Yes |
| Reason category | Enum: Illness, Medical appointment, Family emergency, Bereavement, Official travel, Other | Yes |
| Note | Text, 1–300 characters; at least 20 when reason is Other | Yes |
| Sender | Guardian user reference | Read-only |
| Sent at | Timestamp | Read-only |
| Notice status | Enum: Notice sent, Cancelled, Linked to absence, Not used (child attended) | Read-only |
| Roster label | Text "Planned absence (parent notice)" with periods only (no reason, note or attachment) | Read-only |
| Linked absence | Reference to Noor absence record | Conditional (when Noor records the absence) |

**Open Questions**

—

**Data Gaps**

- DG-1: How the notice is matched to a Noor absence record. Working assumption: matched by child and date; the excuse covers whichever periods Noor records that day; if Noor records none, the notice day becomes "Not used (child attended)".
- DG-2: The teacher roster source. Working assumption: the Noor mock timetable lists the teacher per period per day (OVR-CAL-01 DG-1).

---

## Review excuses as the wakeela

**User Story**  
As the wakeela shuoon al-tullab, I can accept or reject each excuse in one queue with the evidence in front of me, and as the mudira I can override a decision with a logged reason, so that every absence reflects the real reason and every decision is accountable.

**Description**  
The wakeela role (REQ-038) is the default approver for excuses and early-leave requests. Ms. Latifa's console has an "Excuses" queue (oldest first) and a "Today's pickups" queue (PCK-REQUEST-01). Each excuse shows the child, class, absence date and periods, reason, note, submitter, submission time and attachment. Accepting sets the absence to "Excused"; rejecting requires a reason. Every linked guardian without a 'no contact' flag is notified of the decision, and a rejected absence shows the reason in full with "Message the school" as the only follow-up (no appeal in the pilot, D-24).

The mudira can open any excuse and tap "Override decision"; the new decision needs a reason, and the override is logged with actor, time, previous decision and reason. Attachments can be opened only by the wakeela and the mudira of that school, and each opening is logged. Excuses pending over 1 school day appear on the mudira's exceptions dashboard (MUD-DASH-01). If the school has no wakeel user, excuses route to the mudira's queue. A saved decision is final for the wakeela; any later change is a mudira override with a reason (DEC-74). "Message the school" on a rejected excuse opens a new thread with student affairs (the wakeela) with the topic pre-filled, e.g. "Absence Wed 25 Nov" (DEC-31).

**Roles**  
Wakeela shuoon al-tullab, Mudira, Parent / guardian (notified)

**Preconditions**

- Ms. Latifa is signed in to the console with the WKL role for Al-Yasmeen (MUD-ADMIN-01).
- At least one excuse is in "Excuse submitted" status (ABS-EXCUSE-01 or ABS-NOTICE-01).

**Steps**

1. Ms. Latifa opens the "Excuses" queue on Mon 30 Nov at 08:20.
2. System lists pending excuses oldest first, each with child and class, absence date and periods, reason category, submitter, submitted time and an attachment icon.
3. Ms. Latifa opens Lama's excuse and taps the attachment.
4. System opens "medical-report-25-nov.pdf" in the console viewer and logs the read (actor, excuse, time).
5. Ms. Latifa taps "Accept".
6. System sets the absence status to "Excused", records Ms. Latifa as decider with the time, removes the item from the queue and notifies Noura and Khalid "Lama's absence on Wed 25 Nov has been excused."
7. Noura opens the notification.
8. System shows the absence with the badge "Excused · Ms. Latifa · Mon 30 Nov 08:20".

**Post Conditions**

- The excuse carries a decision (Excused or Rejected), decider and time.
- Both guardians are notified; any override is logged with its reason.
- The "Unexcused absences this term" count updates after the next Noor sync (D-25).

**Acceptance Criteria**

- AC-H1: A newly submitted excuse lands in Ms. Latifa's "Excuses" queue and a new pickup request lands in her "Today's pickups" queue; neither lands in Ms. Nouf's decision queue. (REQ-038)
- AC-H2: Accepting an excuse sets the absence to "Excused" and Noura and Khalid each receive "Lama's absence on Wed 25 Nov has been excused." (REQ-009)
- AC-H3: Rejecting with the reason "The report is dated 20 Nov and does not cover 25 Nov." sets the status "Rejected"; both guardians see the full reason and only the action "Message the school", with no appeal action. (REQ-009)
- AC-H4: Ms. Nouf overriding a rejection to "Excused" with the reason "Clinic confirmed the visit date by phone on 1 Dec" sets the status "Excused", logs actor, time, previous decision "Rejected" and reason, notifies both guardians and shows the override to Ms. Latifa on the excuse; Ms. Latifa has no control to change a decision she has saved. (REQ-009, REQ-038)
- AC-H5: An excuse with no decision after 1 school day appears on Ms. Nouf's exceptions dashboard as "Excuse pending over 1 school day" with Ms. Latifa as owner; the guardian still sees "Excuse submitted".
- AC-U1: Tapping "Reject" without a reason keeps the decision unsaved and shows "A reason is required". (REQ-009)
- AC-U2: Tapping "Override decision" without a reason keeps the previous decision and shows "A reason is required". (REQ-038)
- AC-U3: Ms. Hessa (teacher) or Umm Saad (gate) opening an excuse attachment link is refused with "Not available for your role" and the attempt is logged.
- AC-U4: When Al-Yasmeen has no user in the wakeel role, a new excuse is routed to Ms. Nouf's queue and marked "Routed to the mudira: no wakeel assigned".
- AC-U5: A guardian with a 'no contact' flag for the child receives no decision notification, and the skip is logged.

**User Story ID:** ABS-REVIEW-01  
**Priority:** Must · **Requirements:** REQ-009, REQ-038 · **Use cases:** UC-03

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Child name and class | Text, e.g. "Lama · 5/2" | Read-only |
| Absence date and periods | Date and text from Noor | Read-only |
| Reason category | Enum (as ABS-EXCUSE-01) | Read-only |
| Note | Text up to 300 characters | Read-only |
| Attachment | File link (PDF, JPG or PNG); opening is logged | Read-only |
| Origin | Enum: Excuse, From advance notice | Read-only |
| Submitter and submitted at | Guardian name and timestamp | Read-only |
| Time pending | Duration in school days | Read-only |
| Decision | Enum: Accept, Reject | Yes |
| Rejection reason | Text, 1–300 characters | Conditional (when Reject) |
| Decider and decided at | Staff user and timestamp | Read-only |
| Override decision | Enum: Excused, Rejected (mudira only) | Conditional (when overriding) |
| Override reason | Text, 1–300 characters | Conditional (when overriding) |
| Previous decision | Enum: Excused, Rejected | Read-only |
| Routing note | Text, e.g. "Routed to the mudira: no wakeel assigned" | Conditional (when no wakeel) |

**Open Questions**

- Q1: Resolved as assumption → DEC-59 (verify V-01): the wakeel role decides excuses and early leave; staff acting for her use an account with the WKL role.

**Data Gaps**

- DG-1: Whether the decision is written back to Noor. Working assumption: not in the pilot; the excuse status is mastered here (OVR-ABS-01 DG-1), and D-25 applies only to dispute corrections.
- DG-2: Format of audit entries for attachment reads and overrides. Working assumption: actor, role, action ("read attachment" or "override"), record reference and time, never content (MUD-AUDIT-01).

---

# Cross-Service Dependencies

- FAM-ONBOARD-01 and FAM-GUARD-01: linked guardians and the household record decide who may excuse and who is notified.
- FAM-DELEG-01: caregiver scope excludes excuses and notices.
- OVR-HOME-01 and OVR-ABS-01: the inbox item, excuse deadline and absence badges are the entry points and display of these stories.
- OVR-CAL-01: school calendar and timetable decide valid notice dates and which teachers see a notice.
- PCK-REQUEST-01: shares the wakeela's console and the "Today's pickups" queue required by REQ-038.
- MSG-THREAD-01: "Message the school" on a rejected excuse opens a formal thread.
- MUD-DASH-01: excuses pending over 1 school day; MUD-AUDIT-01: overrides and attachment reads; MUD-RET-01: 90-day attachment purge (D-22); MUD-ADMIN-01: assignment of the wakeel role.
