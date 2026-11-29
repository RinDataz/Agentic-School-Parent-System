# E4 · Pickups & Visits: User Story Specification

## Document Metadata

| Field | Value |
|---|---|
| Target release | Pilot |
| Epic | **Pickups & Visits** (E4) |
| Document status | Reviewed · decisions DEC-26–DEC-91 applied |
| Product Owner | Rinad Almjishai |
| Product Reviewer | Review Board |
| Product Designer | — |

## Purpose

This spec defines the early-pickup flow end to end: the guardian's or caregiver's request, the wakeela's approval, the signed single-use pass on the collector's phone (including offline), and the scan-only gate console that records the handover. It also defines how a guardian books a published visit or meeting slot. It is written for the design, build and test teams of the parent app, the wakeela console and the gate console.

## Rationale

Discovery found that early pickup still needs a school visit or phone call (F-02) and that caregivers do pickups but can't act without the parent's authorization (F-06). The Gate 2 review flagged that a static pickup QR can be screenshotted, forwarded or replayed (PRV-03), that nobody at the gate was defined (OPS-03), that pickups were routed to the mudir instead of the wakeel (OPS-01), and that a pass must work with the weak signal at the gate (PAR-07). The stories below make the pass a signed, single-use, rolling token bound to one child and one collector, verified by a gate role that sees nothing else.

## Personas

- Parent / guardian (Noura, primary guardian; Khalid, co-guardian)
- Caregiver (Sara, 22) — requester and collector within her pickup delegation
- Wakeela shuoon al-tullab (Ms. Latifa) — approves pickups
- Gate attendant (Umm Saad) — scans passes and records handovers
- Mudira (Ms. Nouf) — override and audit; publishes visit slots
- Staff who publish meeting slots (Ms. Hessa, Ms. Maha)

---

# User Stories

| User Story ID | Story | Priority | Requirements | Use cases |
|---|---|---|---|---|
| PCK-REQUEST-01 | Request an early pickup | Must | REQ-011 | UC-06 |
| PCK-PASS-01 | Receive and show a pickup pass | Must | REQ-012, REQ-045 | UC-06 |
| PCK-GATE-01 | Verify a pickup pass at the gate | Must | REQ-039 | UC-06 |
| PCK-SLOT-01 | Book a school visit slot | Should | REQ-013 | UC-07, UC-11 |

---

## Request an early pickup

**User Story**  
As a guardian or an authorized caregiver, I can request an early pickup for a child with the date, time, reason and collector so that the school approves it in advance and nobody has to phone or visit.

**Description**  
"Request pickup" on a child's card opens a sheet with date (default today), time, reason category, optional note and collector. The collector list shows only eligible people: the requesting guardian, any other linked guardian without a 'no pickup' flag, and caregivers whose active pickup delegation covers the whole 60-minute window (FAM-DELEG-01). A caregiver sees the action only while her delegation is active, and the collector is fixed to herself. The time must fall inside school hours (07:00–13:00, Sun–Thu, D-02) and be at least 15 minutes ahead (D-09). One open request is allowed per child per day.

A valid request is stored as "Pending" and placed in the wakeela's "Today's pickups" queue with requester, collector, child, class, time and reason. The wakeela approves or rejects there; a rejection needs a reason. If the wakeela is absent, the mudira can decide as a logged override. Approval triggers pass issue (PCK-PASS-01). Requests need a connection: unlike excuses, a pickup is time-critical and is not queued offline. Restriction flags are never revealed (REQ-042). A request still Pending at its pickup time alerts the mudira, who may decide as an override; at the end of the window it expires as "Expired – no decision" (DEC-75). The requester or any unrestricted guardian can cancel until the handover; cancelling an approved request revokes its pass (DEC-76).

**Roles**  
Parent / guardian, Caregiver, Wakeela shuoon al-tullab, Mudira (override)

**Preconditions**

- The requester is signed in and is a linked guardian of the child without a 'no pickup' flag, or a caregiver with an active "Pickup" delegation for the child.
- The school has a user in the wakeel role, or the mudira covers.
- The device is online.

**Steps**

