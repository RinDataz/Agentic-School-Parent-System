# User Stories

48 user stories, one per requirement in specification v1.1, grouped into 13 capability areas. 28 are Must. Each story carries its requirement ID, so it can be traced to a use case, an acceptance scenario, a Figma frame, the code and a test.

> Synced automatically from `docs/02-requirements/user-stories.json`. The same stories are pushed to Jira as one Story per requirement.

## E1 Access & family

| ID | Story | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-001 | **One sign-in for all my children**<br/>As a parent, I want to sign in once and see all my children in government schools, so that I don't juggle separate logins for each child. | Must | • After sign-in, a parent with 3 children sees 3 child cards without any further login. |
| REQ-002 | **Delegate a verified caregiver**<br/>As a parent, I want to give a verified adult caregiver limited, time-boxed permission for one child, so that someone I trust can do pickups when I can't, without getting full access. | Must | • An unverified or under-18 caregiver can't be added.<br/>• A verified caregiver with pickup permission for today can book a pickup, is refused tomorrow, and the other guardian is notified. |
| REQ-003 | **Revoke a delegation instantly**<br/>As a parent, I want to revoke a caregiver's access at any time, so that I stay in control if plans or circumstances change. | Must | • A revoked caregiver loses access immediately, and the audit log shows the grant and the revocation. |
| REQ-036 | **Two guardians per child**<br/>As a mother who isn't the registered guardian, I want my own sign-in linked to my children, so that I'm not dependent on my husband's account. | Must | • The mother and the father both see a teacher's message, and staff see two separate read times. |

## E2 Child overview

| ID | Story | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-004 | **Child summary on one screen**<br/>As a parent, I want today's attendance, unexcused absences, latest grades and this week's assignments on one screen, so that I know how my child is doing without asking them. | Must | • The child summary shows all four sections from mock data, with no navigation to another app. |
| REQ-005 | **Grades with teacher comments**<br/>As a parent, I want to see grades per subject with the teacher's comment, so that I understand the number and not just see it. | Should | • The grades view lists every subject and shows a teacher comment where the data has one. |
| REQ-006 | **Absences with excuse status**<br/>As a parent, I want each absence listed with its excuse status, so that I know which ones still need action. | Must | • The absence list shows a status badge for each absence. |
| REQ-007 | **Timetable and school calendar**<br/>As a parent, I want my child's weekly timetable and the school calendar, so that I can plan around exams and events. | Should | • The timetable shows 5 days, and the calendar shows upcoming exam dates. |
| REQ-037 | **Cross-child home inbox**<br/>As a parent of several children, I want one inbox of everything needing my action, so that I don't check each child separately. | Must | • A parent of 3 children in 2 schools sees all pending items on one screen, or 'All clear'. |
| REQ-040 | **Noor as system of record**<br/>As a teacher, I want attendance and grades read from Noor with a sync time, so that I never enter data twice and parents see matching figures. | Must | • No attendance or grade figure appears without a 'Source: Noor · synced HH:MM' label. |
| REQ-044 | **Dispute an absence or grade**<br/>As a parent, I want to dispute a wrong absence or grade and see the outcome, so that mistakes are corrected without a school visit. | Should | • A disputed absence shows 'Under review', then 'Corrected' or 'Upheld' with a reason. |

## E3 Absences & excuses

| ID | Story | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-008 | **Submit an absence excuse**<br/>As a parent, I want to submit an excuse with a reason and a photo of the medical report, so that I don't have to visit the school to excuse an absence. | Must | • After submission, the absence status changes to 'Excuse submitted' and the school sees the excuse in its queue. |
| REQ-009 | **Wakeel decides on excuses**<br/>As the wakeel, I want to accept or reject excuses with a reason (with the mudir able to override), so that absences are resolved quickly and fairly. | Must | • A new excuse lands in the wakeel's queue.<br/>• Accepting sets 'Excused'.<br/>• Rejecting needs a reason.<br/>• A mudir override is logged with its reason. |
| REQ-010 | **Notify a planned absence**<br/>As a parent, I want to tell the school in advance about a planned absence, so that the teacher isn't surprised and it's handled ahead of time. | Should | • A future-dated absence notice appears on the teacher's roster for that day. |
| REQ-038 | **Wakeel approval queue**<br/>As the wakeel, I want excuses and early-leave requests in my queue by default, so that the mudir's time goes to escalations only. | Must | • New excuses and pickup requests land in the wakeel's queue.<br/>• A mudir override is logged with its reason. |

## E4 Pickups & visits

