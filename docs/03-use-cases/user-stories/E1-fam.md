# E1 · Access & Family: User Story Specification

## Document Metadata

| Field | Value |
|---|---|
| Target release | Pilot |
| Epic | **Access & Family** (E1) |
| Document status | Reviewed · decisions DEC-26–DEC-91 applied |
| Product Owner | Rinad Almjishai |
| Product Reviewer | Review Board |
| Product Designer | — |

## Purpose

This spec defines how a household gets into the parent app and who in it can act for each child: one simulated national single sign-on for every child in government schools, an Arabic-first privacy notice with separate, withdrawable consents, a second guardian with their own sign-in and read status, school-entered restriction flags, and time-limited caregiver delegation with revocation. It is written for the design, engineering and test teams building the parent app and the wakeela's custody-record panel.

## Rationale

Discovery found that parent tasks are split across three or more platforms (F-01), that caregivers do the work but cannot act without a parent's authorization (F-06), and that older parents struggle most with the current platforms (F-07). Reviewers then blocked the first requirement set because the household was modelled as one account with no second guardian (PAR-01), because delegation had no identity, age or custody checks and revocation was optional (PRV-02, PAR-05), and because there was no notice, consent or custody record (M-01, M-02). These stories close those gaps before any child data is shown.

## Personas

- Parent / guardian (Noura, mother, primary guardian; Khalid, father, co-guardian)
- Older parent using easy mode (Abu Fahad, 58, father of five)
- Delegated caregiver (Sara, older sister, 22)
- Wakeela shuoon al-tullab (Ms. Latifa, Al-Yasmeen Primary School for Girls)
- Mudira (Ms. Nouf, the only viewer of the audit log)
- Teacher (Ms. Hessa, sees per-guardian read status)

---

# User Stories

| User Story ID | Story | Priority | Requirements | Use cases |
|---|---|---|---|---|
| FAM-ONBOARD-01 | Sign in and see all my children | Must | REQ-001, REQ-041, REQ-032 | UC-01 |
| FAM-GUARD-01 | Link a second guardian | Must | REQ-036, REQ-042 | UC-01, UC-05 |
| FAM-DELEG-01 | Delegate a caregiver | Must | REQ-002, REQ-042 | UC-05 |
| FAM-DELEG-02 | Revoke a delegation | Must | REQ-003 | UC-05 |

---

## Sign in and see all my children

**User Story**  
As a parent / guardian, I can sign in once with the simulated national single sign-on, read the privacy notice and choose my consents, and then see every child linked to me in government schools under one account, so that I don't need a separate login per school or per child and I know how my family's data is used before I start.

**Description**  
On first use the app opens in Arabic, right to left, with an "English" switch and a single "Sign in with the national single sign-on (simulation)" button. After the simulated sign-on returns a verified identity, the privacy notice "How we use your family's data" (version 1.0) is shown before any child data is requested; it can only be acknowledged after scrolling to the end. Optional consent-based purposes ("Receive school surveys in the app", "Share anonymous usage data to improve the app") are separate switches, all off by default, never a single "accept all". Each acknowledgement and consent choice is stored with time, notice version and guardian ID, and any consent can be withdrawn later in Settings > Privacy.

Children are linked only from the guardian record held in Noor (mocked); a parent can never claim a child. Every child found is shown as a card with name, grade, school and "Source: Noor · synced HH:MM". A child missing from the record can only be requested from the school ("Missing a child?"), which the school's wakeel checks against the guardian record and answers within 1 school day (DEC-62); because the guardian record may not list every mother, this route is designed and tested as a main path, not an edge case. A person who is not in the guardian record for any child (for example Sara, who may later be a caregiver through FAM-DELEG-01) sees "You are not listed as a guardian. A guardian can give you access to a child from the household screen." and no child data. The flow ends with the text-size choice (Standard or Larger / easy mode) and the home screen (OVR-HOME-01).

**Roles**  
Parent / guardian, Wakeel shuoon al-tullab (handles link requests)

**Preconditions**