1. Noura taps "Request pickup" on Lama's card.
2. System checks Lama's custody record and shows the sheet: date (today), time, reason chips (Medical appointment, Family matter, Official appointment, Other), note, and the collector list "Noura", "Khalid", "Sara · Caregiver · until 14:00".
3. Noura enters Tue 8 Dec 2026, 11:00, reason "Medical appointment", note "Dentist, Al-Malqa clinic", selects Sara and taps "Send".
4. System validates time and collector eligibility, stores the request as "Pending", adds it to Ms. Latifa's "Today's pickups" queue and shows Noura "Sent to the school".
5. Ms. Latifa opens the queue item at 09:52, which shows "Lama · 5/2", requester "Noura (mother)", collector "Sara (caregiver)", "11:00" and "Medical appointment · Dentist, Al-Malqa clinic", and taps "Approve".
6. System sets the request to "Approved", writes an audit entry, starts pass issue (PCK-PASS-01) and notifies Noura and Khalid "Pickup approved: Sara collects Lama, 11:00–12:00".

**Post Conditions**

- The request is stored with requester, collector, child, time, reason and decision.
- An approved request has triggered pass issue; a rejected one has a reason visible to the requester and no pass.
- Request, decision and any refusal are in the audit log.

**Acceptance Criteria**

- AC-H1: A valid request appears in Ms. Latifa's "Today's pickups" queue with requester "Noura (mother)", collector "Sara (caregiver)", child "Lama · 5/2", time and reason, and she can approve it there. (REQ-011)
- AC-H2: Rejecting with the reason "Maths exam in period 4. Please request 12:00 instead." sets the request "Rejected"; the requester (and Noura, if Sara requested) sees the reason and no pass is issued; rejecting without a reason is blocked with "A reason is required". (REQ-011)
- AC-H3: When Sara requests on her own app, the collector is fixed to "Sara" and can't be changed, and Noura and Khalid are notified of the request.
- AC-H4: When Ms. Latifa is absent, or a request is still Pending at its pickup time (the mudira is alerted "Pickup at 11:00 for Lama still pending"), Ms. Nouf can approve or reject from her console only after entering an override reason, which is logged with actor and time; a request still Pending at the end of its window becomes "Expired – no decision" and the requester sees "The school didn't decide in time. Call the school." with its phone number. (REQ-011)
- AC-H5: Until the handover, the requester or any unrestricted guardian can tap "Cancel pickup"; a Pending request becomes "Cancelled" and leaves the queue, an Approved one also revokes its pass, and the collector, both guardians and Ms. Latifa's queue show "Cancelled by Noura".
- AC-U1: A time outside 07:00–13:00, in the past or less than 15 minutes ahead blocks "Send" and states the rule, e.g. "Choose a time between 07:00 and 13:00" or "Choose a time at least 15 minutes from now".
- AC-U2: When Sara's delegation ends at 11:30 and the window is 11:00–12:00, "Send" is blocked with "Sara's caregiver window ends at 11:30. Choose 10:30 or earlier, or another collector."; Sara requesting for Wed 9 Dec, outside her delegation, is refused with "Outside your caregiver window (Tue 8 Dec, 07:00–14:00)" and the attempt is logged.
- AC-U3: Khalid, flagged 'no pickup' for Lama, sees no "Request pickup" action and is left out of Noura's collector list; a request he sends directly to the server is refused with "Not available for this child. Contact the school.", reveals no flag detail, is logged and adds an item to Ms. Latifa's queue.
- AC-U4: A second request for the same child and day while one is Pending or Approved shows "A pickup for Lama is already booked for 11:00" and is not sent.
- AC-U5: With no connection, "Send" is disabled and the sheet shows "You're offline. Pickup requests need a connection. For an emergency, call the school." with the school's phone number.

