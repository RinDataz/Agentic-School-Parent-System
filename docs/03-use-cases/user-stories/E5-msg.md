# E5 · Formal Messaging & Meetings: User Story Specification

## Document Metadata

| Field | Value |
|---|---|
| Target release | Pilot |
| Epic | **Formal Messaging & Meetings** (E5) |
| Document status | DRAFT · Gate 3 review |
| Product Owner | Rinad Almjishai |
| Product Reviewer | — |
| Product Designer | — |

## Purpose

This spec defines the formal, recorded channel between school staff and a child's guardians: threads per child and topic with per-guardian receipts, office-hours queuing, meeting requests, the escalation of unread urgent messages, and the parent's notification tiers and quiet hours. It is written for the design, build and test teams of the parent app and the teacher, murshida, wakeela and mudira consoles.

## Rationale

Discovery found no formal, recorded school-to-parent channel: informal contact is slow, up to a week, and protects neither side (F-03). The Gate 2 review added staff office hours and expected reply times (OPS-04), escalation inside the school as a wakeel call task with a timer that does not run overnight (OPS-05), content-free escalation that never reaches a restricted guardian (PRV-04), aggregates instead of per-parent read rates (PRV-08), and notification tiers with a digest and quiet hours (PAR-02). Gate 3 decision D-01 option A makes threads shared by both guardians by default, with only the murshida able to address a counseling message to one guardian.

## Personas

- Parent / guardian (Noura, primary guardian; Khalid, co-guardian, often travelling)
- Teacher (Ms. Hessa)
- Murshida (Ms. Maha)
- Wakeela shuoon al-tullab (Ms. Latifa) — receives call tasks, keeps restriction flags
- Mudira (Ms. Nouf) — sends messages, views the audit log

---

# User Stories

| User Story ID | Story | Priority | Requirements | Use cases |
|---|---|---|---|---|
| MSG-THREAD-01 | Exchange formal messages about a child | Must | REQ-014, REQ-015, REQ-046 | UC-07 |
| MSG-MEET-01 | Request and arrange a meeting | Should | REQ-016 | UC-07 |
| MSG-ESC-01 | Escalate an unread urgent message | Should | REQ-018 | UC-07 |
| MSG-NOTIF-01 | Manage notification preferences | Should | REQ-043 | UC-07 |

---

## Exchange formal messages about a child

**User Story**  
As a staff member, I can send a formal message about a child to the child's guardians and see when each one received and read it, and as a guardian I can reply in the same thread and know when to expect an answer, so that concerns reach the household the same day and both sides can prove it.

**Description**  
Every message belongs to exactly one child and one topic thread (e.g. Lama › "Mathematics – recent quizzes"). Staff can message only guardians of children they may see: a teacher only her classes (REQ-034). Under D-01 option A, threads are shared: addressees are all linked guardians of the child without a 'no contact' flag, and teachers, the wakeela and the mudira can't narrow the list. Only the murshida may address a counseling message to one guardian; the other guardian then doesn't see that message. Staff choose priority Normal (notified as Action) or Urgent (MSG-ESC-01). Parents can reply in a thread but can't mark a message urgent (D-11); the composer shows the school's phone number for emergencies.

Staff see Sent, Delivered and Read with a time per addressee, per message only; dashboards show aggregates and medians, never a per-parent rate. A non-urgent parent message sent outside the recipient's office hours (Sun–Thu 07:00–14:00, D-03) is stored at once but notifies the staff member at the start of the next office period, and the thread shows an automatic note with the expected reply time: the end of office hours on the next school day. Every message is written to the audit log. Caregivers never see messages (D-20).

**Roles**  
Teacher, Murshida, Wakeela shuoon al-tullab, Mudira, Parent / guardian

**Preconditions**

- Ms. Hessa is signed in to the teacher console and teaches Lama's class 5/2.
- Noura and Khalid are linked guardians of Lama with their own sign-ins (FAM-GUARD-01).
- Staff office hours are configured (default Sun–Thu 07:00–14:00).

**Steps**