- The parent has a national ID registered with the simulated national single sign-on.
- The children are enrolled in the mock Noor data and the mock guardian record lists the parent as their guardian.
- The current privacy notice version is published (1.0 in the prototype).
- The device is online for sign-in.

**Steps**

1. User opens the app for the first time and taps "Sign in with the national single sign-on (simulation)" on the Arabic, right-to-left welcome screen (or first taps "English").
2. System hands over to the simulated sign-on screen, which asks for the national ID and shows a 2-digit matching number.
3. User confirms the matching number in the simulated sign-on screen.
4. System receives the verified identity (name, national ID) and, before requesting any child data, shows the privacy notice "How we use your family's data" (version 1.0) with a sticky "I have read the notice" button that is enabled only at the end of the text.
5. User scrolls to the end, taps "I have read the notice", sets each optional consent switch (all off by default) and taps "Continue".
6. System stores the acknowledgement and each consent choice with time, notice version and guardian ID, looks up the Noor guardian record for the national ID and shows "We found 2 children linked to you" with one card per child (name, grade, school, "Source: Noor · synced 19:40") and the other guardian on record ("Khalid, father, not joined yet").
7. User taps "Confirm" and chooses the text size "Standard" or "Larger (easy mode)".
8. System links every found child to the account, stores the language and text-size preferences and opens the home screen showing all linked children with no further login.

**Post Conditions**

- One account exists for the guardian, linked to every child the guardian record lists for that national ID.
- The notice acknowledgement and each consent choice are stored with time, notice version and guardian ID.
- The language (Arabic or English) and text-size preference are stored for the account.
- Any requested missing-child link sits in that school's wakeel queue as a link request.

**Acceptance Criteria**

- AC-H1: On first opening, the welcome screen and every onboarding screen render in Arabic with right-to-left layout; tapping "English" re-renders them in English, left to right, and the choice persists and can be changed in Settings > Language. National ID digits and the matching number stay left-to-right runs inside the RTL layout. (REQ-032)
- AC-H2: On first sign-in, and on the first opening after the notice version changes, the privacy notice is shown before any child-data request is made; "I have read the notice" stays disabled until the end of the text is reached, and after a version change only the consents whose purpose changed are asked again. (REQ-041)
- AC-H3: Each optional consent is a separate switch, off by default, and is stored as "given" or "declined" with the notice version (e.g. "1.0") and the time (e.g. "2026-11-29 19:42"); the app works fully with every optional consent declined, except that school surveys are not shown. (REQ-041)
- AC-H4: After sign-in, a parent whose guardian record lists 3 children sees 3 child cards, each with name, grade, school and "Source: Noor · synced HH:MM", and can open any child without signing in again. (REQ-001)
- AC-H5: Turning off a consent in Settings > Privacy stops that processing from that moment (e.g. no school survey is shown after the withdrawal time) and the withdrawal is logged with time and notice version. (REQ-041)
- AC-H6: An automated accessibility scan of the onboarding screens in both languages reports 0 serious violations; every control has an accessible name, reading order follows the visual order, and the result "2 children found" is announced to a screen reader as a live alert. (REQ-032)
- AC-U1: If the simulated sign-on fails or is cancelled, the user returns to the welcome screen with "Sign-in was not completed. No data was shared. Try again."; if the device is offline, the app shows "You are offline. Sign-in needs a connection." with "Try again". In both cases no account is created and nothing is stored.
- AC-U2: Tapping "Not now" on the privacy notice loads no child data and returns to the welcome screen with "You need to read the notice before using the app." (REQ-041)
- AC-U3: If the guardian record lists no child for the national ID, the app shows "We couldn't find children linked to your ID. Your child's school can add you to the guardian record." (or, for a person who holds a caregiver invitation, "You are not listed as a guardian. A guardian can give you access to a child from the household screen."); no child data is shown and there is no control to add a child.
- AC-U4: If a child is missing, tapping "Missing a child? Ask the school to add you to the guardian record." creates a link request in that school's wakeel queue and shows "Request sent to Al-Fajr Intermediate School for Boys"; the child does not appear on the home screen until the wakeel confirms the link against the guardian record. (REQ-001)