| ID | Story | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-011 | **Request an early pickup**<br/>As a parent or authorised caregiver, I want to request an early pickup with a time and reason, so that the school is ready when I arrive. | Must | • The request appears in the wakeel's 'Today's pickups' queue with the requester's name and is approved or rejected there. |
| REQ-012 | **Secure single-use pickup pass**<br/>As a parent, I want a secure pass tied to the named collector and time window, so that only the right person can take my child. | Must | • A valid pass shows the collector's name at the gate.<br/>• A re-scan, an expired pass or a revoked pass is rejected and logged. |
| REQ-013 | **Book a school visit slot**<br/>As a parent, I want to book a visit from the slots the school publishes, so that I don't wait or arrive at the wrong time. | Should | • A parent books an available slot, and the slot is no longer offered to others. |
| REQ-039 | **Gate verification screen**<br/>As the gate attendant, I want a scan-only screen showing the child and the named collector, so that I hand children over safely. | Must | • A gate user can't open grades, messages or cases.<br/>• A handover is logged with time and collector. |
| REQ-045 | **Offline pass and status**<br/>As a caregiver at the school gate, I want the pickup pass to work offline, so that a weak signal never blocks a pickup. | Should | • In airplane mode the pass shows, and the status shows its 'updated at' time. |

## E5 Formal messaging & meetings

| ID | Story | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-014 | **Formal message threads per child**<br/>As a teacher, I want formal message threads per child and topic, so that communication with parents is clear and on record. | Must | • A teacher sends a message about a child, and the parent sees it in that child's thread. |
| REQ-015 | **Delivery and read receipts**<br/>As school staff, I want to see when a parent received and read a message, so that I know my message got through. | Should | • Message status moves from Sent to Delivered to Read, each with a time. |
| REQ-016 | **Meeting requests with proposed times**<br/>As school staff, I want to propose meeting times that the parent can accept, change or decline, so that meetings get arranged without phone tag. | Should | • Accepting a proposed time creates a confirmed meeting on both sides. |
| REQ-017 | **Tamper-evident audit log**<br/>As the mudir, I want a tamper-evident log of contacts and sensitive-record access, so that the school can prove what happened and who saw what. | Must | • Each listed event appears in the log with actor and time.<br/>• Entries can't be edited.<br/>• Only the mudir can view the log. |
| REQ-018 | **Privacy-safe urgent escalation**<br/>As a teacher, I want an unread urgent message to escalate within school hours to the other guardian and the wakeel without exposing its content, so that urgent issues reach someone without breaching privacy. | Should | • The escalation timer pauses outside school hours.<br/>• The second guardian sees no message content.<br/>• A restricted guardian is skipped.<br/>• A call task appears for the wakeel. |
| REQ-043 | **Notification tiers and quiet hours**<br/>As a working parent, I want urgent, action and info notifications with a daily digest and quiet hours, so that I'm informed without being overwhelmed. | Should | • 5 announcements produce 1 digest.<br/>• An urgent message pushes during quiet hours. |
| REQ-046 | **Staff office hours**<br/>As a teacher, I want messages outside office hours queued, with parents told when to expect a reply, so that I have boundaries and parents have clarity. | Should | • A message sent at 21:00 doesn't notify the teacher, and the parent sees the expected reply time. |

## E6 Forms & surveys

| ID | Story | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-019 | **Create targeted forms with approval**<br/>As school staff, I want to create a form for a class, grade or school, with wide forms approved first, so that I can collect information without flooding parents. | Must | • A teacher's class form publishes immediately.<br/>• A school-wide form stays 'Pending approval' until approved. |
| REQ-020 | **Complete school forms in the app**<br/>As a parent, I want to fill in school forms in the app before the deadline, so that nothing depends on a paper my child might lose. | Must | • A submitted form shows 'Submitted' to the parent and counts toward completion for the school. |
| REQ-021 | **Track form completion and remind**<br/>As school staff, I want a live completion rate and one-tap reminders to non-responders, so that I reach 100% without chasing families. | Should | • Completion shows X of Y.<br/>• Sending a reminder notifies only the non-responders. |

## E7 Special circumstances

| ID | Story | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-022 | **Confidential circumstance declaration**<br/>As a parent, I want to declare a special circumstance confidentially with clear consent, so that my child gets the support they're entitled to. | Must | • The declaration can't be submitted without consent.<br/>• When submitted, it appears only in the murshida's console.<br/>• Withdrawing consent stops processing and is logged. |
| REQ-023 | **Need-to-know access to circumstances**<br/>As the murshida, I want circumstance details visible only to me, with counts or flags for others, so that vulnerable children are protected from stigma. | Must | • Tested per role: the murshida sees details.<br/>• The mudir sees counts, or '<5'.<br/>• A teacher sees no flag unless it is enabled, and never the reason. |
| REQ-024 | **Verify declarations and record support**<br/>As the murshida, I want to verify declarations and record support provided, so that care is documented and followed through. | Should | • A verified declaration shows its status and support entries with dates. |

