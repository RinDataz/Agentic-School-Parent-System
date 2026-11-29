# School Operations Review: Madrasati Redesign Requirements

*Independent school-operations review of discovery-brief.md and requirements.json (REQ-001 to REQ-035). 29 Nov 2026.*

## 1. Verdict

**Approve with changes.** The parent side is sound. The school console imagines a school run by a mudir, a teacher and a murshida. In practice, attendance, excuses and early leave (istithan) sit with the **wakeel shuoon al-tullab** (vice-principal for student affairs) and admin staff, a guard works the gate, and Noor stays the official record. As written, the console makes teachers enter attendance twice, gives a teacher with 150 students an open messaging channel with no limit on hours, and sends every excuse to the mudir. Staff will drop a tool that adds work, and the parent app's value goes with them. Fix the roles, the Noor stance and the messaging limits before Gate 2.

## 2. Findings

| ID | Sev | REQs | Issue | Proposed change |
|---|---|---|---|---|
| OPS-01 | Blocker | 009, 011, 012, 029 | Excuses and pickups go to the mudir. These are normally the wakeel's job, with admin staff doing data entry (verify against the MoE organisational guide). | Add a `WKL` role as the default approver. The mudir handles overrides and escalations only. |
| OPS-02 | Blocker | 004, 006, 027, 028 | Attendance and grades are recorded here **and** in Noor. Staff will drop one, and parents will see figures that don't match Noor. | Noor is the system of record. Read from it (mocked) and label each figure "Source: Noor, synced HH:MM". Teacher entry is optional, for the pilot only. |
| OPS-03 | Major | 012 | Nobody at the gate is defined. | Add a `GATE` role with a scan-only screen: the child's photo, name and class, and who is collecting. Log each handover. |
| OPS-04 | Major | 014, 015, 018 | There are no office hours, no limit on volume and no reply-time rule. Read receipts suggest staff must reply at once. | Add staff office hours, with messages outside them queued. Send an auto-reply giving the expected reply time. Teachers can close threads. |
| OPS-05 | Major | 018 | Escalation goes only to the second guardian, never up inside the school, and the 4-hour timer runs overnight. | Escalate both ways: to the second guardian, then a call task for the wakeel; and unanswered parent messages to the wakeel. Count school-day hours only. |
| OPS-06 | Major | 023, 025, 026 | The murshida's case load (one counselor may have 400 or more students) has no priority, no SLA, no cover and no referral path. | Add priority, review SLAs, deputy cover with logged, time-limited access, referral outcomes and a case-load view. |
| OPS-07 | Major | 029 | The dashboard shows counts, but a mudir acts on exceptions. "Parent response time" measures parents, not the school. | Show chronic absentees, excuses pending more than 1 day, staff replies past the SLA, overdue cases and forms not returned before the deadline. Each links to an owner. |
| OPS-08 | Major | 019, 021, 030 | Any teacher can send a survey to the whole school, so parents get flooded. | Forms or announcements reaching more than one class need wakeel or mudir approval. Limit how many non-urgent items a parent gets per week. |
| OPS-09 | Minor | scope | Boys' and girls' schools have separate staff and gendered titles (mudira, wakeela). | Make school gender a school-level setting with gendered labels. Parents keep one account across both kinds of school. |
| OPS-10 | Minor | none | There is no Ministry or education-office reporting. | Add an aggregate term report in a template the education office accepts (verify). |

## 3. Missing requirements

- **REQ-036** The system shall provide a wakeel role that by default approves or rejects excuses and early-leave requests, which the mudir can override. *Check: a new excuse lands in the wakeel's queue. An override is logged with a reason.*
- **REQ-037** The system shall provide a gate role that verifies a pickup pass and sees only the child's photo, name and class and the collector's name. *Check: a gate user can't open grades, messages or cases. A revoked pass shows "Invalid".*
- **REQ-038** The system shall treat Noor as the system of record for attendance and grades and show the source and sync time on each figure. *Check: a mocked Noor change appears after sync. No figure appears without a source label.*
- **REQ-039** The system shall queue non-urgent parent messages sent outside staff office hours and tell the parent when to expect a reply. *Check: a message sent at 21:00 does not notify the teacher, and the parent sees the expected reply time.*
- **REQ-040** The system shall escalate a parent message that staff haven't answered within N school days (default 2) to the wakeel. *Check: weekends and holidays are excluded.*
- **REQ-041** The system shall let the murshida set case priority, assign deputy cover and record referrals, and shall flag overdue cases. *Check: a high-priority case with no update for 7 days appears on the dashboard. Deputy access ends when the cover period ends.*
- **REQ-042** The system shall require wakeel or mudir approval for forms or announcements that reach more than one class. *Check: a teacher's school-wide form stays "Pending approval" until approved.*
- **REQ-043** The system shall export a term report (attendance, excuse turnaround, early leaves, aggregate special-care counts). *Check: the export contains no student-level circumstance data.*

## 4. Recommended role model

| Role | Can do | Cannot do |
|---|---|---|
| Mudir/a | Dashboard, overrides, staff roles, reports, aggregate care counts | See circumstance details |
| Wakeel/a shuoon al-tullab | Approve excuses and early leave, attendance follow-up, escalations, approve comms | See counseling details |
| Admin assistant | Data entry, pickup list, slots (delegated by the wakeel) | Approve; see cases |
| Teacher | Own classes: messages, meetings, concerns, class forms, "needs care" flag | Other classes; school-wide comms |
| Murshid/a (title may now be "muwajjih tullabi", verify) | Cases, declarations, counseling messages, deputy cover | Approve excuses |
| Gate attendant | Verify a pass, confirm the handover | Everything else |

**Sources (verify; the PDFs could not be machine-read during this review):** [MoE organisational guide for general-education schools](https://departments.moe.gov.sa/schoolaffairsagency/AboutUs/Documents/الدليل%20التنظيمي%20لمدارس%20التعليم%20العام.pdf); [MoE behaviour and attendance rules, procedural guide 1437H](https://moe.gov.sa/en/aboutus/aboutministry/RPRLibrary/%D9%82%D9%88%D8%A7%D8%B9%D8%AF%20%D8%A7%D9%84%D8%B3%D9%84%D9%88%D9%83%20%D9%88%D8%A7%D9%84%D9%88%D8%A7%D8%B8%D8%A8%D8%A9%20%D9%84%D9%84%D9%85%D8%B1%D8%AD%D9%84%D8%AA%D9%8A%D9%86%20%D8%A7%D9%84%D9%85%D8%AA%D9%88%D8%B3%D8%B7%D8%A9%20%D9%88%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%88%D9%8A%D8%A9%20%D8%A7%D9%84%D8%AF%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D8%A7%D9%95%D8%AC%D8%B1%D8%A7%D9%8A%D9%94%D9%8A%201437%D9%87%D9%80.pdf); [Noor administrative user guide](https://noor.moe.gov.sa/userguides/Noor/User%20Guides/%D8%A7%D9%84%D9%86%D8%B8%D8%A7%D9%85%20%D8%A7%D9%84%D8%B9%D8%A7%D9%85/%D8%A5%D8%AF%D8%A7%D8%B1%D9%8A.pdf). Also verify whether Noor or Tawakkalna already offer electronic excuses or early-leave requests to parents. If they do, REQ-008 and REQ-011 should sit on top of those services, not replace them.