**User Story ID:** PCK-REQUEST-01  
**Priority:** Must · **Requirements:** REQ-011 · **Use cases:** UC-06

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Child name and class | Text, e.g. "Lama · 5/2" | Read-only |
| Pickup date | Date; school day; default today; caregiver limited to her delegation dates | Yes |
| Pickup time | Time (HH:MM, 5-minute steps), 07:00–13:00, ≥ now + 15 min | Yes |
| Pass window | Derived: pickup time to pickup time + 60 min | Read-only |
| Reason category | Enum: Medical appointment, Family matter, Official appointment, Other | Yes |
| Note | Text, up to 300 characters | Conditional (required when reason is Other) |
| Collector | Single choice from eligible list (guardians without 'no pickup' flag, caregivers whose pickup delegation covers the window); fixed to self for a caregiver | Yes |
| Collector eligibility label | Text, e.g. "Caregiver · until 14:00" | Read-only |
| Requester and relation | Text, e.g. "Noura (mother)" | Read-only |
| Request status | Enum: Pending, Approved, Rejected, Cancelled, Expired – no decision, Done | Read-only |
| Decision | Enum: Approve, Reject (wakeela; mudira as override) | Yes |
| Rejection reason | Text, 1–300 characters | Conditional (when Reject) |
| Override reason | Text, 1–300 characters | Conditional (when the mudira decides) |
| Decided by and at | Staff user and timestamp | Read-only |

**Open Questions**

- Q1: Resolved as assumption → DEC-59 (verify V-01): the wakeel role approves early leave.

**Data Gaps**

- DG-1: Source and format of the custody record and restriction flags. Working assumption: the school-entered flags held in this system (FAM-GUARD-01, DEC-43).
- DG-2: Whether an approved early leave must be written to Noor. Working assumption: not in the pilot; the handover log is the record of the early leave.

---

## Receive and show a pickup pass

**User Story**  
As the named collector, I can open a secure pickup pass on my phone, even with no signal at the gate, so that I can collect the child at the approved time without an argument at the gate.

**Description**  
On approval, the server issues a signed, single-use pass bound to one child and one named collector, valid only in the approved window of at most 60 minutes. The pass is sent to the collector's app only and stored on that device with the child's last-synced status, so both work offline, labelled with their "updated at" time. The pass screen is full-screen at maximum brightness and shows the child's name, "Collector: Sara", the window with a countdown, and a QR code that refreshes every 30 seconds with a moving seconds ring (D-10). The gate accepts only a code up to 60 seconds old, so screenshots fail (PCK-GATE-01).

A guardian who is not the collector sees the pass details and status ("Issued to Sara · Not used yet") but never the QR. The pass moves through Not yet valid, Valid, Used, Expired, Revoked and Suspended. Revoking the delegation or a new 'no pickup' flag on the collector revokes the pass within 5 seconds (FAM-DELEG-02). Once used, expired or revoked and the device is online, the pass is removed from the device; pass records are retained 30 days (D-22). The pass never shows the child's photo: the gate checks the collector's national ID and staff bring the child to the gate (DEC-77).

**Roles**  
Caregiver (collector), Parent / guardian (collector or viewer)

**Preconditions**

- The pickup request is Approved (PCK-REQUEST-01).
- The collector is signed in on her own device, and the app was online at least once after the pass was issued.

**Steps**

1. Ms. Latifa approves the request at 09:52.
2. System fixes the window to 11:00–12:00, signs a single-use pass bound to Lama and Sara's verified identity, delivers it to Sara's app only, stores it with Lama's last-synced status on Sara's device, and notifies Sara "Your pickup pass for Lama is ready · 11:00–12:00".
3. At 11:18 Sara, with no signal, opens the pass from Lama's card.
4. System shows the pass from device storage full-screen: "Lama", "Collector: Sara", "11:00–12:00" with time remaining, a QR that refreshes every 30 seconds with a seconds ring, the banner "Offline · pass saved 09:52" and Lama's status card "Updated at 09:52".
5. Umm Saad scans the code and confirms the handover (PCK-GATE-01).
6. System marks the pass "Used" and, when Sara's device is next online, removes the pass and cached status from it.

**Post Conditions**

- Exactly one valid pass exists per approved request, held only on the collector's device.
- The pass state is recorded on the server and reflected on every guardian's view.
- Pass issue and every state change are in the audit log.

**Acceptance Criteria**

