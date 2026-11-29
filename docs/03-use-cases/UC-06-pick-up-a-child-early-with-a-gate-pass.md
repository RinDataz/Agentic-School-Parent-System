# UC-06 Pick up a child early with a gate pass

*Stage 3 · Use cases · Independent concept, not affiliated with the Ministry of Education. All names and data are fictional.*

| | |
|---|---|
| Primary actor | Requester: a parent (PAR) or an authorized caregiver (CG). In the main scenario Noura (mother, primary guardian) requests and names Sara (caregiver, 22) as the collector. |
| Supporting actors | Wakeel shuoon al-tullab (WKL): Ms. Latifa, approver. Gate attendant (GATE): Umm Saad. Collector (CG): Sara. Co-guardian (PAR): Khalid, notified. Mudir (MUD): Ms. Nouf, override and audit log. Simulated national single sign-on. |
| Level | User goal |
| Trigger | Noura, at work, needs Lama to leave Al-Yasmeen Primary School for Girls early on Tue 8 Dec 2026 for an 11:00 dental appointment, and taps "Request pickup" on Lama's card. |
| Preconditions | 1. Noura is signed in and is a linked guardian of Lama with no 'no pickup' flag (REQ-042). 2. Sara holds an active "pickup" delegation for Lama, Tue 8 Dec 07:00–14:00 (UC-05). 3. Sara's app was online at least once after the pass was issued. 4. Umm Saad is signed in to the gate console on the Al-Yasmeen gate device. |
| Success guarantee | Lama is handed over to Sara at the gate inside the approved window. The pass is marked "Used" and can't be scanned again. The audit log holds the request, the approval, the pass issue, every scan and the handover with time, gate user and collector. Noura and Khalid are notified of the handover. |
| Covers | REQ-011, REQ-012, REQ-039, REQ-045 |

## Stakeholders & interests