1. Ms. Hessa opens Lama's profile in class 5/2 and taps "New message".
2. System shows the addressees "Noura" and "Khalid" as fixed chips with the note "Messages are shared with all guardians", a topic field with Lama's existing topics, priority Normal or Urgent, and the text field.
3. Ms. Hessa enters topic "Mathematics – recent quizzes", priority Normal, the text "Lama scored 55% and 52% in the last two quizzes on fractions. I'd like to meet to agree how we can support her at home." and taps "Send" at 10:05.
4. System creates the thread under Lama › "Mathematics – recent quizzes", shows "Sent 10:05", pushes an Action notification to both guardians, writes an audit entry and records "Delivered" per guardian as each app syncs (Noura 10:05, Khalid 10:07).
5. Noura opens the thread at 12:40.
6. System records "Read – Noura 12:40"; Ms. Hessa's console shows "Noura: Read 12:40 · Khalid: Delivered 10:07".
7. Noura replies at 12:45 "Thank you. I can meet after work hours or by phone."
8. System adds the reply to the same thread, visible to Khalid, notifies Ms. Hessa (inside her office hours) and records Sent, Delivered and Read for the reply.

**Post Conditions**

- Message and replies are in one child-and-topic thread visible to every addressee.
- Per-addressee receipts with times are visible to staff.
- Every message is in the audit log with sender, child, addressees and time.

**Acceptance Criteria**

- AC-H1: After Ms. Hessa sends a message about Lama, it appears in Lama's thread "Mathematics – recent quizzes" for Noura and for Khalid. (REQ-014)
- AC-H2: Ms. Hessa sees the status move from "Sent 10:05" to "Delivered" and then "Read", each with its time, separately per guardian, e.g. "Noura: Read 12:40 · Khalid: Delivered 10:07". (REQ-015)
- AC-H3: A message Noura sends at 21:00 on Tue 8 Dec does not notify Ms. Hessa at 21:00, notifies her at 07:00 Wed, and Noura sees "Ms. Hessa's office hours are Sun–Thu 07:00–14:00. Expected reply by Wed 9 Dec, 14:00." (REQ-046)
- AC-H4: A message Noura sends on Thursday at 15:30 shows "Expected reply by Sun 13 Dec, 14:00" and notifies Ms. Hessa at 07:00 Sunday. (REQ-046)
- AC-H5: Ms. Maha (murshida) can address a counseling message to Noura only; Khalid doesn't see that message in any thread.
- AC-U1: Ms. Hessa can't remove a guardian from the addressees; the chips are fixed and only the murshida sees "Choose addressees".
- AC-U2: Ms. Hessa opening "New message" for a student outside her classes is refused with "You can only message guardians of students in your classes" and logged.
- AC-U3: Khalid, flagged 'no contact' for Lama, is not shown as an addressee, never sees Lama's threads, and the skip is logged.
- AC-U4: When Khalid's phone is off, his receipt stays "Sent" until his app syncs, then shows "Delivered" with the actual sync time; no dashboard shows a per-parent read rate. (REQ-015)
- AC-U5: A reply Noura writes offline shows "Waiting for connection · will send automatically", is sent when the connection returns and is timestamped with the actual send time.

**User Story ID:** MSG-THREAD-01  
**Priority:** Must · **Requirements:** REQ-014, REQ-015, REQ-046 · **Use cases:** UC-07

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Child | Reference, e.g. Lama · 5/2 | Read-only |
| Topic | Text, 3–60 characters, or an existing topic of the child | Yes |
| Addressees | List of linked guardians without 'no contact' flag; fixed for TCH, WKL, MUD; selectable for MUR on counseling messages | Read-only (Conditional: selectable for the murshida) |
| Priority | Enum: Normal, Urgent (staff only) | Yes |
| Message text | Text, 1–2,000 characters | Yes |
| Sender name and role | Text, e.g. "Ms. Hessa · Mathematics teacher" | Read-only |
| Sent at | Timestamp | Read-only |
| Delivered at (per addressee) | Timestamp or empty | Read-only |
| Read at (per addressee) | Timestamp or empty | Read-only |
| Office-hours note | Text with expected reply date and time | Conditional (parent message outside office hours) |
| Emergency phone notice | Text with the school's phone number | Read-only |
| Send state | Enum: Waiting for connection, Sent | Read-only |

**Open Questions**

