# Decision Log

*Stage 3 · Use cases and user stories · Independent concept, not affiliated with the Ministry of Education. All names and data are fictional.*

**Date:** 2026-11-29 · **Decided by:** Review Board, under authority delegated by the sponsor

## How these decisions were made

The sponsor has delegated routine product decisions to the Review Board so that design and build are not blocked. Every open question in the 35 user stories has been answered here, and every conflict found between artifacts has been resolved and applied.

- **Precedence.** When two artifacts disagree: an approved gate decision > a requirement (requirements.json v1.1) > a story > a use case. The lower artifact was changed.
- **Choosing between options.** In this order: child safety and privacy; then the working parent (fewer visits, less effort); then staff workload; then simplicity for the pilot.
- **Reversible defaults.** Values are chosen so they can be changed by configuration later; most numbers here are settings.
- **Facts about the world.** Where an answer depends on regulation or Ministry practice, the safer working assumption is adopted, marked **Assumption, verify**, and listed under [Needs real-world verification](#needs-real-world-verification).
- **Numbering.** DEC-01 to DEC-25 are the Gate 3 decisions D-01 (option A, approved) to D-25 in [gate3-decisions.md](gate3-decisions.md). New decisions start at DEC-26.

**Result:** 66 decisions (DEC-26 to DEC-91). Open questions remaining in the stories: 0, apart from 16 pointers to the 6 verification items below.

## Summary

| DEC | Topic | Decision | Artifacts changed |
|---|---|---|---|
| DEC-26 | Escalation recipients under D-01 A | Every unrestricted guardian, addressees included, gets the urgent "Please contact the school" notice, plus the wakeela call task | E5.json, UC-07, UC-07.feature |
| DEC-27 | Addressing a message to one guardian | Staff addressees are fixed to all unrestricted guardians; only the murshida may narrow them, on counseling messages | UC-07 |
| DEC-28 | Who publishes visit and meeting slots | Each staff member publishes her own slots in "My slots"; the mudira publishes school visit slots and slots for any host, and can withdraw any slot | E4.json, E10.json, UC-07, UC-11 |
| DEC-29 | Call task content | The call task says "urgent message from the school": no sender name or role | E5.json, UC-07, UC-07.feature |
| DEC-30 | Unreachable guardians | "Couldn't reach" keeps the task open; still open at 13:00 that school day alerts the mudira, with no content | E5.json, UC-07 |
| DEC-31 | Parent-started threads and "Message the school" | Guardians can start a thread with student affairs, the murshida or a current teacher; a thread with the murshida is private to that guardian | E3.json, E5.json, UC-07 |
| DEC-32 | Attachments in messages | Messages are text only in the pilot | E5.json |
| DEC-33 | Message length | 2,000 characters for staff and parents | E5.json |
| DEC-34 | Notification tier table | One shared table assigns every event to Urgent, Action or Info | E5.json |
| DEC-35 | What a push notification shows | Pushes show the event, the school and the child's first name only, never content | E5.json, E10.json |
| DEC-36 | Digest time | Digest fixed at 16:00; Info items are never pushed one by one | E5.json |
| DEC-37 | Maximum quiet hours | Quiet hours can be at most 12 hours | E5.json |
| DEC-38 | Cancelling meetings, bookings and slots | Either side can cancel up to 2 hours before; staff give a reason; the slot is offered again; moving = cancel and rebook | E4.json, E5.json, E10.json |
| DEC-39 | Hold on a time the guardian proposed | Staff have 2 school days to confirm a proposed time, then the hold is released and the guardian told | E5.json |
| DEC-40 | Bookings per staff member | One open booking per staff member per child | E4.json |
| DEC-41 | Staff accounts | Staff accounts come from a mock Noor staff list; manual add for staff not on it, verified by sign-on | E10.json |
| DEC-42 | Rights of each guardian | All unrestricted guardians have equal rights; "primary" only marks who joined first | E1.json |
| DEC-43 | Who maintains restriction flags | The wakeela or the mudira, with a required reason note | E1.json |
| DEC-44 | Alerts when a caregiver acts | No extra alerts: guardians are told of caregiver pickup requests and handovers only | E1.json |
| DEC-45 | Repeating caregiver windows | Out of the pilot | E1.json |
| DEC-46 | Caregiver ends her own access | A caregiver can tap "Leave"; same effects as a revocation; guardians notified | E1.json |
| DEC-47 | Shortening a caregiver window | Not in place: revoke and send a new invitation | E1.json |
| DEC-48 | Revocations and an offline gate | Gate syncs every 60 seconds online; same-day revocations alert the wakeela's office; stale cache needs her code | E1.json, E4.json |
| DEC-49 | "Staff replies past expected time" | Past expected time = no staff reply by the expected reply time shown to the parent | E10.json, UC-11 |
| DEC-50 | Unanswered disputes on the dashboard | A seventh card "Disputes unanswered over 3 school days" | E10.json, UC-11 |
| DEC-51 | Editing or withdrawing an announcement | No edit after publishing; the mudira can withdraw, and a correction is a new announcement | E10.json |
| DEC-52 | Important announcements | The mudira can mark an announcement "Important": Action tier, pushed but held in quiet hours | E10.json |
| DEC-53 | Exports | No exports of responses or the audit log in the pilot | E6.json, E10.json |
| DEC-54 | Audit log retention | Audit entries kept 2 years, references only, then removed with a signed checkpoint **(Assumption, verify V-04)** | E10.json, UC-11 |
| DEC-55 | Circumstance data under PDPL | Treat circumstance (and counseling) data as sensitive personal data; keep D-22 periods and the threshold of 5 **(Assumption, verify V-04)** | E7.json, E10.json |
| DEC-56 | Usage-data consent | "Share anonymous usage data" stays an opt-in consent purpose, off by default **(Assumption, verify V-04)** | E1.json |
| DEC-57 | Changing retention periods | The mudira can shorten a period but not lengthen it beyond the central default | E10.json, UC-11 |
| DEC-58 | Retention of form responses | Form responses and uploads: deleted 90 days after the form closes | E10.json, UC-11 |
| DEC-59 | Who approves excuses and early leave (V-01) | The wakeel role decides excuses, early leave and absence disputes; staff acting for her use a WKL account **(Assumption, verify V-01)** | E2.json, E3.json, E4.json |
| DEC-60 | Excuse window and existing e-excuses (V-03) | 3 school days, configurable per school; the excuse is handled in this app with no hand-off to Noor or Tawakkalna **(Assumption, verify V-03)** | E2.json, E3.json |
| DEC-61 | Counselor's title (V-02) | One configurable label, default "المرشدة الطلابية" / "Student counselor" **(Assumption, verify V-02)** | E5.json, E7.json, E8.json |
| DEC-62 | Mothers in the guardian record (V-05) | Assume not every mother is listed; "Missing a child?" is a main path, answered within 1 school day **(Assumption, verify V-05)** | E1.json |
| DEC-63 | What enters the home inbox | Inbox = things to do: unexcused absences in window, open forms, open meeting requests, a declaration's information request (submitter only) | E2.json |
| DEC-64 | Attendance marks | Present or Absent per period only; no "Late"; partial absences use the same reason list | E2.json, E3.json, E9.json |
| DEC-65 | Teacher comments: source and label (V-06) | Comments are stored in this system, labelled "Comment · teacher · date"; the grade keeps "Source: Noor" **(Assumption, verify V-06)** | E2.json, E9.json |
| DEC-66 | An excuse waiting offline | Badge stays "Unexcused" with a chip "Excuse waiting to send" | E2.json |
| DEC-67 | Caregivers and the school calendar | Caregivers see the timetable only, not the calendar | E2.json |
| DEC-68 | Grade disputes when the teacher has left | Route to the teacher who now teaches that class and subject, else the wakeela; due date unchanged | E2.json |
| DEC-69 | Withdrawing an excuse | No edit after sending; the submitter can withdraw until a decision and resend inside the window | E3.json |
| DEC-70 | Advance notice: range and lead time | One day or up to 5 consecutive school days, starting up to 30 days ahead | E3.json, UC-03 |
| DEC-71 | Cancelling an advance notice | Either guardian can cancel a notice day until 07:00 on that day | E3.json, UC-03 |
| DEC-72 | Same-day notice before school | A notice for today is accepted until 07:00 | E3.json, UC-03 |
| DEC-73 | What the teacher roster shows for a notice | Label and periods only; no reason category, note or attachment | E3.json, UC-03 |
| DEC-74 | Changing an excuse decision | A saved decision is final for the wakeela; later changes are mudira overrides with a reason | E3.json |
| DEC-75 | A pickup still pending at its time | At the pickup time the mudira is alerted and may decide; at window end it expires "Expired – no decision" | E4.json |
| DEC-76 | Cancelling a pickup | Requester or any unrestricted guardian can cancel until handover; cancelling an approved request revokes the pass | E4.json |
| DEC-77 | Child's photo on the pass | No photo on the pass | E4.json |
| DEC-78 | Recording the wakeela's phone approval offline | The wakeela reads a 4-digit approval code from her console; the gate checks it offline | E4.json, UC-06 |
| DEC-79 | Changing a published form | Fields lock on publish; the creator can extend the deadline once by up to 7 days | E6.json |
| DEC-80 | Cap on forms per family | No cap in the pilot | E6.json |
| DEC-81 | Two guardians submitting at once | First submission wins; the second is refused with "Already submitted by Noura" and can then edit | E6.json |
| DEC-82 | Declaring outside the window | Declarations are accepted all year; the window is a campaign for the notification and one reminder | E7.json, UC-09 |
| DEC-83 | Declaration categories | Add "Other", with a required description | E7.json, UC-09 |
| DEC-84 | Co-guardian and declarations | D-17 confirmed; the co-guardian may submit his own declaration for the same child | E7.json, UC-09 |
| DEC-85 | Expiry of "needs care" flags | Flags end at the end of term or when the teacher stops teaching the student; the murshida can re-enable | E7.json |
| DEC-86 | Linked concerns | The raising teacher is told her concern was added to an existing case, with reference and status only | E8.json |
| DEC-87 | Case overdue thresholds | Keep 7 / 14 / 30 days (D-15), configurable per school | E8.json, UC-08 |
| DEC-88 | Reopening a closed case | The murshida can reopen within 30 days of closing; later, a new linked case | E8.json |
| DEC-89 | Correcting a saved register | The teacher can correct until 23:59 on the same school day; later corrections go through the wakeela | E9.json |
| DEC-90 | Grade drafts | Grades can be saved as a draft; only Publish syncs to Noor and shows parents | E9.json |
| DEC-91 | Notifications for assignments | Assignments and new grades are Info tier (digest), and appear in the child summary | E9.json |

## Decisions

### DEC-26 · Escalation recipients under D-01 A

**Question.** MSG-ESC-01 Q1. D-01 option A says escalation re-notifies every unrestricted guardian plus a call task. UC-07 extension 3a5 said that when both guardians were addressees (or there is only one guardian) only a call task is created.

**Options.**

- A: re-notify every unrestricted guardian (addressees and non-addressees) and create the call task
- B: call task only when no non-addressee exists (UC-07 3a5 as written)

**Decision.** A. At 4 school hours unread, every linked guardian without a restriction flag receives an urgent notice "Please contact the school" with the school's phone number. For an addressee the card opens the message; for a non-addressee it carries no body, topic, sender role or link. The wakeela call task is always created. This holds with one guardian, with both guardians addressed, and with one addressed.

**Rationale.** D-01 is an approved gate decision and outranks the use case. A second push to an addressee who missed the first is the cheapest way to reach the household before a staff member has to phone, and it exposes nothing new.

**Changed.** E5.json MSG-ESC-01 (description, step 6, AC-H3, AC-U2, openQuestions); UC-07 3a2, 3a5, BR-5; features/UC-07.feature (escalation scenario).

### DEC-27 · Addressing a message to one guardian

**Question.** UC-07 BR-2 let any staff member narrow the addressee list, which conflicts with D-01 option A (only the murshida may address a counseling message to one guardian).

**Options.**

- A: fixed addressees for teachers, wakeela and mudira; the murshida may choose addressees on a counseling message (D-01 A)
- B: keep UC-07 BR-2 (any staff may narrow)

**Decision.** A. Addressees are always every linked guardian without a 'no contact' flag. Teachers, the wakeela and the mudira see fixed chips. Only the murshida sees "Choose addressees", and only for counseling messages.

**Rationale.** D-01 A is approved and outranks the use case. The stories already followed it; UC-07 was the lower artifact.

**Changed.** UC-07 step 2, BR-2 and UI notes. Stories already compliant (MSG-THREAD-01, FAM-GUARD-01, CAS-MANAGE-01).

### DEC-28 · Who publishes visit and meeting slots

**Question.** MUD-ADMIN-01 Q1 and PCK-SLOT-01 DG-1. UC-07 has teachers publishing their own slots; UC-11 BR-6 and MUD-ADMIN-01 said only the mudir publishes; PCK-SLOT-01 said both.

**Options.**

- A: only the mudira publishes all slots
- B: staff publish their own slots; the mudira publishes for any host and controls all
- C: staff publish, the mudira cannot

**Decision.** B. Teachers, the murshida and the wakeela publish only their own slots. The mudira publishes school visit slots ("Meet the mudira") and slots for any host, and can withdraw any slot. Staff & roles stays mudira-only.

**Rationale.** REQ-031 requires the mudir to be able to publish slots but does not say only the mudir. Staff knowing their own timetable publish more and better-placed slots, which serves the working parent, and the mudira does not become a bottleneck for 22 calendars. Easy to tighten to option A later by removing a permission.

**Changed.** E10.json MUD-ADMIN-01 (description, AC-U5, Slot host); E4.json PCK-SLOT-01 (description, roles, DG-1); UC-11 BR-6; UC-07 precondition 3.

### DEC-29 · Call task content

**Question.** Sense-check finding (privacy). The call task read "urgent message from the murshida", which tells the wakeela that counseling is involved; REQ-034 says the wakeel sees no counseling details.

**Options.**

- A: keep the sender role
- B: show "from the school" for every urgent message
- C: hide the role only for murshida messages

**Decision.** B. The call task shows the guardian to call, the child, "urgent message from the school" and the unread-since time. No sender name, role or content.

**Rationale.** Child privacy first. Option C would leak by omission (a task without a role would itself point to the murshida). The wakeela only needs to ask the guardian to open the app or call the school.

**Changed.** E5.json MSG-ESC-01 (description, step 6, AC-H4, Call task title); UC-07 3a2 and UI notes; features/UC-07.feature.

### DEC-30 · Unreachable guardians

**Question.** MSG-ESC-01 Q2. Should "Couldn't reach" escalate further to the mudira?

**Options.**

- A: no further escalation
- B: alert the mudira at the end of that school day
- C: alert the mudira after each failed call

**Decision.** B. The task stays open as "Try again" and the sender is told. If it is not "Done" by 13:00 (end of school hours, D-02) the mudira receives "Guardians of Lama could not be reached · call task open since 09:00", with no message content.

**Rationale.** A child the school urgently needs to discuss must not drop out of sight at the end of the day. One alert per day keeps the mudira's load small.

**Changed.** E5.json MSG-ESC-01 (description, AC-U4); UC-07 extension 3a6.

### DEC-31 · Parent-started threads and "Message the school"

**Question.** MSG-THREAD-01 Q1 and ABS-REVIEW-01 Q3. Can a parent start a thread, and where does "Message the school" go?

**Options.**

- A: reply only in staff-started threads
- B: new threads to student affairs only
- C: new threads to student affairs, the murshida or one of the child's current teachers

**Decision.** C. "Message the school" asks for a recipient (student affairs = the wakeela, the murshida, or one of the child's current teachers) and a topic. From a rejected excuse it goes to student affairs with the topic pre-filled ("Absence Wed 25 Nov"). A thread a guardian starts with the murshida is visible to that guardian only; all other parent-started threads are shared with every unrestricted guardian. Office-hours queuing applies.

**Rationale.** The working parent needs a formal route to the right person without a visit. Several stories already send parents to "Message the school" or to the murshida (CIR-DECLARE-01). Keeping murshida threads private protects a parent raising a sensitive matter, in the spirit of D-01 A.

**Changed.** E5.json MSG-THREAD-01 (description, AC-H5, new data element); E3.json ABS-REVIEW-01 description; UC-07 BR-2.

### DEC-32 · Attachments in messages

**Question.** MSG-THREAD-01 Q2.

**Options.**

- A: text only
- B: PDF/JPG/PNG up to 5 MB as in D-06

**Decision.** A. No attachment control in the message composer, for staff or parents.

**Rationale.** Documents already have purpose-built routes with their own access and retention rules (excuses, forms, declarations, assignments). Message attachments would create a fourth unmanaged store. Reversible after the pilot.

**Changed.** E5.json MSG-THREAD-01 (description, AC-H5, Message text).

### DEC-33 · Message length

**Question.** MSG-THREAD-01 Q4.

**Options.**

- 1,000
- 2,000
- unlimited

**Decision.** 2,000 characters per message, for staff and parents alike, with a visible counter.

**Rationale.** Long enough for a full formal letter, short enough to stay readable on a phone. A configuration value.

**Changed.** E5.json MSG-THREAD-01 (Message text).

### DEC-34 · Notification tier table

**Question.** MSG-NOTIF-01 DG-1. Events across epics had no agreed tier.

**Options.**

- A: let each story decide
- B: one shared table

**Decision.** B, as follows. **Urgent** (pushed at once, even in quiet hours): staff urgent message; escalation notice; pickup stopped at the gate; an approved pickup cancelled, revoked or expired on its day. **Action** (pushed, held in quiet hours): normal staff message and reply; meeting request, confirmation, cancellation and reminder; excuse decision and override; dispute outcome; pickup request by a caregiver, pickup approved or rejected, pass ready, handover; form published and reminder; delegation granted, accepted, revoked, ended or suspended; declaration campaign and "information requested"; counseling shared update; "Important" announcement. **Info** (16:00 digest): announcement; new assignment; newly published grade. Caregivers receive only the pickup events.

**Rationale.** Parents need one predictable rule; build and test teams need one table. Safety events about a child leaving school are Urgent; everything that asks the parent to act is Action.

**Changed.** E5.json MSG-NOTIF-01 (description, DG-1).

### DEC-35 · What a push notification shows

**Question.** Sense-check finding (privacy). No story said what a lock-screen push contains; a push carrying "Lama was very upset at break today" or a counseling topic would expose content on a shared or unlocked phone and in the push provider's logs.

**Options.**

- A: full text in the push
- B: event, school and child first name only

**Decision.** B. Example: "New message from Al-Yasmeen about Lama", "Urgent message from Al-Yasmeen about Lama". Never the message text, topic, reason, category or sender role. Content is shown only inside the app after sign-in.

**Rationale.** Child safety and privacy first. It also means the notification provider's logs hold no content, which simplifies retention (MUD-RET-01 DG-1).

**Changed.** E5.json MSG-NOTIF-01 (description, AC-H2, new Push text element), MSG-THREAD-01 DG-1; E10.json MUD-RET-01 DG-1.

### DEC-36 · Digest time

**Question.** MSG-NOTIF-01 Q1.

**Options.**

- A: fixed 16:00
- B: guardian picks the time
- C: allow individual Info pushes

**Decision.** A for the pilot. If quiet hours cover 16:00, the digest goes out when they end (already in the story).

**Rationale.** Simplest to explain and test; announcements that cannot wait use "Important" (DEC-52). Reversible: a time picker can be added later.

**Changed.** E5.json MSG-NOTIF-01 description.

### DEC-37 · Maximum quiet hours

**Question.** MSG-NOTIF-01 Q2. Should quiet hours have a maximum so Action items are not held too long?

**Options.**

- A: no limit
- B: at most 12 hours

**Decision.** B. Saving more than 12 hours shows "Quiet hours can be at most 12 hours".

**Rationale.** Prevents a setting that would hold meeting requests or pickup decisions for most of the day; safety events are Urgent anyway. A configuration value.

**Changed.** E5.json MSG-NOTIF-01 (description, AC-U2, Quiet hours end).

### DEC-38 · Cancelling meetings, bookings and slots

**Question.** MSG-MEET-01 Q1, PCK-SLOT-01 Q1 and MUD-ADMIN-01 Q2.

**Options.**

- A: no cancellation in the pilot
- B: cancel up to 2 hours before, either side
- C: cancel any time

**Decision.** B. A guardian can cancel a booking or confirmed meeting up to 2 hours before its start (reason optional); staff can cancel with a required reason. The other side is notified (Action), the slot is offered again, and moving a meeting means cancelling and agreeing a new time. A host, or the mudira, withdrawing a booked slot notifies the guardian with the reason and offers the host's next free slots. Within 2 hours, "Message the school" is offered instead.

**Rationale.** Plans change for working parents and for staff; without cancellation, slots are silently wasted. Two hours gives the other side time to react. Reversible value.

**Changed.** E5.json MSG-MEET-01 (description, AC-H6, status, reason); E4.json PCK-SLOT-01 (description, AC-H4, Slot state); E10.json MUD-ADMIN-01 (description, AC-H5).

### DEC-39 · Hold on a time the guardian proposed

**Question.** MSG-MEET-01 Q2.

**Options.**

- A: same 2 school days as D-12
- B: 1 school day

**Decision.** A. If not confirmed within 2 school days the hold is released, the request shows "Not confirmed by staff" and the guardian sees "Ms. Hessa didn't confirm this time. Choose another time or message the school."

**Rationale.** One hold rule (D-12) for both directions is simpler to explain and test.

**Changed.** E5.json MSG-MEET-01 (description, AC-H3, status).

### DEC-40 · Bookings per staff member

**Question.** PCK-SLOT-01 Q2.

**Options.**

- A: no limit
- B: one open booking per staff member per child

**Decision.** B. A second booking with the same staff member for the same child shows "You already have a booking with Ms. Maha on Thu 10 Dec. Cancel it to choose another time."

**Rationale.** Keeps scarce slots fair for other parents; a parent who needs a second meeting can cancel or message.

**Changed.** E4.json PCK-SLOT-01 (description, AC-U6).

### DEC-41 · Staff accounts

**Question.** MUD-ADMIN-01 Q3.

**Options.**

- A: import from the Noor staff list
- B: manual entry by the mudira
- C: import plus manual add

**Decision.** C. Accounts are imported from the mock Noor staff list (national ID, name, class and subject assignments); roles are assigned in this system by the mudira. Staff not on the list (e.g. a gate attendant) are added by hand and verified through the simulated single sign-on.

**Rationale.** Import avoids retyping 22 staff and keeps class assignments aligned with Noor; manual add covers roles Noor may not hold.

**Changed.** E10.json MUD-ADMIN-01 (description, DG-1).

### DEC-42 · Rights of each guardian

**Question.** FAM-GUARD-01 Q1.

**Options.**

- A: equal rights
- B: primary guardian holds extra rights (e.g. only she can delegate)

**Decision.** A. Every linked guardian without a restriction flag can excuse, dispute, delegate, revoke, book, answer forms and answer meeting requests. Only the submitter of a confidential declaration can edit or withdraw it (D-17).

**Rationale.** Serves the working parent: whichever parent is free can act. The use cases already treat guardians equally; restrictions are handled by school flags, not by rank.

**Changed.** E1.json FAM-GUARD-01 description.

### DEC-43 · Who maintains restriction flags

**Question.** FAM-GUARD-01 Q2. UC-05 says "wakeel or mudir"; FAM-GUARD-01 said the wakeela only.

**Options.**

- A: wakeela only
- B: wakeela or mudira, reason required for both

**Decision.** B. Either role can set or clear a 'no contact' or 'no pickup' flag; "Save" needs a reason note (10–300 characters, never shown to guardians); every change is logged with actor, flag, child, note and time.

**Rationale.** Custody orders can arrive when the wakeela is absent; a child's safety cannot wait. A reason on every change keeps accountability.

**Changed.** E1.json FAM-GUARD-01 (description, roles, AC-H5, Flag note).

### DEC-44 · Alerts when a caregiver acts

**Question.** FAM-DELEG-01 Q1 (parent review PAR-05).

**Options.**

- A: alert on every caregiver action, including views
- B: alert on pickup requests and handovers only

**Decision.** B. Already provided by PCK-REQUEST-01 AC-H3 and PCK-GATE-01 AC-H2.

**Rationale.** The actions that matter for the child's safety are covered; alerting on every view would flood both guardians.

**Changed.** E1.json FAM-DELEG-01 description.

### DEC-45 · Repeating caregiver windows

**Question.** FAM-DELEG-01 Q2.

**Options.**

- A: add repeating windows
- B: keep one window of up to 7 days per invitation

**Decision.** B. A guardian sends a new invitation for each window.

**Rationale.** REQ-002 does not require it, and a standing weekly grant widens a caregiver's access beyond what a guardian reviews each week. Candidate for after the pilot.

**Changed.** E1.json FAM-DELEG-01 description.

### DEC-46 · Caregiver ends her own access

**Question.** FAM-DELEG-02 Q1.

**Options.**

- A: no, only guardians end a delegation
- B: yes, "Leave"

**Decision.** B. "Leave" sets "Ended by caregiver", cancels her pending pickup requests, revokes her passes, logs her as the actor and notifies the guardians "Sara ended her caregiver access for Lama".

**Rationale.** A caregiver who can no longer collect should be able to say so in the app, so the guardians learn in time instead of at the gate.

**Changed.** E1.json FAM-DELEG-02 (description, AC-H7, AC-U3, State chip).

### DEC-47 · Shortening a caregiver window

**Question.** FAM-DELEG-02 Q2.

**Options.**

- A: edit the window
- B: revoke and re-invite

**Decision.** B.

**Rationale.** One state change (revoke) with known effects on passes is simpler and safer than editing a live grant.

**Changed.** E1.json FAM-DELEG-02 description.

### DEC-48 · Revocations and an offline gate

**Question.** FAM-DELEG-02 DG-1. How does a revocation reach an offline gate?

**Options.**

- A: rely on the cache only
- B: cache plus an office alert for same-day revocations

**Decision.** B, as a working assumption for the prototype. The gate syncs its pass and revocation list every 60 seconds while online. Offline, a cache up to 15 minutes old is used (D-10); older needs the wakeela's approval code (DEC-78). Revoking a pass issued for today also raises an alert in the wakeela's console ("Pass revoked for Lama · Sara") so the office can warn the gate.

**Rationale.** Narrows the remaining risk window for a child's safety at low cost.

**Changed.** E1.json FAM-DELEG-02 (description, DG-1); E4.json PCK-GATE-01 DG-1.

### DEC-49 · "Staff replies past expected time"

**Question.** MUD-DASH-01 Q1.

**Options.**

- A: next school day
- B: per-role targets
- C: the expected reply time already shown to the parent

**Decision.** C: the end of office hours on the next school day (UC-07 BR-6, D-03). An item leaves the list when the staff member replies.

**Rationale.** The school is measured against exactly what it promised the parent; no new number to explain.

**Changed.** E10.json MUD-DASH-01 (description, AC-H6); UC-11 BR-3.

### DEC-50 · Unanswered disputes on the dashboard

**Question.** MUD-DASH-01 Q2.

**Options.**

- A: seventh card
- B: merge into another card

**Decision.** A, with the wakeela or the grading teacher as owner.

**Rationale.** Disputes have their own owner and deadline (D-07); merging them would hide them.

**Changed.** E10.json MUD-DASH-01 (description, AC-H1); UC-11 BR-3.

### DEC-51 · Editing or withdrawing an announcement

**Question.** MUD-ANN-01 Q1.

**Options.**

- A: edit in place
- B: withdraw only
- C: neither

**Decision.** B. Withdrawing removes it from inboxes and from digests not yet sent; a guardian who already opened it sees "Withdrawn by the school · <time>". The withdrawal is logged.

**Rationale.** An edit after parents have read the text would change a recorded school-to-parent contact silently; withdraw-and-republish keeps the record honest.

**Changed.** E10.json MUD-ANN-01 (description, AC-H5, Announcement state).

### DEC-52 · Important announcements

**Question.** MUD-ANN-01 Q2.

**Options.**

- A: always Info
- B: optional Action tier
- C: optional Urgent

**Decision.** B. "Important" (e.g. "School closed tomorrow") is pushed at once as Action and is not put in the digest. Urgent stays reserved for messages about one child.

**Rationale.** A closure announced at 10:00 must not wait for the 16:00 digest; keeping it out of Urgent protects quiet hours for everything that is not about one child's safety.

**Changed.** E10.json MUD-ANN-01 (description, AC-H4, Notification tier).

### DEC-53 · Exports

**Question.** MUD-AUDIT-01 Q2 and FRM-TRACK-01 Q1.

**Options.**

- A: CSV export
- B: no export

**Decision.** B. Answers and log entries are read in the console only; a direct export request is refused with "Exports are not available in the pilot".

**Rationale.** An export is a copy outside retention and access controls (allergy notes, contact records). Ministry reporting export (OPS-10) is deferred anyway.

**Changed.** E6.json FRM-TRACK-01 (description, AC-U5); E10.json MUD-AUDIT-01 (AC-U5).

### DEC-54 · Audit log retention

**Assumption, verify (V-04)**

**Question.** MUD-AUDIT-01 Q1. D-22 does not list the audit log.

**Options.**

- A: keep for ever
- B: 2 years
- C: same as each referenced record

**Decision.** B. Assumption, verify (V-04). Entries hold references, never content. After 2 years the retention job removes them from the oldest end and writes a signed checkpoint so the chain still verifies.

**Rationale.** Two years matches the longest record period (messages) so every contact stays provable while its message exists. The PDPL position is unknown, so this is the working value.

**Changed.** E10.json MUD-AUDIT-01 (description, openQuestions), MUD-RET-01 (description, Record type, Start event); UC-11 BR-9.

### DEC-55 · Circumstance data under PDPL

**Assumption, verify (V-04)**

**Question.** CIR-DECLARE-01 Q1, MUD-RET-01 Q1, CIR-REVIEW-01 Q2 (V-04).

**Options.**

- A: treat as ordinary personal data
- B: treat as sensitive personal data

**Decision.** B. Assumption, verify (V-04). Explicit, withdrawable consent; murshida-only access; D-22 retention (30 days after the academic year ends); counts below 5 hidden with complementary suppression (D-18), and the school total shown as "<5" when fewer than 5 declarations are verified.

**Rationale.** The safer reading protects children if the answer turns out to be "sensitive"; the design already meets it, so nothing has to be rebuilt.

**Changed.** E7.json CIR-DECLARE-01 (description, openQuestions), CIR-REVIEW-01 openQuestions; E10.json MUD-RET-01 openQuestions.

### DEC-56 · Usage-data consent

**Assumption, verify (V-04)**

**Question.** FAM-ONBOARD-01 Q2.

**Options.**

- A: consent (opt-in)
- B: another lawful basis (on by default)

**Decision.** A. Assumption, verify (V-04).

**Rationale.** Consent is the stricter basis and already designed; moving to another basis later only relaxes it.

**Changed.** E1.json FAM-ONBOARD-01 openQuestions.

### DEC-57 · Changing retention periods

**Question.** MUD-RET-01 Q2.

**Options.**

- A: mudira changes freely
- B: read-only for the mudira
- C: shorten only

**Decision.** C. Lengthening is refused with "Periods can only be shortened at school level"; defaults are set centrally.

**Rationale.** Shortening only ever reduces exposure; lengthening must follow the PDPL review, not a school setting.

**Changed.** E10.json MUD-RET-01 (description, AC-U5, Retention period); UC-11 BR-9.

### DEC-58 · Retention of form responses

**Question.** MUD-RET-01 Q3.

**Options.**

- A: covered by excuse-attachment rules
- B: own record type

**Decision.** B, with 90 days after the form closes (same length as excuse attachments). Own row in Retention.

**Rationale.** Forms close on a deadline, not a decision, so the start event differs; the period aligns with D-22.

**Changed.** E10.json MUD-RET-01 (description, Record type, Start event); UC-11 BR-9.

### DEC-59 · Who approves excuses and early leave (V-01)

**Assumption, verify (V-01)**

**Question.** ABS-REVIEW-01 Q1, PCK-REQUEST-01 Q1, OVR-DISP-01 Q1, OVR-ABS-01 Q1.

**Options.**

- A: wakeel shuoon al-tullab
- B: admin staff
- C: configurable approver role

**Decision.** A, as REQ-009/REQ-038 state. Assumption, verify (V-01). If admin staff do this in practice, they are given the WKL role on their own account; no new role is needed.

**Rationale.** Matches the requirements and keeps one accountable decider per school; the role model already absorbs the other answer.

**Changed.** E3.json ABS-REVIEW-01; E4.json PCK-REQUEST-01; E2.json OVR-DISP-01, OVR-ABS-01 (openQuestions).

### DEC-60 · Excuse window and existing e-excuses (V-03)

**Assumption, verify (V-03)**

**Question.** ABS-EXCUSE-01 Q1, OVR-HOME-01 Q2, OVR-ABS-01 Q1.

**Options.**

- A: standalone excuse flow, 3 school days
- B: hand off to an existing service

**Decision.** A. Assumption, verify (V-03, V-01). The window is a school setting. If an official e-excuse service exists, the inbox item's action becomes a hand-off to it and only the status is shown here.

**Rationale.** D-05 already sets 3 days; a configurable value and a replaceable action keep both outcomes cheap.

**Changed.** E3.json ABS-EXCUSE-01; E2.json OVR-HOME-01, OVR-ABS-01 (openQuestions).

### DEC-61 · Counselor's title (V-02)

**Assumption, verify (V-02)**

**Question.** MSG-THREAD-01 Q3, CIR-REVIEW-01 Q1, CAS-MANAGE-01 Q3.

**Options.**

- A: hard-code a title
- B: one configurable label

**Decision.** B. Assumption, verify (V-02). The label is used for sender roles, the "Counseling – <name>" topic and console headings.

**Rationale.** A wording change becomes a configuration change, not a rebuild.

**Changed.** E5.json MSG-THREAD-01; E7.json CIR-REVIEW-01; E8.json CAS-MANAGE-01 (openQuestions, description).

### DEC-62 · Mothers in the guardian record (V-05)

**Assumption, verify (V-05)**

**Question.** FAM-ONBOARD-01 Q1 (parent review PAR-01).

**Options.**

- A: assume both parents are listed
- B: assume some mothers are not listed

**Decision.** B. Assumption, verify (V-05). The link request goes to the wakeela, who confirms against the school's enrolment file within 1 school day; it is designed and tested as a main path.

**Rationale.** If mothers are missing and the route is an afterthought, the trust goal fails for the parent the app most needs.

**Changed.** E1.json FAM-ONBOARD-01 (description, openQuestions).

### DEC-63 · What enters the home inbox

**Question.** OVR-HOME-01 Q1.

**Options.**

- A: actions only
- B: actions plus outcomes and passes

**Decision.** A. Excuse decisions, dispute outcomes, pickup decisions and passes are notifications and status labels, not inbox items; Info items go to the digest. A declaration's "information requested" item appears only for the submitting guardian, titled "Confidential declaration · information requested", because the inbox is otherwise shared.

**Rationale.** "All clear" must mean nothing to do. The private-item rule closes a gap where a shared inbox would have shown the co-guardian more than D-17 allows.

**Changed.** E2.json OVR-HOME-01 (description, Item type, AC-U3).

### DEC-64 · Attendance marks

**Question.** OVR-CHILD-01 Q1, TCH-ATT-01 Q2, ABS-EXCUSE-01 Q3.

**Options.**

- A: add "Late"
- B: Present / Absent only

**Decision.** B for the pilot. "Late" is removed from the child-summary status list.

**Rationale.** REQ-006 and REQ-027 need only absences; a third mark adds excuse rules nobody has defined. Addable later.

**Changed.** E2.json OVR-CHILD-01; E9.json TCH-ATT-01; E3.json ABS-EXCUSE-01 (description).

### DEC-65 · Teacher comments: source and label (V-06)

**Assumption, verify (V-06)**

**Question.** OVR-GRADES-01 Q1. Does Noor carry teacher comments?

**Options.**

- A: comments from Noor
- B: comments mastered here with their own label

**Decision.** B. Assumption, verify (V-06). If Noor does carry comments, the comment switches to the Noor label and nothing else changes.

**Rationale.** REQ-040 labels figures; a comment is not a figure, but the parent should still know who wrote it and when.

**Changed.** E2.json OVR-GRADES-01 (description, Teacher comment, openQuestions, DG-1); E9.json TCH-GRADE-01 DG-1.

### DEC-66 · An excuse waiting offline

**Question.** OVR-ABS-01 Q2.

**Options.**

- A: fifth status "Waiting to send"
- B: keep "Unexcused" with a local chip

**Decision.** B. The four statuses of REQ-006 stay; the chip tells the parent her excuse is queued.

**Rationale.** Keeps the required badge set and the use case, and still reassures the parent.

**Changed.** E2.json OVR-ABS-01 (description, AC-U3, new element).

### DEC-67 · Caregivers and the school calendar

**Question.** OVR-CAL-01 Q1.

**Options.**

- A: include the calendar
- B: timetable only

**Decision.** B. REQ-002 defines the view scope as attendance, timetable and pickups.

**Rationale.** Least access consistent with the requirement.

**Changed.** E2.json OVR-CAL-01 description.

### DEC-68 · Grade disputes when the teacher has left

**Question.** OVR-DISP-01 Q2.

**Options.**

- A: the wakeela, mudira as fallback
- B: current subject teacher, else the wakeela

**Decision.** B. The mudira still sees it if it goes overdue (D-07).

**Rationale.** The current subject teacher can judge the grade; the wakeela is the existing fallback for records.

**Changed.** E2.json OVR-DISP-01 (description, AC-H3).

### DEC-69 · Withdrawing an excuse

**Question.** ABS-EXCUSE-01 Q2.

**Options.**

- A: no change after sending
- B: edit until decided
- C: withdraw until decided

**Decision.** C. "Withdraw excuse" returns the absence to "Unexcused" for both guardians, removes it from the queue and is logged.

**Rationale.** Lets a parent fix a wrong file or reason without staff help, while the wakeela never sees an excuse change under her.

**Changed.** E3.json ABS-EXCUSE-01 (description, AC-H4, Absence status).

### DEC-70 · Advance notice: range and lead time

**Question.** ABS-NOTICE-01 Q1.

**Options.**

- A: single day only
- B: up to 5 school days, up to 30 days ahead

**Decision.** B. A range shows one row per school day; a longer range is refused with "A notice can cover up to 5 school days".

**Rationale.** Official travel and planned surgery span days; one notice saves the parent repeated entries.

**Changed.** E3.json ABS-NOTICE-01 (description, steps, AC-H3, AC-U1, AC-U2, Planned date); UC-03 BR-5.

### DEC-71 · Cancelling an advance notice

**Question.** ABS-NOTICE-01 Q2.

**Options.**

- A: no cancel
- B: cancel until 07:00 on the day

**Decision.** B. Rosters update at once; after 07:00 the action is not offered.

**Rationale.** Plans change; a stale notice would mislead the teacher.

**Changed.** E3.json ABS-NOTICE-01 (description, AC-H5, Notice status); UC-03 BR-5.

### DEC-72 · Same-day notice before school

**Question.** ABS-NOTICE-01 Q3.

**Options.**

- A: refuse today
- B: accept today before 07:00

**Decision.** B. After 07:00 it is refused and the parent submits an excuse once the absence is recorded.

**Rationale.** A child who wakes up ill is the commonest case; telling the school before the register is taken saves a call.

**Changed.** E3.json ABS-NOTICE-01 (description, AC-U1); UC-03 BR-5.

### DEC-73 · What the teacher roster shows for a notice

**Question.** Sense-check finding (privacy). ABS-NOTICE-01 showed teachers the reason category (e.g. "Bereavement", "Medical appointment").

**Options.**

- A: show the category
- B: label and periods only

**Decision.** B. The excuse and its reason go to the wakeela only, as for any excuse.

**Rationale.** A teacher needs to know the child will be away, not why; least access.

**Changed.** E3.json ABS-NOTICE-01 (description, step 6, AC-U4, Roster label); UC-03 BR-5.

### DEC-74 · Changing an excuse decision

**Question.** ABS-REVIEW-01 Q2.

**Options.**

- A: wakeela may reverse her own decision
- B: only a mudira override

**Decision.** B.

**Rationale.** One audited change path (REQ-009 override) instead of two; parents never see a decision flip without a recorded reason.

**Changed.** E3.json ABS-REVIEW-01 (description, AC-H4).

### DEC-75 · A pickup still pending at its time

**Question.** PCK-REQUEST-01 Q2.

**Options.**

- A: expire at the pickup time
- B: stay open
- C: alert the mudira at the pickup time, expire at window end

**Decision.** C. The requester then sees "The school didn't decide in time. Call the school." with the phone number.

**Rationale.** The parent may already be at the gate; the window gives the school its last chance to decide, and a parent is never left waiting without an answer.

**Changed.** E4.json PCK-REQUEST-01 (description, AC-H4, Request status).

### DEC-76 · Cancelling a pickup

**Question.** PCK-REQUEST-01 Q3.

**Options.**

- A: no cancel
- B: cancel Pending only
- C: cancel until handover, revoking the pass

**Decision.** C. The collector, both guardians and the wakeela's queue see "Cancelled by <name>".

**Rationale.** A cancelled pickup with a live pass is a safety gap.

**Changed.** E4.json PCK-REQUEST-01 (description, AC-H5).

### DEC-77 · Child's photo on the pass

**Question.** PCK-PASS-01 Q1 (OPS-03).

**Options.**

- A: show the photo
- B: no photo

**Decision.** B. The gate checks the collector's national ID; staff bring the child to the gate.

**Rationale.** A child's photo stored on a caregiver's phone is a privacy risk with little gain, since the gate does not identify the child from the pass.

**Changed.** E4.json PCK-PASS-01 description.

### DEC-78 · Recording the wakeela's phone approval offline

**Question.** PCK-GATE-01 Q1.

**Options.**

- A: gate user ticks the wakeela's name
- B: approval code checked offline against a cached daily key

**Decision.** B. Three wrong codes lock that pass on the device; the approval is logged with the wakeela's name.

**Rationale.** A tick box can be pressed by anyone; a code proves the wakeela was actually reached, protecting the child at the one point a stale cache could let a revoked pass through.

**Changed.** E4.json PCK-GATE-01 (description, AC-U5, Phone approval by); UC-06 extension 8a.

### DEC-79 · Changing a published form

**Question.** FRM-CREATE-01 Q1.

**Options.**

- A: nothing changes after publish
- B: fields locked, deadline extension allowed
- C: full editing

**Decision.** B. No new approval for an extension; the new deadline shows on every card and the change is logged; moving it earlier is refused.

**Rationale.** Gives late parents a chance without changing questions others already answered.

**Changed.** E6.json FRM-CREATE-01 (description, AC-H4).

### DEC-80 · Cap on forms per family

**Question.** FRM-CREATE-01 Q2.

**Options.**

- A: weekly cap
- B: no cap

**Decision.** B. Multi-class forms already need approval; volumes are reviewed after the pilot.

**Rationale.** A cap would block legitimate class forms; approval already filters wide ones.

**Changed.** E6.json FRM-CREATE-01 description.

### DEC-81 · Two guardians submitting at once

**Question.** FRM-FILL-01 Q1.

**Options.**

- A: second overwrites
- B: second refused

**Decision.** B.

**Rationale.** No answer is silently lost; editing stays available until the deadline.

**Changed.** E6.json FRM-FILL-01 AC-H2.

### DEC-82 · Declaring outside the window

**Question.** CIR-DECLARE-01 Q2.

**Options.**

- A: window only, otherwise message the murshida
- B: all year

**Decision.** B.

**Rationale.** A bereavement in March needs support in March; routing it through a message would put sensitive content outside the protected flow.

**Changed.** E7.json CIR-DECLARE-01 (description, preconditions, AC-H6, AC-U2 removed, Window closes); UC-09 extension 2a, BR-1.

### DEC-83 · Declaration categories

**Question.** CIR-DECLARE-01 Q3.

**Options.**

- A: four categories only
- B: add named categories
- C: add "Other"

**Decision.** C. "Other" is counted like any category under D-18.

**Rationale.** No family should be turned away for not fitting a list; one general category is easier to extend later than several guesses now.

**Changed.** E7.json CIR-DECLARE-01 (description, AC-U3, Category, Description); UC-09 BR-1.

### DEC-84 · Co-guardian and declarations

**Question.** CIR-DECLARE-01 Q4.

**Options.**

- A: only one declaration per child
- B: each guardian may submit his or her own

**Decision.** B. Each guardian sees the other's declaration as existence and status only.

**Rationale.** Either parent may hold the relevant facts; D-17 still protects the content.

**Changed.** E7.json CIR-DECLARE-01 (description, AC-H5); UC-09 extension 6a.

### DEC-85 · Expiry of "needs care" flags

**Question.** CIR-REVIEW-01 Q3.

**Options.**

- A: until disabled
- B: automatic end at term end or reassignment

**Decision.** B. Each automatic end is logged.

**Rationale.** Least access over time; a flag nobody remembers is a quiet label on a child.

**Changed.** E7.json CIR-REVIEW-01 (description, AC-U3, new element).

### DEC-86 · Linked concerns

**Question.** CAS-RAISE-01 Q1.

**Options.**

- A: invisible linkage
- B: tell her, without other teachers' identities or concerns

**Decision.** B (already AC-H3).

**Rationale.** She needs to follow the status; she does not need to know who else raised what.

**Changed.** E8.json CAS-RAISE-01 description.

### DEC-87 · Case overdue thresholds

**Question.** CAS-MANAGE-01 Q1.

**Options.**

- A: keep D-15
- B: shorter thresholds

**Decision.** A. Reviewed with the pilot murshidas after the first term.

**Rationale.** D-15 is a gate default; making it a setting keeps it reversible.

**Changed.** E8.json CAS-MANAGE-01 description; UC-08 BR-7.

### DEC-88 · Reopening a closed case

**Question.** CAS-MANAGE-01 Q2.

**Options.**

- A: never
- B: within 30 days
- C: any time

**Decision.** B. Reopening adds "Reopened · <date> · <name>" to the history.

**Rationale.** A relapse soon after closing belongs to the same story; after 30 days a fresh case keeps retention clocks clear.

**Changed.** E8.json CAS-MANAGE-01 (description, AC-H1, Status).

### DEC-89 · Correcting a saved register

**Question.** TCH-ATT-01 Q1.

**Options.**

- A: same day
- B: within the excuse window

**Decision.** A. Later corrections normally come through a guardian's dispute (OVR-DISP-01).

**Rationale.** Keeps absences stable while parents are excusing them, and leaves one audited route for late changes.

**Changed.** E9.json TCH-ATT-01 (description, AC-U6).

### DEC-90 · Grade drafts

**Question.** TCH-GRADE-01 Q1.

**Options.**

- A: publish only
- B: drafts allowed

**Decision.** B.

**Rationale.** Teachers enter grades in more than one sitting; drafts prevent half-entered results reaching parents.

**Changed.** E9.json TCH-GRADE-01 (description, AC-H5, Assessment state).

### DEC-91 · Notifications for assignments

**Question.** TCH-GRADE-01 Q2.

**Options.**

- A: no notification
- B: Info digest
- C: Action

**Decision.** B, as in DEC-34.

**Rationale.** Parents see the week's work once a day without one push per assignment.

**Changed.** E9.json TCH-GRADE-01 description.

## Needs real-world verification

These working assumptions are built into the prototype. Each must be checked with the Ministry, a practising school or the privacy review before the pilot goes live. None blocks design or build.

| Item | Question | Decision | Working assumption | If the answer differs |
|---|---|---|---|---|
| V-01 | Does the wakeel shuoon al-tullab approve excuses and early leave in government schools, or do admin staff do it on the wakeel's behalf? | DEC-59 | The wakeel role decides excuses, early leave and absence disputes. | Give admin staff the WKL role on their own accounts; no design change. |
| V-02 | What is the counselor's current official title? | DEC-61 | Configurable label, default "المرشدة الطلابية" / "Student counselor". | Change one label. |
| V-03 | Do Noor or Tawakkalna already offer e-excuses, and what excuse window do schools apply? | DEC-60 | Standalone excuse flow; 3 school days, configurable per school. | Change the window setting; if a service exists, the inbox action becomes a hand-off and the app shows status only. |
| V-04 | Is circumstance data "sensitive" under PDPL? Are the D-22 periods, the usage-data basis and audit-log retention acceptable? | DEC-54, DEC-55, DEC-56 | Treated as sensitive: explicit consent, murshida-only access, D-22 periods, threshold 5; usage data opt-in; audit log 2 years. | Retention values are settings (DEC-57); consent wording is versioned (CIR-1.0, notice 1.0). |
| V-05 | Does the Noor guardian record list mothers who are not the registered wali al-amr? | DEC-62 | Not always; "Missing a child?" is a main path answered within 1 school day. | If all mothers are listed, the route remains as a fallback. |
| V-06 | Does Noor carry teacher comments per grade? | DEC-65 | Comments are stored in this system with their own label. | Switch the comment's label to the Noor source. |

Story pointers: FAM-ONBOARD-01 Q1–Q2, OVR-HOME-01 Q2, OVR-GRADES-01 Q1, OVR-ABS-01 Q1, OVR-DISP-01 Q1, ABS-EXCUSE-01 Q1, ABS-REVIEW-01 Q1, PCK-REQUEST-01 Q1, MSG-THREAD-01 Q3, CIR-DECLARE-01 Q1, CIR-REVIEW-01 Q1–Q2, CAS-MANAGE-01 Q3, MUD-AUDIT-01 Q1, MUD-RET-01 Q1.

## Consistency fixes

Smaller harmonisations made during the sense-check, without a separate decision:

- Lama's class is "5/2" in every artifact (E6–E10, UC-08 to UC-11 and their features used "5-B"); the other Grade 5 class is "5/3"; "Grade 5-B" became "Class 5/2".
- One file-type error message: "Attach a PDF, JPG or PNG up to 5 MB" (FRM-FILL-01, CIR-DECLARE-01, TCH-GRADE-01 and UC-09 used "Maximum 5 MB, PDF or image").
- Teacher comment limit is 300 characters in OVR-GRADES-01, matching TCH-GRADE-01 and UC-08 BR-6 (it said 500).
- CIR-REVIEW-01 support entries were dated 13 Dec 2026 although added at verification on 08 Dec; now dated 08 Dec.
- Gate refusal message is "The gate sees pass data only" everywhere (PCK-GATE-01, UC-06, UC-06.feature used "Not available for the gate role").
- Refusal for a child the parent is not linked to is "You don't have access to this child." in MUD-ADMIN-01 and UC-11.feature, matching OVR-CHILD-01 (they said "Not available").
- Every staff role that can message (teacher, murshida, wakeela, mudira) can mark a message Urgent; MSG-ESC-01 left out the mudira.
- UC-03 BR-4 now skips guardians with a 'no contact' flag for decision notices, as ABS-REVIEW-01 AC-U5 already did.
- UC-08 BR-7, UC-11 BR-3 and BR-9 updated to match DEC-49, DEC-50, DEC-54, DEC-57, DEC-58 and DEC-87.
- To stay within 4–10 acceptance criteria per story, related criteria were merged without losing a behaviour or a REQ reference: ABS-EXCUSE-01 (the "Other" note rule joined AC-U1), PCK-REQUEST-01 (both caregiver-window refusals in AC-U2), PCK-SLOT-01 (booking visibility in AC-H2), MSG-THREAD-01 (both office-hours examples in AC-H3), FRM-CREATE-01 (approval in AC-H2), FRM-TRACK-01 (no reminder after close in AC-H5), MUD-ANN-01 (read-rate counting in AC-H2), FAM-DELEG-02 (invitation invalidation in AC-H3), CIR-DECLARE-01 (window-closed AC removed by DEC-82).
- Every data gap now carries a working assumption so the prototype can be built against mocks.
- Dates and weekdays in all scenarios were checked against the 2026–27 calendar (e.g. Wed 25 Nov, Thu 3 Dec, Tue 8 Dec); no errors found. Due-date arithmetic in OVR-DISP-01 AC-H2 and MSG-ESC-01 AC-H1 was rechecked and is correct.
- gate3-decisions.md now points to this log.

## Design v2 (2026-11-30)

| ID | Decision | Why |
|---|---|---|
| DEC-92 | Retire design v1 and rebuild five main screens; screens take priority over a full design system | Client rejected v1. (The first v2 pass used an editorial, Thmanyah-inspired style; superseded by DEC-98.) |
| DEC-93 | ~~Parent copy in everyday Saudi dialect~~ superseded by DEC-99 | Client found the result too informal. |
| DEC-94 | IBM Plex Sans Arabic (OFL), self-hosted, in place of the Thmanyah typeface | Thmanyah's typeface licence forbids hosting and redistribution; no paid font API. |
| DEC-95 | In Arabic, metadata separators use "•" instead of "·" | The middle dot reads like the Arabic-Indic zero (٠): "5/2 · Lama" looked like "5/20". |
| DEC-96 | Build v2 in code first and redraw in Figma after the MCP limit resets | The Figma Starter plan's MCP call limit was reached; the client said to move on to the prototype and not wait. |
| DEC-97 | Demo time fixed at Sun 29 Nov 2026 09:40 | Makes the deadlines in the stories (excuse window, meeting reply) line up in the prototype and in tests. |
| DEC-98 | Calm visual style: light surfaces, one accent colour (`#0F6B5C`), small status pills, no hero blocks | Client: "simple and nice and easy for the eye to skim". |
| DEC-99 | Neutral, concise copy: noun-phrase labels, no explanatory sentences, gender-neutral where possible | Client: too informal and too self-explanatory; it read as machine-written. |
| DEC-100 | An automated test fails the build if any interface string is over 8 words (message bodies and the disclaimer excepted) | Keeps the copy from drifting back into explanations. |
| DEC-101 | Late arrivals are excused through the same flow as absences (REQ-006, REQ-008, ABS-EXCUSE-01 AC-H5) | Parent interviews: excusing lateness from home matters as much as excusing absences. |