- AC-H1: After approval, a signed single-use pass for child "Lama" and collector "Sara", valid 11:00–12:00, appears in Sara's app only; the window is never longer than 60 minutes. (REQ-012)
- AC-H2: The QR code on the pass changes every 30 seconds and shows a seconds ring counting down to the next change. (REQ-012)
- AC-H3: In airplane mode, the pass opens with "Collector: Sara" and a refreshing QR, the banner "Offline · pass saved 09:52", and Lama's status card shows "Updated at 09:52". (REQ-045)
- AC-H4: Noura, who is not the collector, sees "Issued to Sara · Not used yet" with the window and no QR code.
- AC-H5: After the handover, the pass shows "Used · 11:21" to Sara, Noura and Khalid and can no longer be displayed as a QR.
- AC-U1: Before 11:00 the pass shows "Not yet valid · from 11:00" with the QR visible; after 12:00 it shows "Expired at 12:00" with no QR and the action "Ask for a new time", which starts PCK-REQUEST-01 and notifies Noura. (REQ-012)
- AC-U2: When Noura revokes Sara's delegation at 11:05, the pass shows "Revoked" with no QR on Sara's next sync, the server rejects it within 5 seconds, and Noura sees "No collector is booked for Lama". (REQ-012)
- AC-U3: A screenshot of the pass taken at 11:10 is rejected at the gate at 11:15 as "Not a live pass" (code older than 60 seconds). (REQ-012)
- AC-U4: If Sara's app was never online after issue, Lama's card shows "Your pass is waiting · connect once to download it" and no pass can be shown offline.
- AC-U5: Signing in on a second device as Sara shows the pass only after an online sync, and the first device's copy stops generating codes.

