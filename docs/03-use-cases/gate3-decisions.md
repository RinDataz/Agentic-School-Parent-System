# Gate 3: Decisions to Confirm

The use cases cover all 48 requirements with 70 acceptance scenarios. To make every step testable, the writers had to pin down values the requirements left open.
This page lists each one so the sponsor can confirm or change it before design starts. Anything not changed here becomes the design and test default.

## One conflict that needs a decision

**D-01 · Shared threads or addressed messages?** REQ-036 says guardians share message threads. UC-07 also lets staff address a message to one guardian, which is what makes "escalate to the other guardian" (REQ-018) meaningful. The two can't both be the default.

| Option | Effect |
|---|---|
| **A (recommended):** shared by default; only the murshida may address a counseling message to one guardian | Both parents see school messages, which serves working parents and the trust goal. Escalation becomes "re-notify every unrestricted guardian, plus a call task for the wakeel". Counseling keeps its discretion. |
| B: staff choose for every message | More flexible for staff, but one parent can be left out silently. |
| C: always shared | Simplest, but sensitive counseling messages reach both guardians. |

## Working defaults (confirm or change)

| ID | Area | Default | Source |
|---|---|---|---|
| D-02 | School hours | Sun–Thu 07:00–13:00. Escalation timers count only these hours. | UC-07 |
| D-03 | Staff office hours | 07:00–14:00. Messages sent outside them are queued (REQ-046). | UC-07 |
| D-04 | Parent quiet hours | 22:00–06:00. The Info digest goes out daily at 16:00. | UC-07 |
| D-05 | Excuse window | An excuse can be submitted up to 3 school days after the absence. *Verify with V-01 and V-03.* | UC-02, UC-03 |
| D-06 | Attachments | PDF, JPG or PNG, up to 5 MB. Excuse note up to 300 characters, dispute text up to 500. | UC-03, UC-04 |
| D-07 | Who answers disputes | Absence disputes go to the wakeela. Grade disputes go to the grading teacher. Anything unanswered after 3 school days goes to the mudira's exceptions list. | UC-04 |
| D-08 | Delegation | At most 7 days per grant. Invitations expire after 24 hours. | UC-05 |
| D-09 | Pickup lead time | Requested at least 15 minutes ahead. | UC-06 |
| D-10 | Pass security | The QR refreshes every 30 seconds, and the gate rejects any code older than 60 seconds, which is how screenshots are caught. If the gate's cached list is more than 15 minutes old while offline, the handover needs the wakeela's approval by phone. | UC-06 |
| D-11 | Parent urgent messages | Not in the pilot. Parents see the school's phone number for emergencies. | UC-07 |
| D-12 | Meeting slots | Proposed slots are held for 2 school days. | UC-07 |
| D-13 | Noor freshness | A "may be out of date" banner appears if Noor hasn't synced for more than 2 hours. | UC-02 |
| D-14 | Performance | The home screen loads in 3 seconds or less on 4G. | UC-02 |
| D-15 | Case overdue thresholds | High priority 7 days, Normal 14 days, Low 30 days. | UC-08 |
| D-16 | Deputy cover | Only another counselor can cover; the wakeela can't. Cover is time-limited and logged. | UC-08 |
| D-17 | Co-guardian and declarations | The co-guardian sees only that a declaration exists and its status, never its content. | UC-09 |
| D-18 | Small-count protection | If one category is below 5, the next-smallest is hidden too, so it can't be worked out by subtraction. | UC-09, UC-11 |
| D-19 | Form reminders | At most one reminder per form every 24 hours. | UC-10 |
| D-20 | Caregiver scope | Caregivers never see forms, announcements or counseling updates. | UC-10 |
| D-21 | Mudira's overdue-cases list | Shows the case reference and owner only, never the student's name. | UC-11 |
| D-22 | Retention | Excuse attachments: 90 days after the decision. Passes: 30 days. Declarations: 30 days after the school year ends. Cases: 1 year after closing. Messages: 2 years. *Check against PDPL (V-04).* | UC-11 |
| D-23 | Chronic absentee | 5 or more unexcused absences in the term. | UC-11 |
| D-24 | Rejected excuses | No appeal in the pilot, since appeals are deferred. The parent is offered "Message the school" instead. | UC-03, UC-04 |
| D-25 | Corrections | A corrected absence or grade appears after the next Noor sync. | UC-04 |

## Gate 3 checklist (sponsor)
- [ ] D-01 decided
- [ ] Defaults D-02 to D-25 confirmed or changed
- [ ] The use cases read correctly from the parent's, teacher's, wakeela's, murshida's and mudira's point of view

Decisions taken after Gate 3 under the sponsor's delegated authority (DEC-26 onward), and the working assumptions that still need real-world verification, are recorded in [decision-log.md](decision-log.md).