**User Story ID:** FAM-ONBOARD-01  
**Priority:** Must · **Requirements:** REQ-001, REQ-041, REQ-032 · **Use cases:** UC-01

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Display language | Enum: Arabic (RTL) / English (LTR); default Arabic | Yes |
| Guardian name | Text, from the simulated single sign-on | Read-only |
| National ID | 10 digits, from the simulated single sign-on; shown masked (e.g. "•••••• 4417") | Read-only |
| Matching number | 2 digits, shown on the simulated sign-on screen | Read-only |
| Privacy notice version | Text, e.g. "1.0" | Read-only |
| Notice acknowledged at | Date-time (Asia/Riyadh) | Read-only |
| Consent: Receive school surveys in the app | Boolean switch; default off; stored as given / declined with time and version | Yes (stored as declined if left off) |
| Consent: Share anonymous usage data to improve the app | Boolean switch; default off; stored as given / declined with time and version | Yes (stored as declined if left off) |
| Consent withdrawn at | Date-time | Conditional (when a given consent is turned off) |
| Child name | Text, from the Noor guardian record | Read-only |
| Grade | Text, e.g. "Grade 5" | Read-only |
| School name | Text, e.g. "Al-Yasmeen Primary School for Girls" | Read-only |
| Noor source label | Text "Source: Noor · synced HH:MM" | Read-only |
| Other guardian on record | Name, relationship (Mother / Father / Other legal guardian) and join status (Not joined yet / Joined) | Read-only |
| Text size | Enum: Standard / Larger (easy mode) | Yes |
| Link request | Target school, child named by the parent (free text, up to 100 characters), status Sent / Confirmed / Not confirmed | Conditional (when "Missing a child?" is used) |

**Open Questions**

- Q1: Resolved as assumption → DEC-62 (verify V-05): the guardian record may not list every mother; "Missing a child?" is built as a main path.
- Q2: Resolved as assumption → DEC-56 (verify V-04): usage data stays an opt-in consent purpose, off by default.

**Data Gaps**

- DG-1: Mock Noor guardian-record contract: child ID, guardian national ID, relationship, guardian mobile number, school ID and sync time per record. Working assumption: one record per child–guardian pair with exactly these fields; the mock data supplies them.
- DG-2: Simulated single sign-on assertion: which attributes are returned (name, national ID, date of birth, verified mobile) and in what format. Working assumption: all four attributes are returned in one signed assertion; the prototype uses name, national ID, date of birth and verified mobile and nothing else.

---

## Link a second guardian

**User Story**  
As a co-guardian, I can join with my own sign-in and be linked to the same children from the school's guardian record, with shared message threads and my own read status, so that I see what the school sends without sharing a password; and as the school, we can be sure that restriction flags we enter on a guardian are enforced from the moment of linking.

**Description**  
A second (or further) guardian is never added by another parent. When Khalid signs in with his own national ID (via FAM-ONBOARD-01), the system matches him to every child the guardian record lists for him and links him under his own account, with his own notification settings. Message threads per child are shared by default (D-01 option A): every school message in a child's thread reaches every linked guardian without a 'no contact' flag, and staff see a read time per guardian. Only the murshida may address a counseling message to one guardian (MSG-THREAD-01). The household screen shows each guardian per child with relationship and join status, and offers "Remind Khalid" while he has not joined.

The guardian and custody record per child also holds school-entered restriction flags ('no contact', 'no pickup'), maintained by the wakeela or the mudira in the custody-record panel. A flagged guardian stays linked but the flag is enforced in messaging, escalation, delegation and pickup. Flag reasons, and the fact that a flag exists, are never shown to the flagged guardian or to the other guardian; a refused action reads "Not available for this child. Contact the school." and is logged. All linked guardians without a restriction flag hold equal rights: each can excuse, dispute, delegate, revoke, book, answer forms and meeting requests; "primary" only marks who joined first (DEC-42). The one exception is a confidential declaration, which only its submitter can edit or withdraw (D-17). Restriction flags are set or cleared by the wakeela or the mudira, always with a reason note that guardians never see (DEC-43).