**User Story ID:** PCK-PASS-01  
**Priority:** Must · **Requirements:** REQ-012, REQ-045 · **Use cases:** UC-06

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Pass ID | Opaque identifier | Read-only |
| Child name | Text | Read-only |
| Collector name | Text, e.g. "Collector: Sara" | Read-only |
| Valid window | Time range, ≤ 60 minutes, e.g. 11:00–12:00 | Read-only |
| Time remaining | Countdown (mm:ss) to window end | Read-only |
| Rolling QR code | Signed code bound to pass ID, collector and time step; refreshes every 30 s | Conditional (collector's device, state Not yet valid or Valid) |
| Refresh ring | Visual seconds indicator 30→0 | Conditional (when QR shown) |
| Pass state | Enum: Not yet valid, Valid, Used, Expired, Revoked, Suspended | Read-only |
| Used at | Timestamp | Conditional (when Used) |
| Offline banner | Text "Offline · pass saved HH:MM" | Conditional (when offline) |
| Child status card | Last-synced attendance status with "Updated at HH:MM" | Read-only |
| Issued at | Timestamp | Read-only |
| Issued to (viewer label) | Text, e.g. "Issued to Sara · Not used yet" | Conditional (non-collector guardian view) |

**Open Questions**

—

**Data Gaps**

- DG-1: Signing scheme, key rotation and the rolling-code algorithm. Working assumption: the server signs the pass with an asymmetric key rotated each term; the rolling code is derived from a per-pass secret with a 30-second step, and the gate accepts the current and previous code, which tolerates up to 30 seconds of clock drift.
- DG-2: Secure on-device storage and device binding. Working assumption: the platform's secure key store; the per-pass secret is bound to a device key at download, so a copied pass cannot generate codes.
- DG-3: Simulated national single sign-on payload used to bind the pass. Working assumption: as FAM-ONBOARD-01 DG-2; the pass binds to the national ID.

---

## Verify a pickup pass at the gate

**User Story**  
As the gate attendant, I can scan a pickup pass and get one clear answer with the collector's name, then record the handover, so that a child leaves only with the named adult at the approved time.

**Description**  
The gate role has a scan-only console with one "Scan" button. A scan verifies the signature, that the code is live (up to 60 seconds old), the window, single-use status, the school and the revocation list, and shows one result: green "VALID" (child name, grade, class, "Collector: Sara", "Check the collector's national ID"), red "REJECTED" with the reason, or amber "NOT YET VALID" / "Can't confirm revocation". A valid scan alerts the wakeela's office "Collector at gate for Lama". The only actions are "Confirm handover" and "ID doesn't match".

Every scan, valid or rejected, is logged with pass ID, result, reason, gate user and time; every handover with time, gate user, collector and child. If the gate device is offline, it verifies against its cached list of today's passes and revocations: if the cache is no older than 15 minutes it works normally and uploads the handover within 1 minute of reconnecting; if older, it shows amber and enables "Confirm handover" only after the wakeela approves by phone: her console shows a 4-digit approval code for that pass, she reads it out, and the gate device checks it offline against the daily key it cached at its morning sync (DEC-78). The gate role can't open grades, messages, cases, forms or circumstances (REQ-034).

**Roles**  
Gate attendant, Wakeela shuoon al-tullab (alerts, phone approval)

**Preconditions**

- Umm Saad is signed in to the gate console on the Al-Yasmeen "Gate 1" device with the GATE role.
- The gate device has synced today's pass and revocation list at least once.

**Steps**

1. Umm Saad taps "Scan" and scans the live QR on Sara's phone at 11:18.
2. System verifies the pass and shows green "VALID": "Lama · Grade 5 · Class 5/2 · Collector: Sara · Check the collector's national ID", logs the scan and alerts Ms. Latifa's office "Collector at gate for Lama".
3. Umm Saad compares Sara's national ID card with the name shown; the duty staff member brings Lama to the gate.
4. System shows the request in Ms. Latifa's queue as "Collector at gate".
5. Umm Saad taps "Confirm handover" at 11:21.
6. System marks the pass "Used", logs the handover (11:21, gate user Umm Saad, collector Sara, child Lama), shows "Handed over 11:21", moves the item to "Done" in Ms. Latifa's queue and notifies Noura and Khalid "Lama left school with Sara at 11:21".

**Post Conditions**

- The pass is Used and can't be scanned again.
- Scan and handover entries are in the audit log.
- Guardians without a 'no contact' flag have been notified of the handover.

**Acceptance Criteria**

- AC-H1: A valid scan shows "VALID" with "Lama", "Grade 5", "Class 5/2", "Collector: Sara" and "Check the collector's national ID", and nothing else about the child.
- AC-H2: "Confirm handover" logs a handover entry with time "11:21", gate user "Umm Saad", collector "Sara" and child "Lama", and Noura and Khalid receive "Lama left school with Sara at 11:21". (REQ-039)
- AC-H3: With the gate device offline and a cache synced within 15 minutes, a valid pass shows "VALID", the handover is recorded locally and uploaded within 1 minute of reconnecting.
- AC-U1: Re-scanning a used pass at 11:40 shows red "REJECTED · Already used at 11:21"; a pass at 12:05 shows "REJECTED · Expired at 12:00"; a revoked pass shows "REJECTED · Revoked"; none shows "Confirm handover" and each is logged with its reason.
- AC-U2: A scan at 10:45 shows amber "NOT YET VALID · from 11:00", no handover button, and is logged; a scan from 11:00 can succeed.
- AC-U3: A code more than 60 seconds old (screenshot or forwarded image) shows red "REJECTED · Not a live pass", alerts Ms. Latifa and is logged with the pass ID.
- AC-U4: Tapping "ID doesn't match" sets the pass "Suspended", records no handover, sends Ms. Latifa the urgent alert "Pickup stopped at Gate 1 for Lama" and notifies Noura "The pickup for Lama was stopped at the gate. Contact the school."
- AC-U5: With the gate device offline and a cache older than 15 minutes, the console shows amber "Can't confirm revocation · Call the wakeel's office"; "Confirm handover" is enabled only after Umm Saad enters the 4-digit approval code Ms. Latifa reads from her console for that pass; a wrong code shows "Code doesn't match" and after 3 wrong codes the pass is locked on that device; the approval is logged with the wakeela's name.
- AC-U6: A pass issued by another school shows red "REJECTED · Not for this school" and is logged.
- AC-U7: Opening a link to grades, messages or cases from the gate console is refused with "The gate sees pass data only" and logged; the console has no such navigation. (REQ-039)

**User Story ID:** PCK-GATE-01  
**Priority:** Must · **Requirements:** REQ-039 · **Use cases:** UC-06

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Scan result | Enum: VALID, REJECTED, NOT YET VALID, CAN'T CONFIRM | Read-only |
| Rejection reason | Enum: Already used, Expired, Revoked, Not a live pass, Not for this school, Suspended, Invalid signature | Conditional (when REJECTED) |
| Child name | Text | Read-only |
| Grade and class | Text, e.g. "Grade 5 · Class 5/2" | Read-only |
| Collector name | Text | Read-only |
| Valid window | Time range | Read-only |
| ID check prompt | Text "Check the collector's national ID" | Read-only |
| Handover action | Buttons: Confirm handover, ID doesn't match | Conditional (VALID, or CAN'T CONFIRM after phone approval) |
| Phone approval by | 4-digit approval code from the wakeela's console for that pass, checked offline against the cached daily key; wakeela name logged | Conditional (when cache older than 15 minutes) |
| Handover time | Timestamp | Read-only |
| Gate user and device | Text, e.g. "Umm Saad · Gate 1" | Read-only |
| Cache status | Text, e.g. "Offline · list synced 11:05" | Conditional (when offline) |
| Pass ID | Opaque identifier (logged, not displayed large) | Read-only |

