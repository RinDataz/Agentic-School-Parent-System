# Gate 2 Review: Independent Agent Review of the Requirements

*Stage 2 · Prepared for the project sponsor's Gate 2 decision ·
Independent concept, not affiliated with the Ministry of Education.*

## Recommendation: approve with changes. Fix 6 blockers and adopt 13 new requirements, which takes the specification from 35 to 48.

Three reviewer agents examined the 35 requirements in parallel, each
from its own angle and none of them involved in writing them. Together
they raised **29 findings: 6 blockers, 17 major and 6 minor.** None of
them rejects the direction. All three say the specification is sound on
its own side and under-specified on someone else's. The parent side
forgot the school's real roles, the school side forgot that households
have two guardians, and both forgot consent.

The strongest signal is where the reviewers converge. The **early pickup
flow** was flagged by all three: privacy (a QR code that can be
replayed), parents (it must work offline at the gate) and school
operations (no gate role exists). **Delegation** was flagged by two.
These two flows will get the most design attention in Stage 4.

## How the review worked

| Reviewer             | Lens                                                                                             | Verdict                 | Findings                     |
|----------------------|--------------------------------------------------------------------------------------------------|-------------------------|------------------------------|
| Privacy & compliance | Saudi PDPL, child data, sensitive categories, security of the gate pass                          | Block until fixed       | 3 blockers, 4 major, 2 minor |
| Parent advocate      | A working mother of 3 children in 2 schools; a 58-year-old father of 5 with low digital literacy | Approve with conditions | 1 blocker, 7 major, 2 minor  |
| School operations    | An experienced mudir and a teacher with 150 students                                             | Approve with changes    | 2 blockers, 6 major, 2 minor |

## The six blockers

| ID     | Blocker                                                                                                                                                                                                            | Proposed fix                                                                                                                                                                          |
|--------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| PAR-01 | The household is modelled as one parent account, so a mother who isn't the registered guardian in Noor may get no access. The "second guardian" in REQ-018 is never defined.                                       | Link two or more guardians to each child, each with their own sign-in, shared threads and their own read status.                                                                      |
| OPS-01 | Excuses and pickups are sent to the mudir. In government schools this is the job of the **wakeel shuoon al-tullab** (vice-principal for student affairs).                                                          | Add a wakeel role as the default approver. The mudir overrides and handles escalations only.                                                                                          |
| OPS-02 | Attendance and grades would be entered both here and in Noor, so staff would enter them twice and parents would see figures that don't match.                                                                      | Noor stays the official record. The app reads from it (mocked in the prototype) and labels each figure with its source and sync time.                                                 |
| PRV-01 | The special-circumstances declaration has no consent or notice. Small counts in the mudir's view can identify a child. A teacher's "needs care" flag stigmatises the child when the teacher has nothing to act on. | A dedicated flow with a purpose notice and explicit, withdrawable consent. Counts below 5 are hidden. Teachers see the flag only when the murshida enables it.                        |
| PRV-02 | Caregivers are delegated with no identity check, no minimum age and no check against custody restrictions. Revoking a delegation is only a Should.                                                                 | An adult caregiver verified through the (simulated) national sign-on, a defined scope for "view", the other guardian notified, and revocation raised to a Must.                       |
| PRV-03 | The pickup QR can be screenshotted, forwarded or replayed, and the gate can't tell who is holding it.                                                                                                              | A signed, single-use pass bound to the child and the named collector, valid only within its time window (60 minutes at most). The gate sees the collector's name and checks their ID. |

## Where reviewers disagreed, and the proposed resolution

- **Escalating unread messages (REQ-018).** The parent advocate wants
  fewer interruptions. School operations wants escalation upward to the
  wakeel too. Privacy warns that the content could reach an estranged
  guardian. *Resolution:* count school hours only. The second guardian
  gets only "Please contact the school", and only if no restriction flag
  is set. In parallel, a call task goes to the wakeel.
- **Read receipts (REQ-015).** School operations says they pressure
  staff, privacy says per-parent read rates profile parents, and the
  parent advocate wants parents to see receipts too. *Resolution:* keep
  per-message receipts, both ways. Dashboards show aggregates and
  medians only. Staff office hours and auto-replies set expectations.