**Roles**  
Parent / guardian (co-guardian), Parent / guardian (primary guardian), Wakeel shuoon al-tullab or mudira (restriction flags), Teacher

**Preconditions**

- The primary guardian has joined and is linked to the children (FAM-ONBOARD-01).
- The mock guardian record lists the co-guardian for the same children, with a mobile number.
- The co-guardian has a national ID registered with the simulated national single sign-on.

**Steps**

1. Co-guardian (Khalid) installs the app on his own phone, signs in with his own national ID and completes the privacy notice and consents (FAM-ONBOARD-01).
2. System matches his national ID to the guardian record, reads each child's restriction flags, links him to Lama and Faisal under his own account with his own notification settings, and applies any flag to his access from that moment.
3. Primary guardian (Noura) opens the household screen.
4. System shows, per child, each linked guardian with relationship and join status, now "Khalid, father, Joined" instead of "not joined yet".
5. Teacher (Ms. Hessa) sends a message in Lama's thread at 10:00.
6. System delivers it into the one shared thread for Lama to every linked guardian without a 'no contact' flag and records delivery and read times per guardian.
7. Noura reads it at 10:05 and Khalid reads it at 13:20.
8. System shows the teacher the separate read times "Noura 10:05" and "Khalid 13:20".

**Post Conditions**

- Each guardian holds a separate account and separate notification settings, linked to the same children.
- Every school message in a child's thread is visible to every unrestricted guardian of that child, with read status kept per guardian.
- Restriction flags on any guardian are enforced in messaging, escalation, delegation and pickup.

**Acceptance Criteria**

- AC-H1: A co-guardian who signs in with his own national ID is linked to every child the guardian record lists for him, under a separate account with separate notification settings; no credential or session is shared with the other guardian. (REQ-036)
- AC-H2: The household screen lists each linked guardian per child with relationship and join status, and the status changes from "not joined yet" to "Joined" as soon as the co-guardian completes onboarding.
- AC-H3: When a teacher sends a message in a child's thread, both the mother and the father see it in the same thread, and the teacher sees two separate read times (e.g. "Noura 10:05" and "Khalid 13:20"). (REQ-036)
- AC-H4: Until the co-guardian joins, staff see his read status as "Not joined", and the household screen offers "Remind Khalid", which sends one SMS invitation to the mobile number in the guardian record; after use the button is disabled for 7 days and shows the date it becomes available again.
- AC-H5: In the custody-record panel the wakeela or the mudira can set or clear a 'no contact' or 'no pickup' flag per guardian per child; "Save" stays disabled until a reason note is entered; each change is logged with actor, flag, child, note and time, and takes effect on that guardian's next request. (REQ-042)
- AC-U1: A guardian flagged 'no pickup' for a child sees no pickup action for that child and cannot be named as collector on a pass; a pickup request for that child sent directly to the server is refused and the attempt is logged with guardian, child and time. (REQ-042)
- AC-U2: A guardian flagged 'no contact' for a child stays linked but receives no school messages, escalations or delegation notifications for that child; each skipped send is logged as "Notification skipped: restriction". (REQ-042)
- AC-U3: No screen shown to the flagged guardian or to the other guardian reveals that a flag exists or why; any action the flag blocks shows "Not available for this child. Contact the school." (REQ-042)
- AC-U4: The household screen has no control to add, remove or replace a guardian; it shows "Guardians come from the school's guardian record. Contact the school to change it.", and an API call by one guardian to link another person is refused and logged.