**Open Questions**

—

**Data Gaps**

- DG-1: Cached pass and revocation list on the gate device. Working assumption: today's passes and revocations for that school only, plus the daily approval key; synced every 60 seconds while online (DEC-48); a few hundred entries at most.
- DG-2: Alert channel from the gate console to the wakeela's office. Working assumption: an in-console alert with sound in the wakeela's console; no SMS in the pilot.

---

## Book a school visit slot

**User Story**  
As a guardian, I can book a visit or meeting slot from the times the school publishes so that I can see a staff member without phoning the school or waiting at the office.

**Description**  
From a child's card a linked guardian taps "Book a meeting", chooses a staff member or purpose with published slots (e.g. Ms. Maha, "Meet the mudira"), sees only free slots, picks one and a mode where the slot allows it ("In person" or "Phone call"), and confirms. Each staff member publishes her own slots in "My slots", and the mudira publishes school visit slots and slots for any host (MUD-ADMIN-01, REQ-031, DEC-28). Slots held for an open meeting request (MSG-MEET-01, D-12) and booked slots are never offered.

On confirmation the slot is booked for that guardian, removed from availability for every other parent at once, shown in the child's family calendar for every linked guardian, and the staff member's console shows it as booked. Simultaneous bookings resolve to the first confirmed. Both sides get a reminder 1 hour before. Caregivers and guardians with a 'no contact' flag can't book. Booking needs a connection. A guardian can hold one open booking per staff member per child (DEC-40). Either guardian can cancel a booking up to 2 hours before it starts; the host is notified and the slot is offered again; later than that, "Message the school" is offered instead (DEC-38).

**Roles**  
Parent / guardian, Staff who publish their own slots (teacher, murshida, wakeela, mudira)

**Preconditions**

- The guardian is signed in and linked to the child without a 'no contact' flag.
- The school has published at least one future slot for a staff member who serves the child (e.g. Ms. Maha, Thu 10 Dec 10:00).
- The device is online.

**Steps**

1. Noura taps "Book a meeting" on Lama's card.
2. System lists staff and purposes with free slots for Lama's school: "Ms. Hessa · Mathematics", "Ms. Maha · Student counselor", "Meet the mudira".
3. Noura picks Ms. Maha.
4. System shows Ms. Maha's free published slots by day, each with time, length and mode, e.g. "Thu 10 Dec · 10:00–10:20 · In person or phone".
5. Noura picks Thu 10 Dec 10:00, mode "In person", and taps "Confirm booking".
6. System books the slot for Noura, removes it from every other parent's list, adds "Meeting · Ms. Maha · Thu 10 Dec 10:00–10:20 · In person" to Lama's family calendar and Ms. Maha's calendar, notifies Khalid and shows "Booked".