- Q1: Can a parent start a new thread, and to whom does "Message the school" go (class teacher, wakeela)? The spec assumes parents reply in existing threads and that "Message the school" opens a thread with the wakeela.
- Q2: Are attachments allowed in messages in the pilot? Not specified in UC-07; the spec assumes text only.
- Q3: What is the official counselor title shown as the sender role? (V-02)
- Q4: Is 2,000 characters the right message limit?

**Data Gaps**

- DG-1: Push notification service contract (mocked) and the delivery acknowledgement used for "Delivered".
- DG-2: Per-staff office hours source (school default vs. personal) and the school calendar of holidays used for expected reply times.

---

## Request and arrange a meeting

**User Story**  
As a staff member, I can propose meeting times in a child's thread, and as a guardian I can accept one, propose another or decline with a reason, so that we agree a meeting without phone calls or a wasted school visit.

**Description**  
In a thread, staff tap "Request meeting", pick 1 to 3 of their own published slots (MUD-ADMIN-01) and send. The thread shows a meeting request card with the times and three actions: "Accept a time", "Propose another", "Decline". The proposed slots are held for 2 school days (D-12) and not offered to other parents (PCK-SLOT-01). Any addressed guardian may answer; the first answer settles the request and the other guardian sees it.

Accept (with mode "In person" or "Phone call") creates a confirmed meeting on both sides, removes the slot from availability, releases the other held slots and notifies the other guardian. "Propose another" shows only the staff member's other published free slots; the chosen slot is held and the staff member confirms it. "Decline" requires a reason. With no answer in 2 school days the request becomes "No response", slots are released and the staff member is reminded to follow up. Reminders go to both sides 1 hour before the meeting. Every request and confirmation is in the audit log.

**Roles**  
Teacher, Murshida, Mudira, Parent / guardian

**Preconditions**

- A thread about the child exists (MSG-THREAD-01).
- The staff member has published free slots, e.g. Ms. Hessa: Mon 7 Dec 12:30, Wed 9 Dec 13:00, Thu 10 Dec 12:30, Sun 13 Dec 12:30 (20 minutes each).

**Steps**

1. Ms. Hessa taps "Request meeting" in Lama's thread, selects Mon 7 Dec 12:30, Wed 9 Dec 13:00 and Thu 10 Dec 12:30 and taps "Send".
2. System posts the meeting request card with the three times and the actions "Accept a time", "Propose another" and "Decline", holds the three slots for 2 school days, notifies both guardians (Action) and writes an audit entry.
3. Noura selects Wed 9 Dec 13:00, mode "Phone call", and taps "Accept".
4. System creates the confirmed meeting "Wed 9 Dec 13:00–13:20 · Phone call · Ms. Hessa" in Noura's "Meetings" and Ms. Hessa's console calendar, removes that slot from availability, releases Mon 7 Dec 12:30 and Thu 10 Dec 12:30, notifies Khalid "Meeting confirmed: Ms. Hessa, Wed 9 Dec 13:00" and writes an audit entry.
5. At 12:00 on Wed 9 Dec the clock reaches 1 hour before the meeting.
6. System sends a reminder to Noura and Ms. Hessa.

**Post Conditions**

- A confirmed meeting exists on both sides, or the request is Declined or No response with all slots released.
- No slot is double-booked.
- Request, answer and confirmation are in the audit log.

**Acceptance Criteria**

- AC-H1: Accepting Wed 9 Dec 13:00 with mode "Phone call" creates a confirmed meeting "Wed 9 Dec 13:00–13:20, phone call, Ms. Hessa" in Noura's app and in Ms. Hessa's calendar. (REQ-016)
- AC-H2: While the request is open, the three proposed slots are not offered to any other parent; after acceptance the two unused slots are offered again.
- AC-H3: "Propose another" shows only Ms. Hessa's other free published slots (e.g. Sun 13 Dec 12:30); after Ms. Hessa confirms it, a confirmed meeting on Sun 13 Dec 12:30 appears on both sides and the three originally proposed slots are released. (REQ-016)
- AC-H4: Declining with the reason "I'm travelling until 15 Dec. Please call me instead." sets the request "Declined", releases the held slots and shows the reason to Ms. Hessa in the thread. (REQ-016)
- AC-H5: After Noura accepts, Khalid sees "Noura accepted Wed 9 Dec 13:00" on the card and can no longer answer it.
- AC-U1: Tapping "Decline" without a reason is blocked with "A reason is required".
- AC-U2: Selecting more than 3 slots, or none, keeps "Send" disabled with "Choose 1 to 3 times".
- AC-U3: With no answer after 2 school days, the request shows "No response", the held slots are released and Ms. Hessa gets the reminder "No answer from Lama's guardians · follow up".
- AC-U4: If the slot Noura proposes is taken before she confirms, she sees "This time was just taken" and the remaining free slots.