## E8 Behaviour & counseling

| ID | Story | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-025 | **Teacher raises a concern**<br/>As a teacher, I want to raise a behaviour or academic concern that opens a case for the murshida, so that issues are handled early. | Must | • A concern raised by a teacher appears as an open case for the murshida.<br/>• The raising teacher can see the case status only, not the counseling notes. |
| REQ-026 | **Manage a case and update parents**<br/>As the murshida, I want to manage a case's status and share progress updates with the parent, so that families know their child is improving. | Must | • Each status change is time-stamped, and a shared update appears in the parent's child thread. |
| REQ-047 | **Case priority, cover and referrals**<br/>As the murshida, I want case priorities, deputy cover and referrals, so that no student falls through the cracks when I'm away. | Should | • A high-priority case with no update for 7 days is flagged.<br/>• Deputy access ends when the cover period ends. |

## E9 Teacher console

| ID | Story | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-027 | **Record attendance per period (pilot)**<br/>As a teacher, I want to record attendance per period during the pilot, synced to Noor, so that parents see absences the same day. | Should | • Marking a student absent for period 1 makes the absence visible to the parent. |
| REQ-028 | **Publish assignments and grades**<br/>As a teacher, I want to publish assignments and grades with comments, so that parents see progress with context. | Should | • A published grade with a comment appears in the parent's grades view. |

## E10 Mudir console

| ID | Story | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-029 | **Exceptions dashboard**<br/>As the mudir, I want a dashboard of exceptions that need action, each linked to its owner, so that I spend time on what's going wrong. | Must | • Each exception list is populated from mock data and links to the responsible role.<br/>• No per-parent metrics are shown. |
| REQ-030 | **Targeted announcements with read rate**<br/>As the mudir, I want to publish announcements to the school, a grade or a class and see their read rate, so that important news reaches families. | Should | • An announcement reaches the targeted parents and shows a read rate. |
| REQ-031 | **Manage staff roles and visit slots**<br/>As the mudir, I want to manage staff roles and publish visit slots, so that the console reflects how my school actually runs. | Should | • Published slots become bookable in the parent app. |

## NFR Language & accessibility

| ID | Story | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-032 | **Arabic-first, accessible experience**<br/>As any user, I want an Arabic-first, right-to-left and accessible interface with an English option, so that everyone can use it comfortably. | Must | • Every screen renders correctly in RTL Arabic and LTR English.<br/>• An automated accessibility scan reports no serious violations. |
| REQ-033 | **Easy mode for older parents**<br/>As an older parent, I want larger text, simple Arabic labels with icons and a short home screen, so that I can manage my children's school life on my own. | Should | • Turning on easy mode raises the base text size to at least 20px and keeps every task reachable. |

## NFR Privacy & security

| ID | Story | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-034 | **Role-based access**<br/>As a guardian, I want each role to see only what it needs, so that my family's data is protected. | Must | • Each role's restriction is covered by a test, and a removed staff member is refused access. |
| REQ-041 | **Privacy notice and consent**<br/>As a guardian, I want a clear privacy notice and control over my consent, so that I know how my family's data is used. | Must | • First sign-in shows the notice.<br/>• Consent is stored with its version.<br/>• Withdrawal is logged. |
| REQ-042 | **Custody restrictions enforced**<br/>As the wakeel, I want restriction flags (no contact, no pickup) enforced everywhere, so that court-ordered limits protect the child. | Must | • A guardian flagged 'no pickup' can't request a pickup or appear on a pass, and the attempt is logged. |
| REQ-048 | **Retention and purge**<br/>As the mudir, I want sensitive data purged when its retention period ends, so that the school keeps only what it needs. | Should | • With a mock clock, an excuse attachment is purged after its retention period, and the purge is logged. |

## NFR Performance

| ID | Story | Priority | Acceptance criteria |
|---|---|---|---|
| REQ-035 | **Zero-tap status**<br/>As a working parent, I want to see on opening the app whether anything needs me, across all my children, so that I get peace of mind in seconds. | Must | • A parent of 3 children in 2 schools sees every pending item, or 'All clear', on opening the app.<br/>• Each item opens its action in one tap. |