**User Story ID:** FAM-GUARD-01  
**Priority:** Must · **Requirements:** REQ-036, REQ-042 · **Use cases:** UC-01, UC-05

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Guardian name | Text, from the guardian record | Read-only |
| Relationship | Enum: Mother / Father / Other legal guardian | Read-only |
| Join status | Enum: Not joined yet / Joined | Read-only |
| Guardian mobile number | Saudi mobile from the guardian record, shown masked (e.g. "05•••••234") | Read-only |
| Last reminder sent at | Date-time; next reminder allowed 7 days later | Conditional (when a reminder was sent) |
| Per-guardian message status (staff view) | Enum per guardian: Not joined / Sent / Delivered HH:MM / Read HH:MM | Read-only |
| Notification settings | Per-guardian settings object (see MSG-NOTIF-01) | Yes (defaults applied at linking) |
| Restriction flag (wakeela panel only) | Enum per guardian per child: None / No contact / No pickup / Both | Yes (default None) |
| Flag note (wakeela panel only) | Text 10–300 characters; never shown to guardians | Yes (on every set or clear) |
| Flag set by / set at | Staff user and date-time | Read-only |

**Open Questions**

—

**Data Gaps**

- DG-1: Whether the real guardian record carries custody restrictions at all, or whether they exist only as school-entered flags in this system. Working assumption: school-entered only, held in this system (DEC-43).
- DG-2: Source of the guardian mobile number used for the "Remind" SMS. Working assumption: the mobile number in the guardian record; the simulated single sign-on's verified mobile is used only to match caregivers (FAM-DELEG-01).

---

## Delegate a caregiver

**User Story**  
As a parent / guardian, I can give a verified adult caregiver a time-limited 'pickup' or 'view' permission for one chosen child, so that pickups and follow-ups can happen without me while I stay in control and the other guardian knows.

**Description**  
From a child's card the guardian taps "Add a caregiver" and fills a three-part form: child (pre-selected), permission and time window. "Pickup" lets the caregiver request pickups and be the named collector, plus the view scope; "View" covers attendance, timetable and pickup status only. Grades, messages, forms, announcements and counseling updates are never visible to a caregiver (REQ-034, D-20). The window must start in the future, end after it starts and last at most 7 days (D-08); a "Today 07:00–14:00" preset is offered. The guardian enters the caregiver's mobile number and an invitation link is sent, valid for 24 hours or until the window ends, whichever is earlier (D-08).

The caregiver signs in through the simulated national single sign-on. The delegation becomes "Active" only if the identity is verified, the caregiver is 18 or over on the first day of the window, the verified mobile matches the invited number, and the custody record carries no 'no contact' or 'no pickup' flag on that person for the child. A guardian flagged 'no pickup' can only grant "View". Selecting several children creates one delegation per child, each with its own custody check, audit entry and revoke control. Each grant notifies every other linked guardian without a 'no contact' flag. Grant, acceptance, refusal and expiry are written to the audit log (MUD-AUDIT-01). Easy mode shows the form as one screen with a "Pickup today" preset. Guardians are not alerted each time a caregiver views data; they are told when a caregiver requests a pickup (PCK-REQUEST-01) and when the child is handed over (PCK-GATE-01) (DEC-44). Repeating windows (e.g. every Sunday and Tuesday) are out of the pilot: a guardian sends a new invitation for each window of up to 7 days (DEC-45).

**Roles**  
Parent / guardian, Delegated caregiver, Wakeel shuoon al-tullab (receives refused-attempt items)

**Preconditions**

- The guardian is signed in and is a linked guardian of the child in the guardian and custody record.
- The invited caregiver has, or can create, a verified identity in the simulated national single sign-on.
- The device is online.

**Steps**

1. Guardian (Noura) opens Lama's child card and taps "Add a caregiver".
2. System checks the guardian and custody record for Lama, confirms Noura is a linked guardian, and shows the form with child pre-selected, permission cards "Pickup" and "View" (each with a plain-language scope list), and the window with the preset "Today 07:00–14:00".
3. Guardian chooses "Pickup", sets the window Tue 8 Dec 2026 07:00–14:00, enters the caregiver's mobile number 0500001234 and taps "Send invitation".
4. System validates the window and the number, creates the delegation in state "Invited", sends an invitation link valid for 24 hours, and shows "Waiting for Sara to verify".
5. Caregiver (Sara) opens the link and signs in through the simulated national single sign-on.
6. System confirms the identity is verified, the age is 18 or over on the first day of the window, the verified mobile matches the invited number and no restriction applies to her for Lama, then shows the scope: "Pick up Lama · Al-Yasmeen Primary School for Girls · Tue 8 Dec, 07:00–14:00 · You can see Lama's attendance, timetable and pickups. You can't see grades, messages or cases."
7. Caregiver taps "Accept".
8. System sets the delegation to "Active" from the window start, writes the audit entry, notifies Noura "Sara is now a caregiver for Lama" and Khalid "Noura added Sara as a caregiver for Lama: pickup, Tue 8 Dec 07:00–14:00", and at window start shows Lama's card in Sara's app with "Request pickup" and the badge "Caregiver · until 14:00".