**User Story ID:** MSG-MEET-01  
**Priority:** Should · **Requirements:** REQ-016 · **Use cases:** UC-07

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Proposed times | 1–3 of the staff member's free published slots | Yes |
| Slot length | Minutes, e.g. 20 | Read-only |
| Mode | Enum: In person, Phone call | Yes (on Accept or Propose another) |
| Response | Enum: Accept a time, Propose another, Decline | Yes |
| Selected time | One of the proposed slots, or another free published slot | Conditional (Accept or Propose another) |
| Decline reason | Text, 1–300 characters | Conditional (when Decline) |
| Request status | Enum: Open, Awaiting staff confirmation, Confirmed, Declined, No response | Read-only |
| Hold expires at | Timestamp (sent + 2 school days) | Read-only |
| Answered by and at | Guardian name and timestamp | Read-only |
| Confirmed meeting | Date, start–end, mode, staff member, location if in person | Read-only |

**Open Questions**

- Q1: Can either side cancel or move a confirmed meeting, and how is the other side told? Not specified in UC-07.
- Q2: How long does the staff member have to confirm a time the parent proposed before the hold is released? The spec assumes the same 2 school days (D-12).

**Data Gaps**

- DG-1: Calendar contract for the staff console calendar (internal only in the pilot; no external calendar export assumed).

---

## Escalate an unread urgent message

**User Story**  
As a staff member sending an urgent message, I can rely on the system to alert the household and the wakeela when nobody reads it within 4 school hours, without exposing its content, so that a child at risk is never left waiting on an unread phone.

**Description**  
Teachers, the murshida and the wakeela can mark a message Urgent; parents can't (D-11). An urgent message is pushed at once, including in quiet hours (MSG-NOTIF-01), and starts a timer that counts school hours only (Sun–Thu 07:00–13:00 minus calendar holidays, D-02). Reading by any addressee stops the timer.

At 4 school hours unread, under D-01 option A, the system (a) re-notifies every linked guardian of the child without a restriction flag with a notice and inbox card reading only "Please contact the school" and the school's phone number: no message body, no topic, no sender role and no link to the thread for a guardian who was not an addressee; and (b) creates a call task in the wakeela's console, e.g. "Call Noura about Lama · urgent message from the murshida unread since Tue 11:00", with no message content. A restricted guardian is skipped and the skip is logged; the call task is still created. The call task is closed with "Done" or "Couldn't reach". Every escalation step is in the audit log.

**Roles**  
Teacher, Murshida, Wakeela shuoon al-tullab, Parent / guardian

**Preconditions**

- An urgent message about the child has been sent (MSG-THREAD-01) and no addressee has read it.
- School hours and the school calendar are configured.
- The school has a user in the wakeel role.

**Steps**

1. Ms. Maha sends an Urgent counseling message to Noura only on Tue 8 Dec at 11:00: "Lama was very upset at break today. Please call me before the end of the school day."
2. System pushes it to Noura at once and starts the escalation timer; Ms. Maha's console shows "Escalates if unread · 0 of 4 school hours".
3. Noura doesn't open the message by 13:00 Tuesday.
4. System shows "2 of 4 school hours", pauses the timer from 13:00 Tuesday to 07:00 Wednesday and resumes it at 07:00.
5. At 09:00 Wednesday the timer reaches 4 school hours with the message still unread.
6. System sends Khalid a notification and inbox card reading only "Please contact the school" with Al-Yasmeen's phone number, re-notifies Noura with the same text, creates the call task "Call Noura about Lama · urgent message from the murshida unread since Tue 11:00" in Ms. Latifa's console and writes audit entries.
7. Ms. Latifa calls Noura and taps "Done" on the call task.
8. System closes the task with the outcome, actor and time and shows "Escalated · call done 09:25" to Ms. Maha.

**Post Conditions**