- **"2 taps" (REQ-035).** The parent advocate says the target is wrong
  for a family with several children. *Resolution:* zero taps to see
  whether anything needs the parent, across all children, and one tap to
  act.

## Proposed changes to the specification

### New requirements (13)

| New ID  | Requirement (short)                                                                  | Priority | From           |
|---------|--------------------------------------------------------------------------------------|----------|----------------|
| REQ-036 | Link two or more guardians per child, with individual sign-in and read status        | Must     | PAR-01         |
| REQ-037 | Cross-child home inbox with an "all clear" state                                     | Must     | PAR-03         |
| REQ-038 | Wakeel role as the default approver for excuses and early leave, with mudir override | Must     | OPS-01         |
| REQ-039 | Gate role with a scan-only screen                                                    | Must     | OPS-03, PRV-03 |
| REQ-040 | Noor is the system of record, with a source and sync time on every figure            | Must     | OPS-02         |
| REQ-041 | Privacy notice and recorded, withdrawable consent                                    | Must     | PRV-01, M-01   |
| REQ-042 | Guardian and custody record with restriction flags, enforced in every flow           | Must     | M-02, PRV-04   |
| REQ-043 | Notification tiers (urgent, action, info), a daily digest and quiet hours            | Should   | PAR-02         |
| REQ-044 | Dispute an absence or grade, with a staff response deadline                          | Should   | PAR-04         |
| REQ-045 | Pickup pass and last status available offline                                        | Should   | PAR-07         |
| REQ-046 | Staff office hours, queued messages and expected-reply auto-replies                  | Should   | OPS-04         |
| REQ-047 | Murshida case priority, deputy cover, referrals and overdue flags                    | Should   | OPS-06, PRV-05 |
| REQ-048 | Data retention schedule with automatic purge                                         | Should   | M-03           |

### Changes to existing requirements

- Raised to Must: REQ-003 (revoke delegation) and REQ-012 (secure pickup
  pass). REQ-033 (easy mode) stays a Should but is specified more fully.
- Rewritten: REQ-002 (verified adult caregiver, defined scope), REQ-009
  and REQ-011 (wakeel approves), REQ-017 (the log also covers reads of
  sensitive records), REQ-018 (escalation by school hours, with no
  content shown), REQ-019 (forms that reach more than one class need
  approval), REQ-022 and REQ-023 (consent, counts below 5 hidden, flag
  only when the murshida enables it), REQ-029 (exceptions to act on, not
  counts), REQ-034 (access rules named per role), REQ-035 (zero taps to
  see status).
- Lowered: REQ-027 (teacher attendance entry) becomes a Should, a
  pilot-only feature, because Noor is the system of record. REQ-015
  (read receipts) becomes a Should, given the concerns two reviewers
  raised about it.

### Deferred (not in this pilot)

Official document requests, voice-note replies, a Ministry reporting
export, data-subject request tracking, appeals of rejected excuses, and
gendered labels for boys' and girls' schools. These are recorded in the
backlog as "Could" items.

**Resulting priority split:** 48 requirements, of which 28 are Must
(58%), which stays within the 60% rule.

## Facts to verify, which your family can confirm

- V-01: Do excuses and early-leave requests go to the **wakeel shuoon
  al-tullab**? (Your mother, the murshida, and your father, the teacher,
  can confirm.)
- V-02: Is the counselor's current official title still murshida, or has
  it become **muwajjiha tullabiya**?
- V-03: Do Noor or Tawakkalna already let parents submit absence excuses
  or early-leave requests electronically? If they do, our design should
  build on them, not replace them.
- V-04: Does family or financial circumstance data count as "sensitive
  data" under the PDPL? The reviewer relied on law-firm summaries, not
  the official SDAIA text.

## Gate 2 decision (sponsor)

- Option A: accept all proposed changes. The specification becomes
  version 1.1 with 48 requirements and moves to Stage 3.
- Option B: accept the blockers only, and decide on the majors one by
  one.
- Option C: send it back with your own changes.

*The full reviewer reports are in the repository under
docs/02-requirements/reviews/.*