**Post Conditions**

- An active delegation exists for exactly one child, one permission and one window.
- The caregiver can act only within that scope and window; outside it they have no access to the child at all.
- The grant is in the audit log with grantor, caregiver, child, permission, window and time.
- Every other unrestricted guardian of the child has been notified.

**Acceptance Criteria**

- AC-H1: After a verified adult accepts, the delegation is "Active" for the chosen child only, with the chosen permission and window, and the audit log holds a "delegation granted" entry with grantor, caregiver, child, permission, window and time. (REQ-002)
- AC-H2: Each other linked guardian without a 'no contact' flag receives "Noura added Sara as a caregiver for Lama: pickup, Tue 8 Dec 07:00–14:00"; a guardian with a 'no contact' flag receives nothing and the audit log records "notification skipped: restriction". (REQ-002, REQ-042)
- AC-H3: A caregiver with an active pickup permission for today can book a pickup for today (request state "Pending"); a request for the next day is refused with "Outside your caregiver window (Tue 8 Dec, 07:00–14:00)" and the refusal is logged; the date picker offers only dates inside the window. (REQ-002)
- AC-H4: With permission "View", the caregiver sees only the child's attendance, timetable and pickup status; no "Request pickup" action is shown, and server requests for grades, messages, forms or cases are refused. (REQ-002)
- AC-H5: At the end of the window the delegation becomes "Expired", the child's card disappears from the caregiver's app on its next request, and an expiry entry is written to the audit log.
- AC-U1: If the identity service returns an age under 18 on the first day of the window, the delegation is set to "Refused – under 18", the guardian sees "Caregivers must be 18 or over", no access is granted and the refusal is logged. (REQ-002)
- AC-U2: If nobody verifies with the invited number within 24 hours (or before the window ends), the delegation becomes "Expired – not verified", the guardian sees "Sara didn't verify. Send a new invitation?" and no access is ever granted; a sign-in whose verified mobile differs from the invited number is refused and the guardian is notified. (REQ-002)
- AC-U3: "Send invitation" stays disabled and the broken rule is shown next to the field: "The start can't be in the past", "The end must be after the start", "The window can be at most 7 days" or "Enter a 10-digit mobile number starting with 05".
- AC-U4: A guardian flagged 'no pickup' for the child sees the "Pickup" card disabled with "Not available for this child. Contact the school." and can grant only "View"; a pickup delegation sent directly to the server is refused and the attempt is logged. (REQ-042)
- AC-U5: If the custody record carries a 'no contact' or 'no pickup' flag on the invitee for that child, the delegation is refused with "This person can't be added for Lama. Contact the school.", no flag detail is shown to the guardian or the invitee, the attempt is logged, and a "refused delegation attempt" item appears in the wakeela's queue. (REQ-042)

**User Story ID:** FAM-DELEG-01  
**Priority:** Must · **Requirements:** REQ-002, REQ-042 · **Use cases:** UC-05

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Child | Single select from the guardian's linked children; pre-selected from the card (multi-select creates one delegation per child) | Yes |
| Permission | Enum: Pickup / View (Pickup disabled for a 'no pickup' guardian) | Yes |
| Window start | Date-time (Asia/Riyadh); not in the past | Yes |
| Window end | Date-time; after start; at most 7 days after start | Yes |
| Caregiver mobile number | 10 digits starting with 05; shown as an LTR run | Yes |
| Invitation expires at | Date-time: the earlier of sent + 24 hours and window end | Read-only |
| Caregiver verified name | Text, from the simulated single sign-on | Read-only |
| Age check result | Enum: 18 or over / Under 18 (date of birth never shown to the guardian) | Read-only |
| Delegation state | Enum: Invited / Active / Expired / Expired – not verified / Refused – under 18 / Refused – not allowed / Revoked / Suspended by the school | Read-only |
| Scope summary | Text shown to the caregiver: what they can and can't see, school, window | Read-only |
| Grantor | Guardian user | Read-only |
| Audit entry | Event (granted / accepted / refused / expired), actor, child, permission, window, time | Read-only |

