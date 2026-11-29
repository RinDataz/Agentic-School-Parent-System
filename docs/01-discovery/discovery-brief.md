# Madrasati Redesign: Discovery Brief

*Stage 1 of 6 · Status: ✅ approved at Gate 1 · 29 Nov 2026*

*This is an independent concept study, not affiliated with or endorsed
by the Saudi Ministry of Education. Madrasati, Noor and Tawakkalna are
referenced only to describe what parents use today. All data in the
prototype will be fictional.*

## Summary: parents don't need more features, they need one place and a formal line to the school

Parents in Saudi public schools already have digital services, but they
are spread across Noor, Madrasati, Tawakkalna, WhatsApp and Telegram
groups, and many routine tasks still end in a school visit. That design
assumes a parent is free during school hours. As more households have
both parents working, that is increasingly a privilege. The school side
has the mirror-image problem: teachers and the murshida (student
counselor) have no formal, recorded way to reach a parent quickly.

**Recommendation for Stage 2:** design a single, Arabic-first parent
mobile app around three jobs:

- **See:** every child's grades, absences (and whether they're excused),
  assignments and school notices on one screen.
- **Act without visiting:** submit absence excuses, book an early-pickup
  appointment, fill school forms and surveys, and accept meeting
  requests.
- **Talk formally:** recorded two-way messages and meeting requests with
  teachers and the murshida, with read receipts that protect both sides.

The most consequential finding comes from the counselor's side. Students
entitled to special care (orphans, children of soldiers deployed at the
border, low-income families) can lose that support simply because a
paper form, carried home by the child, never came back. A digital,
confidential circumstances survey fixes this directly.

## How we learned this

- **Desk research:** official Ministry of Education service pages for
  Noor, Madrasati and Tawakkalna, press coverage of parent complaints,
  and comparable parent apps. Sources are tagged EXT-01 to EXT-09 in the
  research notes.
- **I1, caregiver interview:** an older sibling who acted as caregiver
  for three younger siblings, first-hand.
- **I2, teacher perspective:** a public-school teacher, relayed through
  I1.
- **I3, murshida perspective:** a public-school student counselor,
  relayed through I1.

*Limitation: three perspectives from one household. I2 and I3 are
second-hand. Stage 2 should validate the top findings with two or three
more parents (see Q-01).*

## Who we are designing for

- **The working parent:** both parents employed, one sometimes travels
  for work. Wants peace of mind during the workday and can't visit
  school on short notice. \[I1, I2\]
- **The older parent with many children:** manages four or more children
  across schools. Finds Noor slow and hard to navigate, even with some
  familiarity. \[I1, I3\]
- **The delegated caregiver:** an older sibling or relative who does
  pickups and follow-ups but has no formal authority, so a parent has to
  authorize them. \[I1\]
- **The teacher:** needs to reach a parent early when a problem starts,
  and to be able to prove they did. \[I2\]
- **The murshida:** follows behaviour cases and must identify students
  entitled to special care. \[I3\]

## Today's journey: where each parent task happens now

| Parent task                              | Where it happens today                                 | Pain                                                              | Evidence       |
|------------------------------------------|--------------------------------------------------------|-------------------------------------------------------------------|----------------|
| Check grades                             | Noor                                                   | Slow and hard to manage, even for parents who work in schools     | I1, EXT-01     |
| See absences and whether they're excused | Noor, then a school visit for details                  | Details need an in-person visit                                   | I1             |
| Submit an absence excuse                 | In person or on paper                                  | Requires a visit                                                  | I1             |
| Take a child out early                   | At the school, by appointment                          | Parents don't know how to book one, and caregivers can't          | I1             |
| Assignments and tests                    | Madrasati, with the login retrieved through Tawakkalna | A separate login route and platform                               | EXT-02, EXT-04 |
| School news and announcements            | Telegram, WhatsApp groups, phone calls, visits         | Scattered, informal, easy to miss                                 | I1             |
| School forms and surveys                 | Paper sent home with the child                         | Lost or late. Depends on the child.                               | I1, I3         |
| Teacher raises a concern                 | SMS, calls, WhatsApp                                   | One case took a week to reach a travelling parent, with no record | I2             |
| Murshida requests a meeting              | SMS, calls, WhatsApp                                   | Informal and untracked                                            | I3             |
| Declare a special circumstance           | Paper documents the counselor combs through            | A missed deadline means missed government support                 | I3             |