- Every unrestricted guardian has a content-free "Please contact the school" notice.
- The wakeela has a call task with an outcome.
- Escalation, skips and outcome are in the audit log.

**Acceptance Criteria**

- AC-H1: A message sent Tue 11:00 and left unread has not escalated at Wed 08:59 and escalates at Wed 09:00, because the timer pauses from 13:00 Tuesday to 07:00 Wednesday. (REQ-018)
- AC-H2: From Thursday 13:00 to Sunday 07:00, and on a holiday in the school calendar, the timer stays paused for the whole period. (REQ-018)
- AC-H3: At escalation, Khalid receives exactly "Please contact the school" with the school's phone number, and the notice contains no message text, no topic, no sender role and no link to the thread. (REQ-018)
- AC-H4: At escalation, Ms. Latifa's console shows the call task "Call Noura about Lama · urgent message from the murshida unread since Tue 11:00" with no message text. (REQ-018)
- AC-H5: If Noura reads the message at 12:10 Tuesday, the timer stops and no notice or call task is created.
- AC-U1: Khalid, flagged 'no contact' for Lama, receives no notice, the audit log has "escalation skipped: restriction" for Khalid, and the call task is still created. (REQ-018)
- AC-U2: When Lama has only one linked guardian, only that guardian is re-notified and the call task is created.
- AC-U3: The wakeela's call task never opens the thread; a direct link from the task to the message is refused with "Not available for your role".
- AC-U4: Tapping "Couldn't reach" keeps the task open in a "Try again" state and alerts the sender "Lama's guardians could not be reached".
- AC-U5: A parent's composer shows no Urgent option, and an urgent flag sent from a parent session is ignored and logged (D-11).

**User Story ID:** MSG-ESC-01  
**Priority:** Should · **Requirements:** REQ-018 · **Use cases:** UC-07

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Priority | Enum: Urgent (staff only) | Read-only |
| Escalation timer | School hours elapsed of 4, e.g. "2 of 4 school hours"; state Running, Paused, Stopped (read), Escalated | Read-only |
| Escalation due at | Timestamp computed from school hours and calendar | Read-only |
| Guardian notice text | Fixed text "Please contact the school" | Read-only |
| School phone number | Text from school profile | Read-only |
| Skipped guardian | Guardian reference and reason "restriction" (log only, not shown to staff) | Read-only |
| Call task title | Text: guardian to call, child, sender role, unread since | Read-only |
| Guardian to call and phone | Name and phone of the addressee(s) | Read-only |
| Call outcome | Enum: Done, Couldn't reach | Yes |
| Outcome note | Text, up to 300 characters | No |
| Closed by and at | Staff user and timestamp | Read-only |

**Open Questions**

- Q1: Under D-01 option A both addressees of a shared urgent message are re-notified; UC-07 ext. 3a5 says only a call task is created when both were addressees. The spec follows D-01; confirm.
- Q2: Should "Couldn't reach" escalate further to the mudira after a set time?

**Data Gaps**

- DG-1: School calendar feed (holidays, exam days) used to pause the timer, and the scheduler that fires escalations exactly at the due time.

---

## Manage notification preferences

**User Story**  
As a guardian, I can set my quiet hours and get routine school news as one daily digest so that my phone isn't flooded while urgent messages still reach me at any time.

**Description**  
Every notification is classified by the system as Urgent, Action or Info. Urgent (staff urgent messages, escalation notices, a stopped pickup) is pushed at once, including during quiet hours. Action (Normal messages, meeting requests, excuse and pickup decisions, forms due) is pushed but held during quiet hours until they end. Info (announcements, general updates) is never pushed one by one; it goes into one daily digest at 16:00 (D-04).

In "Settings › Notifications" a guardian sees the three tiers with plain-language examples and can change her quiet hours (default 22:00–06:00). Urgent can't be turned off and isn't affected by quiet hours. If the digest time falls inside her quiet hours, the digest is sent when they end. A day without Info items sends no digest. All items stay in the in-app inbox whatever the push setting. Caregivers get only pickup-related notifications (D-20).

**Roles**  
Parent / guardian, Caregiver (pickup notifications only)

**Preconditions**

- The guardian is signed in with push notifications allowed on the device.
- Default quiet hours 22:00–06:00 and digest time 16:00 apply until changed.