**Open Questions**

—

**Data Gaps**

- DG-1: The simulated single sign-on must return a date of birth and a verified mobile number for the age and number checks. Working assumption: as FAM-ONBOARD-01 DG-2.
- DG-2: How a person with no prior record is matched against custody flags. Working assumption: school-entered flags on non-guardians are keyed by national ID; the check runs after the invitee signs in and before the delegation becomes "Active".

---

## Revoke a delegation

**User Story**  
As a parent / guardian, I can revoke a caregiver's access to my child at any time, so that it ends immediately, any pass they hold stops working, and there is a record of who granted and who revoked it.

**Description**  
Each child has a "Caregivers" screen listing every delegation with a state chip (Invited, Active, Expired, Revoked, Refused, Suspended by the school) and a red "Revoke" button on Invited and Active rows. Any linked guardian of the child without a restriction flag may revoke, including a delegation the other guardian granted. The confirmation sheet states the effect: "Sara loses access now. Any pass she holds stops working."

Revocation needs a connection and is confirmed by the server before the app shows it; it takes effect within 5 seconds. The caregiver's next request for the child is refused, pending pickup requests are cancelled, and issued passes are set to "Revoked" so the gate rejects them (PCK-GATE-01). The audit log records grantor, revoker, child and time; entries cannot be edited and only the mudira can view the log (MUD-AUDIT-01). A caregiver can end her own delegation with "Leave", with the same effects as a revocation; the guardians are told (DEC-46). A window cannot be shortened in place: the guardian revokes and sends a new invitation (DEC-47). If the wakeela adds a 'no contact' or 'no pickup' flag on the caregiver mid-window, the school suspends the delegation with the same effects. Revoking a pass issued for today also raises an alert in the wakeela's console ("Pass revoked for Lama · Sara"), so the office can warn the gate if its device is offline (DEC-48).

**Roles**  
Parent / guardian, Delegated caregiver, Wakeel shuoon al-tullab (school suspension), Mudira (audit log viewer)

**Preconditions**

- The guardian is signed in and linked to the child with no restriction flag.
- The child has at least one delegation in state Invited or Active (FAM-DELEG-01).
- The device is online.

**Steps**

1. Guardian (Noura) opens Lama's "Caregivers" screen.
2. System lists every delegation for Lama with caregiver name, permission, window and state chip, with "Revoke" on each Invited or Active row.
3. Guardian taps "Revoke" on Sara's row.
4. System shows the confirmation sheet "Sara loses access now. Any pass she holds stops working." with "Revoke access" and "Cancel".
5. Guardian taps "Revoke access".
6. System sets the delegation to "Revoked" within 5 seconds, refuses the caregiver's next request for Lama, cancels her pending pickup requests, revokes any pickup pass issued to her for Lama, writes the audit entry, and notifies Sara "Your access for Lama has ended" and Khalid "Noura revoked Sara's caregiver access for Lama".

**Post Conditions**

- The delegation is "Revoked" and the caregiver has no access to the child.
- No pending pickup request or valid pass remains for that caregiver and child.
- The audit log holds both the grant and the revocation with actor and time.

**Acceptance Criteria**