**Post Conditions**

- The slot is booked for one guardian and offered to no one else.
- The meeting is on both sides' calendars with a reminder 1 hour before.
- The booking is in the audit log as a school-to-parent contact.

**Acceptance Criteria**

- AC-H1: After Noura books Ms. Maha's Thu 10 Dec 10:00 slot, the booking is confirmed for Noura and the slot is no longer offered to any other parent. (REQ-013)
- AC-H2: Ms. Maha's console shows the slot as "Booked · Noura (Lama's mother)", Ms. Nouf's "Meet the mudira" slots show a count such as "1 of 6 booked", and Khalid sees Noura's booking in Lama's family calendar and is not offered the 10:00 slot.
- AC-H3: Noura and Ms. Maha each receive a reminder at 09:00 on Thu 10 Dec.
- AC-H4: Noura cancels the booking at 07:30 on Thu 10 Dec; Ms. Maha is notified "Noura cancelled Thu 10 Dec 10:00", the slot is offered again and Khalid sees the cancellation; from 08:00 (2 hours before) "Cancel" is replaced by "Message the school". (REQ-013)
- AC-U1: When Abu Fahad confirms the same slot 2 seconds after Noura, he sees "This time was just taken" and the next free slots; no double booking is stored. (REQ-013)
- AC-U2: Slots held for an open meeting request (MSG-MEET-01) and past slots are not listed.
- AC-U3: When no slots are published, the screen shows "No times are open right now. Message the school to arrange a visit." with "Message the school".
- AC-U4: Sara (caregiver) sees no "Book a meeting" action, and a guardian with a 'no contact' flag for the child gets "Not available for this child. Contact the school." with no flag detail.
- AC-U5: With no connection, "Confirm booking" is disabled with "You're offline. Connect to book a time."
- AC-U6: With an open booking with Ms. Maha for Lama, booking a second Ms. Maha slot for Lama shows "You already have a booking with Ms. Maha on Thu 10 Dec. Cancel it to choose another time."

**User Story ID:** PCK-SLOT-01  
**Priority:** Should · **Requirements:** REQ-013 · **Use cases:** UC-07, UC-11

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Child name | Text | Read-only |
| Staff member or purpose | Single choice from staff with published slots, e.g. "Ms. Maha · Student counselor", "Meet the mudira" | Yes |
| Slot date and time | Date and start time from published slots | Yes |
| Slot length | Minutes, e.g. 20 | Read-only |
| Mode | Enum: In person, Phone call (only modes the slot allows) | Yes |
| Location | Text, e.g. "Student affairs office" | Conditional (when In person) |
| Slot state | Enum: Free, Held, Booked, Cancelled by guardian, Withdrawn by school | Read-only |
| Booked by | Guardian name and relation | Read-only |
| Booked at | Timestamp | Read-only |
| Reminder time | Derived: start − 1 hour | Read-only |

**Open Questions**

—

**Data Gaps**

- DG-1: Slot publishing contract and the booking lock. Publishing is settled by DEC-28 (each staff member publishes her own slots; the mudira publishes for any host). Working assumption for the lock: a conditional write on the slot record; the first committed booking wins and later ones receive "This time was just taken".

---

# Cross-Service Dependencies

- FAM-DELEG-01 and FAM-DELEG-02: caregiver pickup delegation decides eligibility; revocation revokes unused passes within 5 seconds.
- FAM-GUARD-01: linked guardians and restriction flags (REQ-042) decide who may request, collect, book and be notified.
- ABS-REVIEW-01: shares the wakeela console and the default-approver role (REQ-038).
- OVR-CHILD-01: the child card hosts "Request pickup" and "Book a meeting"; its last-synced status is cached with the pass.
- MSG-MEET-01: meeting requests hold slots that PCK-SLOT-01 must not offer.
- MUD-ADMIN-01: staff roles (WKL, GATE) and published visit slots; MUD-AUDIT-01: scan, handover and booking entries; MUD-RET-01: 30-day pass retention (D-22).