## Findings

| ID   | Finding                                                                                                                  | Evidence             | Impact                                   |
|------|--------------------------------------------------------------------------------------------------------------------------|----------------------|------------------------------------------|
| F-01 | Parent tasks are split across three or more official platforms and informal chat groups.                                 | EXT-01 to EXT-05, I1 | Effort, missed information               |
| F-02 | Routine actions still require school visits: excuse details, excuses, early pickup.                                      | I1                   | Excludes working parents                 |
| F-03 | There's no formal, recorded school-to-parent channel. Informal contact is slow (up to a week) and protects neither side. | I2                   | Late intervention, accountability risk   |
| F-04 | Paper forms carried by children fail. For special-circumstance students, that means lost entitlements.                   | I3, I1               | Equity: vulnerable students miss support |
| F-05 | The service model assumes a parent who is available during school hours.                                                 | I1, I2               | Working and travelling parents disengage |
| F-06 | Caregivers do the work but can't act without a parent's authorization.                                                   | I1                   | Blocked pickups and follow-ups           |
| F-07 | Older parents and parents of many children struggle most with the current platforms. Children struggle too.              | I1, I3               | Low adoption where it's needed most      |
| F-08 | Parents want verified information from the school, not the child's version.                                              | I1                   | Trust, peace of mind                     |

## Success metrics

| Metric                                                        | Baseline                                                        | Target for the redesign                                            | How we'll measure it                |
|---------------------------------------------------------------|-----------------------------------------------------------------|--------------------------------------------------------------------|-------------------------------------|
| Routine parent tasks doable without a visit                   | Most require a visit (I1)                                       | 8 of the top 10 tasks completable in the app                       | Task coverage in the prototype      |
| Time to check one child's status (grades, absences, homework) | Several apps and logins (measured in the Stage 6 baseline test) | Under 30 seconds from opening the app                              | Timed task test                     |
| Time for the school to reach a parent formally                | Up to 7 days (I2)                                               | Same day, with a read receipt                                      | Prototype flow and audit log        |
| Special-circumstance declarations captured                    | Paper, untracked (I3)                                           | 100% submitted digitally, with deadline reminders                  | Survey flow and completion tracking |
| Ease of use                                                   | Not measured                                                    | SUS score of 80 or more, with 5 testers including one older parent | Usability test in Stage 6           |

## Opportunity themes (input to Stage 2)

1.  One home for all children: today's status at a glance.
2.  Do it from your phone: excuses, early-pickup appointments, forms,
    meeting booking.
3.  Formal messaging with read receipts and an audit trail.
4.  Delegation: a parent grants a caregiver time-limited permission, for
    example to pick up a child today.
5.  Confidential circumstance surveys for the murshida, with reminders.

*Scope note: themes 3 and 5 need a school-side screen (teacher or
murshida console). Gate 2 decides whether the pilot includes a small
school console or stays parent-only.*

## Open questions

- Q-01: How many school visits per term does a typical working parent
  make? Validate with 2–3 more parents.
- Q-02: Who at school may see special-circumstance data? The design must
  follow Saudi PDPL (Personal Data Protection Law) principles of
  need-to-know and consent.
- Q-03: Is the student's own view in scope, or parents and staff only?
- Q-04: Should delegation be verified through Nafath (national single
  sign-on) for both the parent and the caregiver?
- Q-05: Public schools only, or private schools that use Noor as well?

## Gate 1 checklist (approver: project sponsor)

- The problem statement matches your experience.
- Every finding cites its evidence.
- Each metric has a baseline (or a plan to measure one) and a target.
- The open questions are acceptable to carry into Stage 2.