**Steps**

1. Noura opens "Settings › Notifications".
2. System shows the tiers Urgent ("Always on, even in quiet hours"), Action ("Pushed, held during quiet hours") and Info ("One daily digest at 16:00") with examples, and quiet hours "22:00–06:00".
3. Noura changes quiet hours to 21:00–06:30 and taps "Save".
4. System saves the setting to her account (not her co-guardian's) and shows "Quiet hours: 21:00–06:30".
5. Ms. Nouf publishes 5 Info announcements to class 5/2 between 08:00 and 12:00 on Tue 8 Dec.
6. System sends Noura no push for them and, at 16:00, one digest "5 updates from Al-Yasmeen" listing all 5.
7. Ms. Hessa sends a Normal message at 22:30 and Ms. Maha an Urgent message at 22:40.
8. System pushes the urgent message at 22:40 and holds the Normal message's push until 06:30, while both are in the thread at once.

**Post Conditions**

- Quiet hours are stored per guardian.
- Pushes follow the tier and quiet-hour rules; nothing is lost from the in-app inbox.

**Acceptance Criteria**

- AC-H1: 5 Info announcements on one day produce no individual push and 1 digest at 16:00 listing all 5. (REQ-043)
- AC-H2: An Urgent message sent at 22:40 during Noura's quiet hours is pushed at 22:40. (REQ-043)
- AC-H3: A Normal (Action) message sent at 22:30 is in the thread at once and its push arrives at the end of quiet hours (06:00 by default). (REQ-043)
- AC-H4: Noura's quiet-hours change applies only to Noura; Khalid keeps his own setting.
- AC-H5: A day with no Info items sends no digest.
- AC-U1: The Urgent tier shows a locked switch with "Urgent notices from the school can't be turned off".
- AC-U2: Saving quiet hours with the same start and end time is blocked with "Start and end must be different".
- AC-U3: When Noura sets quiet hours covering 16:00, the digest is sent when her quiet hours end, not at 16:00.
- AC-U4: Sara (caregiver) receives pickup notifications only and never an announcement digest, form reminder or counseling update.
- AC-U5: A setting changed while offline shows "Will save when you're back online" and the previous setting stays in force until it is saved.

**User Story ID:** MSG-NOTIF-01  
**Priority:** Should · **Requirements:** REQ-043 · **Use cases:** UC-07

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Notification tier | Enum: Urgent, Action, Info (system-assigned) | Read-only |
| Tier description and examples | Text per tier | Read-only |
| Urgent push | Boolean, always on | Read-only |
| Quiet hours start | Time HH:MM, default 22:00 | Yes |
| Quiet hours end | Time HH:MM, default 06:00, different from start | Yes |
| Digest time | Time, 16:00 (fixed in the pilot) | Read-only |
| Digest content | List of Info items with source and time | Read-only |
| Held until | Timestamp for Action pushes held in quiet hours | Read-only |
| Save state | Enum: Saved, Waiting for connection | Read-only |

**Open Questions**

- Q1: Should a guardian be able to change the digest time or receive Info pushes individually? The spec fixes the digest at 16:00 for the pilot (D-04).
- Q2: Should quiet hours have a maximum length so Action items (e.g. a pickup decision) aren't held too long?

**Data Gaps**

- DG-1: The mapping of every notification event across epics to a tier must be agreed as one shared table (e.g. pickup approval = Action, stopped pickup = Urgent).

---

# Cross-Service Dependencies

- FAM-GUARD-01: linked guardians and restriction flags (REQ-042) decide addressees, escalation targets and skips.
- FAM-DELEG-01: caregivers have no messaging and only pickup notifications (D-20).
- PCK-SLOT-01 and MUD-ADMIN-01: published slots and booking locks used by meeting requests.
- ABS-REVIEW-01: "Message the school" on a rejected excuse opens a thread here.
- CAS-MANAGE-01: counseling messages addressed to one guardian by the murshida (D-01 A).
- MUD-ANN-01: announcements are Info items in the digest; OVR-CAL-01: school calendar holidays pause escalation timers.
- MUD-AUDIT-01: every message, escalation, call task, meeting request and confirmation is a school-to-parent contact entry; MUD-RET-01: 2-year message retention (D-22).