- AC-H1: After the guardian confirms, the delegation state is "Revoked" within 5 seconds and the caregiver's next request for the child's data is refused; the child's card disappears from the caregiver's app. (REQ-003)
- AC-H2: The audit log shows "delegation granted" by the grantor and "delegation revoked" by the revoker, each with caregiver, child and time; the entries cannot be edited and are visible only to the mudira. (REQ-003)
- AC-H3: On revocation every pending pickup request by that caregiver for the child is cancelled and every pickup pass issued to them for the child is set to "Revoked", so a gate scan returns "Revoked". Revoking an "Invited" delegation invalidates the invitation link; opening it afterwards shows "This invitation is no longer valid." and grants nothing.
- AC-H4: The caregiver receives "Your access for Lama has ended" and each other linked guardian without a 'no contact' flag receives "Noura revoked Sara's caregiver access for Lama".
- AC-H5: A guardian can revoke a delegation the other guardian granted; the audit log records grantor Noura and revoker Khalid, and Noura is notified. (REQ-003)
- AC-H6: Sara taps "Leave" on Lama's card and confirms; the delegation becomes "Ended by caregiver" with the same effects as a revocation, the audit log records Sara as the actor, and Noura and Khalid receive "Sara ended her caregiver access for Lama". (REQ-003)
- AC-U1: Tapping "Cancel" on the confirmation sheet leaves the delegation and any pass unchanged and writes no audit entry.
- AC-U2: If the device is offline, "Revoke access" shows "You are offline. Revoking needs a connection." with "Try again", and the row keeps its current state; the app never shows "Revoked" before the server confirms it.
- AC-U3: A guardian with a restriction flag for the child sees no "Revoke" control, and the caregiver sees "Leave" but never "Revoke" on any other delegation; a revoke call from either is refused and logged.
- AC-U4: When the wakeela sets a 'no contact' or 'no pickup' flag on an active caregiver for the child, the delegation becomes "Suspended by the school" immediately with the same effects as a revocation, and the guardians see "A caregiver's access was changed by the school. Contact the school."

**User Story ID:** FAM-DELEG-02  
**Priority:** Must · **Requirements:** REQ-003 · **Use cases:** UC-05

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Caregiver name | Text (verified name, or invited mobile number while Invited) | Read-only |
| Permission | Enum: Pickup / View | Read-only |
| Window | Date-time range, e.g. "Tue 8 Dec, 07:00–14:00" | Read-only |
| State chip | Enum: Invited / Active / Expired / Revoked / Ended by caregiver / Refused / Suspended by the school | Read-only |
| Granted by / granted at | Guardian user and date-time | Read-only |
| Revoked by / revoked at | Guardian or staff user and date-time | Conditional (when revoked or suspended) |
| Revocation confirmation | Action: Revoke access / Cancel | Yes |
| Affected items | Counts of cancelled pickup requests and revoked passes (shown after revocation) | Read-only |

**Open Questions**

—

**Data Gaps**

- DG-1: How a revocation reaches an offline gate. Working assumption (DEC-48): the gate syncs its pass and revocation list every 60 seconds while online; offline it relies on its cache, and a cache older than 15 minutes needs the wakeela's approval code (D-10, DEC-78); a same-day revocation also alerts the wakeela's office.

---

# Cross-Service Dependencies

- FAM-ONBOARD-01 supplies the account and linked children that every other story in E1 and E2 uses; OVR-HOME-01 is its landing screen.
- FAM-GUARD-01 provides the per-guardian read status and shared threads used by MSG-THREAD-01 and the restriction flags enforced by MSG-ESC-01, PCK-REQUEST-01 and PCK-PASS-01.
- FAM-DELEG-01 grants the caregiver scope used by PCK-REQUEST-01 (request pickup within the window) and by OVR-CHILD-01 / OVR-CAL-01 (view scope).
- FAM-DELEG-02 depends on PCK-PASS-01 and PCK-GATE-01 to revoke issued passes and reject them at the gate.
- Every grant, refusal, expiry, revocation and flag change is written to the audit log reviewed in MUD-AUDIT-01.
- Consent "Receive school surveys in the app" gates whether FRM-FILL-01 shows surveys; notification defaults come from MSG-NOTIF-01.
- Staff access ending within 24 hours of a role change, which determines who can edit flags, is handled in MUD-ADMIN-01.