- **Noura (requester):** wants to arrange the pickup in under 2 minutes from work, without phoning the school, and to know the moment Lama has left.
- **Sara (collector):** wants a pass that works at the gate even with no mobile signal, and no argument at the gate.
- **Khalid (co-guardian):** wants to be told when his daughter leaves school early and with whom.
- **Lama (child):** must only be released to the named, identity-checked adult, only at the approved time.
- **Ms. Latifa (wakeel):** wants every early-leave request in one "Today's pickups" queue with the requester, collector and reason, so she can approve or reject in one tap and plan around lessons and exams.
- **Umm Saad (gate attendant):** wants a single, unambiguous answer per scan (green or red, with the collector's name) and no access to anything she doesn't need.
- **Ms. Nouf (mudir):** needs proof of who took which child and when, and that no pass was reused.

## Main success scenario

1. Noura taps "Request pickup" on Lama's card.
2. The system checks Lama's custody record, confirms Noura may request, and shows the form: date (default today), time, reason, collector. The collector list shows only eligible people: Noura, Khalid, Sara ("Caregiver · until 14:00").
3. Noura enters Tue 8 Dec 2026, 11:00, reason category "Medical appointment" with note "Dentist, Al-Malqa clinic", selects Sara as collector, and taps "Send".
4. The system validates the request (time inside school hours 07:00–13:00 and at least 15 minutes ahead; Sara's delegation covers 11:00–12:00), records it as "Pending", adds it to Ms. Latifa's "Today's pickups" queue showing requester "Noura (mother)", collector "Sara (caregiver)", child "Lama · 5/2", time and reason, and shows Noura "Sent to the school".
5. At 09:52 Ms. Latifa opens the queue item and taps "Approve".
6. The system sets the request to "Approved", fixes the pass window to 11:00–12:00 (60 minutes), issues a signed, single-use pass bound to Lama and to Sara's verified identity, and sends it to Sara's app only. The pass and Lama's last-synced status are stored on Sara's device for offline use. The system notifies Noura and Khalid "Pickup approved: Sara collects Lama, 11:00–12:00" and writes audit entries for the approval and the pass issue.
7. At 11:18 Sara arrives at the gate and opens the pass. Her app shows the pass full-screen: Lama's name, "Collector: Sara", the window, and a QR code that refreshes every 30 seconds with a moving seconds ring.
8. Umm Saad taps "Scan" on the gate console and scans Sara's screen.
9. The system verifies the signature, the live code, the window, the single-use status and the revocation list, and shows a green "VALID" screen: "Lama · Grade 5 · Class 5/2 · Collector: Sara · Check the collector's national ID", and alerts the wakeel's office "Collector at gate for Lama".
10. Umm Saad compares Sara's national ID card with the name shown, and Lama is brought to the gate by the duty staff member.
11. Umm Saad taps "Confirm handover".
12. The system marks the pass "Used" at 11:21, logs the handover (time, gate user Umm Saad, collector Sara, child Lama), shows "Handed over 11:21" on the gate console, moves the item to "Done" in Ms. Latifa's queue, and notifies Noura and Khalid "Lama left school with Sara at 11:21".

## Extensions

- **1a. The caregiver requests (Sara, on her own app):** Sara sees "Request pickup" only on Lama's card and only while her delegation is active. The collector is fixed to Sara herself; she can't name anyone else. The rest is the same from step 4. Noura and Khalid are notified of the request (REQ-011, REQ-002).
- **1b. Sara tries to request for Wed 9 Dec, outside her delegation window:** the system refuses "Outside your caregiver window (Tue 8 Dec, 07:00–14:00)" and logs the attempt.
- **2a. The requesting guardian carries a 'no pickup' flag for Lama (variant household: the flag is on Khalid):** "Request pickup" is not shown on Khalid's app. A request reaching the server anyway is refused "Not available for this child. Contact the school.", reveals no flag detail, and is logged with an item to Ms. Latifa's queue (REQ-042).
- **2b. A person flagged 'no pickup' would otherwise be eligible as collector:** they are left out of the collector list. A request naming them is refused and logged; no pass can carry their name (REQ-042).
- **4a. Time outside school hours, in the past, or less than 15 minutes ahead:** the system blocks "Send" and states the rule, e.g. "Choose a time between 07:00 and 13:00".
- **4b. The chosen collector's delegation doesn't cover the whole 60-minute window (e.g. it ends at 11:30):** the system blocks "Send": "Sara's caregiver window ends at 11:30. Choose 10:30 or earlier, or another collector."
- **5a. Ms. Latifa rejects:** she must enter a reason (e.g. "Maths exam in period 4. Please request 12:00 instead."). The request becomes "Rejected"; Noura (and Sara, if she requested) see the reason; no pass is issued (REQ-011).
- **5b. Ms. Latifa is absent:** Ms. Nouf (mudir) approves from her console as an override with a logged reason (REQ-038).
- **7a. Sara's phone has no connectivity at the gate (airplane mode):** the pass opens from device storage. The QR code still refreshes every 30 seconds. A banner shows "Offline · pass saved 09:52"; Lama's status card shows "Updated at 09:52" (REQ-045).
- **7b. Noura opens the pass on her own phone:** she sees the pass details and status ("Issued to Sara · Not used yet") but no QR code; the pass is shown only on the named collector's device (REQ-012).
- **8a. The gate device is offline:** the console verifies against its cached list of today's passes and revocations. If the cache was synced within the last 15 minutes, it shows the normal result and records the handover locally, uploading it within 1 minute of reconnecting. If the cache is older than 15 minutes, it shows amber "Can't confirm revocation · Call the wakeel's office" and enables "Confirm handover" only after Ms. Latifa approves by phone by reading out the 4-digit approval code her console shows for that pass, which the gate device checks offline; the approval is logged (DEC-78).
- **9a. Re-scan of a used pass (11:40, same QR):** red "REJECTED · Already used at 11:21". No handover button. Scan logged (REQ-012).
- **9b. Expired pass (Sara arrives at 12:05):** red "REJECTED · Expired at 12:00". Logged. Sara's app offers "Ask for a new time", which starts a new request at step 2 with Noura notified (REQ-012).
- **9c. Too early (10:45):** amber "NOT YET VALID · from 11:00". Logged; Sara can scan again from 11:00.
- **9d. Screenshot or forwarded image of the pass:** the code in the image is more than 60 seconds old, so the system shows red "REJECTED · Not a live pass" and alerts Ms. Latifa. Logged with the pass ID (REQ-012).
- **9e. Revoked pass (Noura revoked Sara's delegation at 11:05, UC-05 ext. 11a, or the school added a 'no pickup' flag on Sara):** red "REJECTED · Revoked". Logged. Noura is reminded that no collector is booked (REQ-012, REQ-042).
- **10a. The person holding the live pass is not Sara (ID name doesn't match):** Umm Saad taps "ID doesn't match". Lama is not released. The pass is suspended, the event is logged, Ms. Latifa gets an urgent alert, and Noura is notified "The pickup for Lama was stopped at the gate. Contact the school."
- **\*a. Umm Saad tries to open grades, messages or cases (e.g. a direct link):** the gate console has no such navigation; the request is refused with "The gate sees pass data only" and logged (REQ-039, REQ-034).

## Business rules

- **BR-1** A pickup may be requested by a linked guardian with no 'no pickup' flag for the child, or by a caregiver with an active "pickup" delegation for that child covering the requested time (REQ-011, REQ-002, REQ-042).
- **BR-2** The named collector must be the requesting guardian, another linked guardian with no 'no pickup' flag, or a caregiver whose active pickup delegation covers the whole pass window. A caregiver can only name herself (REQ-011, REQ-042).
- **BR-3** Requested time: within that day's school hours (prototype default 07:00–13:00, Sunday–Thursday) and at least 15 minutes ahead. *15 minutes is a proposed default, to confirm at Gate 3.*
- **BR-4** Requests go to the wakeel's "Today's pickups" queue with requester name, collector, child, class, time and reason. Approve or reject there; rejection needs a reason; a mudir override is logged with its reason (REQ-011, REQ-038).
- **BR-5** An approved pass is signed by the server, single-use, bound to one child and one named collector, and valid only in its window of at most 60 minutes (REQ-012).
- **BR-6** The QR code on the collector's device carries a rolling code that changes every 30 seconds. The gate accepts the current code and the one before (up to 60 seconds old) and rejects anything older as "Not a live pass" (REQ-012).
- **BR-7** Every scan, valid or rejected, is logged with pass ID, result, reason, gate user and time; every handover is logged with time and collector (REQ-012, REQ-039, REQ-017).
- **BR-8** The gate role sees only: child name, grade and class, collector name, window and pass status. It can't open grades, messages, cases, forms or circumstances (REQ-039, REQ-034).
- **BR-9** At issue, the pass and the child's last-synced status are stored on the collector's device and work without connectivity, labelled with their "updated at" time. They are removed from the device once the pass is used, expired or revoked and the device is online (REQ-045).
- **BR-10** Revoking the delegation, or a new 'no pickup' flag on the collector, revokes every unused pass for that collector and child within 5 seconds (REQ-012, REQ-003, REQ-042).
- **BR-11** Approval and handover notify all linked guardians of the child, except a guardian with a 'no contact' flag (REQ-042).

## UI notes for design (Stage 4)

- **Parent app, "Request pickup" sheet:** date, time, reason category, collector list with eligibility labels; blocked states for 'not available', window conflict and out-of-hours times.
- **Collector's pass screen:** full-screen, maximum brightness, child name, "Collector: Sara", window countdown, QR with a visible 30-second ring; offline banner "Offline · pass saved 09:52"; states Not yet valid / Valid / Used / Expired / Revoked.
- **Wakeel console, "Today's pickups" queue:** columns time, child and class, requester, collector, reason, status; one-tap Approve, Reject (reason required); live "Collector at gate" and "Done" states; alert row for stopped pickups.
- **Gate console (scan-only):** one Scan button; result screens in green VALID, red REJECTED (with reason), amber NOT YET VALID / Can't confirm; "Confirm handover" and "ID doesn't match" as the only actions; large type readable at arm's length, usable with one hand.
- **RTL:** the result word and the child's name lead on the right in Arabic; times show as ١١:٠٠–١٢:٠٠ or 11:00–12:00 per the user's digit setting; the QR itself is never mirrored.
