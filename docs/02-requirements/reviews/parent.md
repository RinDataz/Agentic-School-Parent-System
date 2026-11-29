# Parent Advocate Review: requirements.json (Stage 2)

*Reviewer: parent advocate (independent). Personas: **Noura** (38, working mother, 3 children in 2 schools, husband travels) and **Abu Fahad** (58, 5 children, Arabic only, low digital literacy, relies on his eldest daughter).*

## 1. Verdict

**Approve with conditions. Do not approve as written.** The set covers the school side's needs well: audit logs, read receipts, completion rates and dashboards. The parent side is thinner. The biggest gap is that the household is modelled as one "parent" account. REQ-018 escalates to a "second guardian" that no requirement creates. For Noura, the mother who actually reads the messages, that is a blocker. The set also has no notification controls, no way to dispute an absence or grade, nothing for offline use, and easy mode is a Should that only enlarges text. REQ-035 measures taps per child, but Noura's real question is "does anything need me today, for any of my children?" Fix PAR-01 to PAR-04 before Gate 2.

## 2. Findings

| ID | Sev | REQ | Issue | Proposed change |
|---|---|---|---|---|
| PAR-01 | Blocker | 001, 018, 014, 034 | **No second guardian.** REQ-001 has one parent per account. REQ-018 escalates to a "second guardian" who is never defined. A mother who isn't the registered wali al-amr in Noor may get no access at all. Nothing says who receives messages, who approves excuses, or who can delegate. | Add a Must for a household with 2 or more guardians. Each guardian signs in separately, sees the shared threads, and has their own read receipt. Define what the primary guardian can do and what the co-guardian can do. |
| PAR-02 | Major | 018, 021, 030, 015 | **Notification overload.** Announcements, form reminders, escalations and case updates all push to the phone, with no priority levels, digest or quiet hours. Escalating after 4 hours penalises a mother who is in meetings. | Add 3 tiers: Urgent (push now), Action needed (push), Info (daily digest). Add quiet hours, but Urgent always gets through. Count escalation time from delivery, within school hours. |
| PAR-03 | Major | 004, 035 | **Every view is per child.** With 3 children in 2 schools, Noura opens 3 cards to learn that nothing is wrong. "2 taps per child" is the wrong target. | Make the home screen one action inbox across all children, plus an "all clear" state. Target: 0 taps to see whether anything needs her, and 1 tap to act on it. |
| PAR-04 | Major | 006, 009, 027, 005 | **No way to dispute anything.** A teacher's attendance mistake becomes a permanent unexcused absence. Rejecting an excuse (REQ-009) is final. A wrong grade can only be raised in person, which sends parents back to the school visit. | Add a "Report an error" action on any absence or grade. It starts a tracked correction request with a response deadline and an outcome the parent can see. Add one appeal step for a rejected excuse. |
| PAR-05 | Major | 002, 003, 011 | **Delegation is thin.** It offers only pickup and view, and each grant covers one time window. There is no repeating pattern (every Sunday and Tuesday), no caregiver onboarding (Q-04 is still open), and the parent isn't told when the caregiver acts. Revoking a delegation (REQ-003) is only a Should. | Raise REQ-003 to Must. Add repeating windows, a caregiver invite by phone number with Nafath acceptance, and an alert to the parent each time the caregiver acts. Add a "messages and forms" permission so Abu Fahad's daughter can act for him. |
| PAR-06 | Major | 033, 032 | **Easy mode is unrealistic.** It is a Should and its only test is a 20px font. Abu Fahad needs short Arabic labels with icons, at most 4 home actions, no English toggle in his way, and voice notes. | Raise REQ-033 to Must. Specify the easy-mode home (one row per child, red/green status, 4 actions) and allow voice-note replies. Acceptance: an older parent finishes the top 3 tasks unaided. |
| PAR-07 | Major | 012, 004, 008 | **No offline behaviour.** Gate signal is weak, and a pickup pass that won't load means a parent stuck at the gate. | Show the pickup pass offline once approved. Cache the last status with an "updated at" time. Queue an excuse submitted offline and send it later. |
| PAR-08 | Major | 012, 013, 016, 008 | **Tasks that still need a visit.** The pass is a Should, so the gate falls back to paper. Meetings are only in person. Official documents (certificates, report cards, transfer letters) are missing. It isn't stated whether an uploaded medical report is enough on its own. | Raise REQ-012 to Must. Let meetings be held by phone or video. Add a documents request. Make a digital attachment sufficient unless the school states a reason. |
| PAR-09 | Minor | 015, 017, 016 | **Transparency runs one way.** Staff see read receipts and the audit log, but parents don't. Declining a meeting requires a reason. | Show parents the same contact history for their own child. Make the reason for declining optional. |
| PAR-10 | Minor | 004, 005 | **Grades without context worry parents**, for example a bare "latest grade." | Show grades with the out-of total and the teacher comment, and note "not final" for marks that can still change. |

## 3. Missing requirements (ready to paste)

- **REQ-N01 (Must):** The system shall link two or more guardians to the same child, each with their own sign-in, shared threads and an individual read status. *Accept:* the mother and the father both see the teacher's message, and staff see two separate read times.
- **REQ-N02 (Must):** The system shall show a cross-child home inbox of items needing parent action, sorted by deadline, with an "all clear" state. *Accept:* a parent of 3 children in 2 schools sees every pending item on the home screen, with 0 taps.
- **REQ-N03 (Must):** The system shall classify notifications as Urgent, Action or Info, deliver Info as a daily digest, and honour quiet hours set by the parent, except for Urgent. *Accept:* 5 announcements produce 1 digest, and an urgent message pushes during quiet hours.
- **REQ-N04 (Must):** The system shall let a parent dispute an absence or grade. Staff must respond within 3 school days, and the parent sees the outcome. *Accept:* a disputed absence shows "Under review", then "Corrected" or "Upheld" with a reason.
- **REQ-N05 (Should):** The system shall let a parent appeal a rejected excuse once, with new evidence. *Accept:* the appeal reaches the mudir queue, separate from the original excuse.
- **REQ-N06 (Must):** The system shall display an approved pickup pass and the last-synced status without connectivity. *Accept:* in airplane mode the pass QR shows, and the status shows its "updated at" time.
- **REQ-N07 (Should):** The system shall support repeating delegation windows and notify the parent whenever a caregiver acts. *Accept:* a Sunday-only grant works on Sundays and is refused on Monday, and the parent gets a "pickup booked by Sara" alert.
- **REQ-N08 (Should):** The system shall let a parent request official documents (certificate, attendance letter, transfer) and download them. *Accept:* the request appears in the school queue, and the issued PDF appears in the app.
- **REQ-N09 (Should):** The system shall let a parent reply to a message with a voice note. *Accept:* staff can play the voice note in the thread, and the audit log records it.

## 4. Top 3 tasks the Figma design must make effortless

1. **"Is everything OK with my children today?"** One glance at a cross-child home screen. An "all clear" state or a list of actions, with no extra taps. This is Noura between meetings.
2. **Excuse an absence**, from the notification itself to "submitted" in 3 taps or fewer, with a camera upload. This is the most common reason for a school visit today.
3. **Early pickup, by the parent or a delegated caregiver**, through to a gate pass that works offline. This is Abu Fahad and his daughter, and the case where the app has to work under pressure.
