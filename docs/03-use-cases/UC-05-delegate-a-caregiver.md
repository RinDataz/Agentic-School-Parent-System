# UC-05 Delegate a caregiver

*Stage 3 · Use cases · Independent concept, not affiliated with the Ministry of Education. All names and data are fictional.*

| | |
|---|---|
| Primary actor | Parent / guardian (PAR): Noura, mother and primary guardian of Lama and Faisal |
| Supporting actors | Caregiver (CG): Sara, Noura's daughter, 22. Co-guardian (PAR): Khalid. Simulated national single sign-on (identity and age check). Wakeel shuoon al-tullab (WKL): Ms. Latifa, who maintains the guardian and custody record and restriction flags. Mudir (MUD): Ms. Nouf, the only viewer of the audit log. |
| Level | User goal |
| Trigger | Noura knows she can't collect Lama herself on Tuesday 8 Dec 2026 and taps "Add a caregiver" on Lama's child card. |
| Preconditions | 1. Noura is signed in through the simulated national single sign-on and is a linked guardian of Lama in the guardian and custody record (REQ-042). 2. Noura carries no restriction flag for Lama. 3. Sara has, or can create, a verified identity in the simulated national single sign-on. 4. Khalid is a second linked guardian of Lama. |
| Success guarantee | Sara holds an active delegation for Lama only, with permission "pickup", valid Tue 8 Dec 2026 07:00–14:00. Sara can request a pickup for Lama inside that window and nothing outside it. Khalid has been notified. The grant is in the audit log with grantor, caregiver, child, permission, window and time. |
| Covers | REQ-002, REQ-003, REQ-042 |

## Stakeholders & interests

- **Noura (primary guardian):** wants to hand off one specific task in under 2 minutes from her phone, without visiting the school, and to stay in control: cancel at any moment.
- **Khalid (co-guardian):** wants to know who else can act for his children, without having to approve each grant himself.
- **Sara (caregiver):** wants clear proof of what she is allowed to do and until when, so she isn't turned away at the gate.
- **Lama (child):** must only ever be released to an adult her guardians actually chose.
- **Ms. Latifa (wakeel):** wants custody restrictions she entered to be enforced automatically, not remembered by staff.
- **Ms. Nouf (mudir):** needs a complete, unalterable record of who granted and revoked access, in case of a custody dispute.
- **Al-Yasmeen school:** must not share a child's grades, messages or cases with a caregiver who was only delegated pickups (REQ-034).

## Main success scenario

1. Noura opens Lama's child card and taps "Add a caregiver".
2. The system checks the guardian and custody record for Lama, confirms Noura is a linked guardian with no restriction flag, and shows the delegation form with three fields: child, permission, time window.
3. Noura keeps "Lama" (pre-selected), chooses permission "Pickup", and sets the window to Tue 8 Dec 2026, 07:00–14:00.
4. The system validates the window (start not in the past, end after start, at most 7 days long) and asks for the caregiver's mobile number.
5. Noura enters Sara's mobile number 0500001234 (fictional) and taps "Send invitation".
6. The system creates the delegation in state "Invited", sends Sara an invitation link valid for 24 hours, and shows Noura "Waiting for Sara to verify".
7. Sara opens the link and signs in through the simulated national single sign-on.
8. The system receives Sara's verified identity, confirms her age is 18 or over (Sara: 22), and checks that Sara is not named in any restriction on Lama's custody record.
9. The system shows Sara the exact scope: "Pick up Lama · Al-Yasmeen Primary School for Girls · Tue 8 Dec, 07:00–14:00 · You can see Lama's attendance, timetable and pickups. You can't see grades, messages or cases." Sara taps "Accept".
10. The system sets the delegation to "Active" from 07:00, writes an audit entry (grantor Noura, caregiver Sara, child Lama, permission pickup, window, time), and notifies Noura "Sara is now a caregiver for Lama" and Khalid "Noura added Sara as a caregiver for Lama: pickup, Tue 8 Dec 07:00–14:00".
11. On Tue 8 Dec at 07:00 Sara's app shows Lama's card with a "Request pickup" action and the badge "Caregiver · until 14:00" (continues in UC-06).
12. At 14:00 the system sets the delegation to "Expired", removes Lama's card from Sara's app and writes an audit entry.

## Extensions

- **2a. The guardian starting the delegation carries a 'no pickup' flag for Lama (variant household: the flag is on Khalid):** when Khalid taps "Add a caregiver", the system offers only "View"; "Pickup" is disabled with "Not available for this child. Contact the school." A pickup delegation attempt is refused and logged (REQ-042). Restricted guardians can't pass on a right they don't have.
- **3a. Noura chooses permission "View":** the delegation grants attendance, timetable and pickup status for Lama only (REQ-002). No "Request pickup" action is shown to the caregiver. Grades, messages, forms and counseling cases stay hidden (REQ-034).
- **3b. Noura selects both Lama and Faisal:** the system creates one delegation per child, each with its own permission, window, audit entry and revocation control, and checks each child's custody record separately.
- **4a. Window invalid (end before start, start in the past, or longer than 7 days):** the system blocks "Send invitation" and shows the specific rule broken, e.g. "The window can be at most 7 days".
- **5a. Noura tries to add Faisal (Lama's brother, age 13) as a caregiver:** at step 8 the identity service returns age 13. The system refuses: "Caregivers must be 18 or over", sets the delegation to "Refused – under 18", grants nothing and writes an audit entry. Noura is told the reason.
- **7a. Sara doesn't verify within 24 hours (unverified caregiver):** the invitation expires, the delegation moves to "Expired – not verified", no access is ever granted, and Noura is told "Sara didn't verify. Send a new invitation?". An unverified person can never be "Active".
- **7b. The person who opens the link signs in with an identity whose mobile number doesn't match the invited number:** the system refuses the acceptance and notifies Noura; the invitation stays open for the invited number only.
- **8a. The custody record lists Sara with a 'no contact' or 'no pickup' flag for Lama:** the system refuses the delegation ("This person can't be added for Lama. Contact the school."), shows no detail of the flag to Noura or Sara, logs the attempt and adds an item to Ms. Latifa's queue (REQ-042).
- **10a. The second guardian carries a 'no contact' flag:** the system does not send Khalid the delegation notification and logs "Notification skipped: restriction" (REQ-042).
- **10b. Noura is the only linked guardian:** no second-guardian notification is sent; the audit entry records "No other guardian".
- **11a. Noura revokes the delegation mid-window (Tue 8 Dec, 11:30):** Noura taps "Revoke" on Sara's caregiver row and confirms. The system sets the delegation to "Revoked" immediately (within 5 seconds), removes Lama from Sara's app on its next request, cancels any pending pickup request Sara made, revokes any pickup pass issued to Sara for Lama so the gate rejects it as "Revoked" (UC-06), writes an audit entry with who revoked and when, and notifies Sara "Your access for Lama has ended" and Khalid "Noura revoked Sara's caregiver access for Lama" (REQ-003).
- **11b. Khalid revokes the delegation Noura granted:** any linked guardian of the child without a restriction flag may revoke. The audit log records grantor Noura and revoker Khalid; Noura is notified.
- **11c. Sara tries to request a pickup for Wed 9 Dec:** the date picker allows only dates inside the active window. A request sent for Wed 9 Dec is refused "Outside your caregiver window (Tue 8 Dec, 07:00–14:00)" and logged (REQ-002).
- **11d. Ms. Latifa adds a 'no pickup' flag on Sara for Lama while the delegation is active:** the system suspends the pickup permission immediately with the same effect as 11a, and notifies Noura "A caregiver's access was changed by the school. Contact the school." (REQ-042).
- **\*a. Easy mode (Abu Fahad):** the form is one screen with three large choices (child, "Pickup today" preset 07:00–14:00, mobile number), base text at least 20px; every rule above still applies.

## Business rules

- **BR-1** A caregiver must be verified through the simulated national single sign-on and be 18 or over on the first day of the window before the delegation can become "Active" (REQ-002).
- **BR-2** A delegation is for exactly one child, one permission and one window. Permission is either "pickup" (request pickups and be named collector, plus the "view" scope) or "view" (attendance, timetable and pickups only) (REQ-002, REQ-034).
- **BR-3** Window: start not in the past, end after start, at most 7 days. Outside the window the caregiver has no access to the child at all (REQ-002). *The 7-day cap is a proposed prototype default, to confirm at Gate 3.*
- **BR-4** An invitation expires 24 hours after sending, or at the window's end, whichever is earlier (REQ-002).
- **BR-5** Every grant notifies each other linked guardian of the child, except a guardian with a 'no contact' flag (REQ-002, REQ-042).
- **BR-6** Any linked guardian of the child without a restriction flag may revoke at any time. Revocation takes effect within 5 seconds, cancels pending pickup requests and revokes issued passes (REQ-003).
- **BR-7** The audit log records grant, acceptance, refusal, expiry and revocation with actor, child, permission, window and timestamp. Entries can't be edited; only the mudir can view the log (REQ-003, REQ-017).
- **BR-8** Restriction flags are entered only by the school (wakeel or mudir). A person flagged 'no contact' or 'no pickup' for a child can't be a caregiver for that child; a guardian flagged 'no pickup' can't grant pickup permission. Refusals reveal no flag detail and are logged (REQ-042).

## UI notes for design (Stage 4)

- **Parent app, "Caregivers" screen per child:** list of caregivers with state chips (Invited, Active, Expired, Revoked, Refused) and a red "Revoke" button on each active row; confirmation sheet states the effect ("Sara loses access now. Any pass she holds stops working.").
- **Parent app, 3-step delegation form:** child, permission (two cards with a plain-language scope list), window (date + time range, preset "Today 07:00–14:00"). Disabled "Pickup" card state with the "Contact the school" message for restricted guardians.
- **Caregiver acceptance screen:** scope summary with what Sara can and can't see, simulated single sign-on hand-off, and refusal states (under 18, not verified, can't be added).
- **Wakeel console, custody record panel:** guardians and restriction flags per child, plus a queue item for refused delegation attempts.
- **RTL:** time ranges read right to left in Arabic (٠٧:٠٠ – ١٤:٠٠), with Western or Arabic-Indic digits following the user's setting; mobile numbers stay LTR inside RTL text; the "Revoke" button sits at the trailing (left) edge in Arabic.
