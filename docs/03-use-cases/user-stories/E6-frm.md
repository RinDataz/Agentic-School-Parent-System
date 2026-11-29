# E6 · Forms & Surveys: User Story Specification

## Document Metadata

| Field | Value |
|---|---|
| Target release | Pilot |
| Epic | **Forms & Surveys** (E6) |
| Document status | Reviewed · decisions DEC-26–DEC-91 applied |
| Product Owner | Rinad Almjishai |
| Product Reviewer | Review Board |
| Product Designer | — |

## Purpose

Defines how school staff create, approve, publish and track digital forms and surveys, and how guardians complete them in the parent app. It is written for the design, engineering and test teams building the staff console form builder, the approvals queue, the form tracker and the parent form screen.

## Rationale

Paper slips carried by children are lost, and for special-circumstance students that means lost entitlements (F-04). Operations reviewers asked that wide forms be vetted before they reach families (OPS-08), and privacy reviewers asked that file uploads are requested only with a stated reason (PRV-06). Forms therefore publish instantly for one class, need wakeel or mudir approval when wider, and give staff a live X-of-Y tracker with rate-limited reminders (D-19) instead of manual chasing.

## Personas

- Teacher (Ms. Hessa)
- Murshida (Ms. Maha)
- Mudira (Ms. Nouf)
- Wakeela shuoon al-tullab (Ms. Latifa)
- Parent / guardian (Noura, Khalid)
- Caregiver (Sara)

---

# User Stories

| User Story ID | Story | Priority | Requirements | Use cases |
|---|---|---|---|---|
| FRM-CREATE-01 | Create and publish a school form | Must | REQ-019 | UC-10 |
| FRM-FILL-01 | Complete a school form | Must | REQ-020 | UC-10 |
| FRM-TRACK-01 | Track completion and send reminders | Should | REQ-021 | UC-10 |

---

## Create and publish a school form

**User Story**  
As a teacher, murshida or mudir, I can build a form with a deadline and a target class, grade or school, and have wide forms approved before they go out, so that I collect information digitally without flooding families with unvetted requests.

**Description**  
Staff with the TCH, MUR or MUD role open Forms › New form, add fields of type short text, choice, yes/no, date or file upload, mark each field required or optional, choose a target and set a deadline. The target picker is limited by role: a teacher sees only her own classes; the murshida and the mudir may choose any class, grade or the whole school. The builder shows a live note "Publishes immediately" for a single-class target and "Needs approval by the wakeel or mudir" for anything wider. A file-upload field cannot be published without a stated purpose, which parents see beside the field; uploads follow D-06 (PDF, JPG or PNG, up to 5 MB).

A single-class form publishes on Publish with status Open and sends an Action notification to every unrestricted linked guardian of the targeted students. A form reaching more than one class gets status Pending approval, notifies no parent, and appears in the approvals queue of the wakeela and the mudira, showing a preview and the target size (e.g. "75 students, 3 classes"). The approver either approves (the form opens and parents are notified) or rejects with a mandatory reason (the form returns to the creator as Rejected). A creator can never approve her own form, except the mudir, whose own wide form publishes on her confirmation with the approval logged under her name. Caregivers never receive forms (D-20). Once published, a form's fields are locked; the creator may extend the deadline once by up to 7 days (DEC-79). There is no cap on open forms per family in the pilot; multi-class forms already need approval, and the volume is reviewed after the pilot (DEC-80).

**Roles**  
Teacher, Murshida, Mudir, Wakeel shuoon al-tullab (approver only)

**Preconditions**

- The creator is signed in with the TCH, MUR or MUD role at Al-Yasmeen Primary School for Girls.
- A teacher creator is assigned to at least one class (e.g. Ms. Hessa to 5/2, 25 students).
- Each targeted student has at least one linked guardian.
- At least one active WKL or MUD account exists to approve multi-class forms.

**Steps**

1. Teacher opens Forms › New form and enters the title "Science museum trip – permission (5/2)".
2. System shows the field-type picker (short text, choice, yes/no, date, file upload) and a target picker listing only the teacher's own classes.
3. Teacher adds a required yes/no field, a required choice field (School bus / Guardian pickup at 13:30) and an optional short-text field (max 200 characters), selects target Class 5/2 and deadline Thu 10 Dec 2026 12:00.
4. System validates the fields and deadline and shows the note "Publishes immediately".
5. Teacher taps Publish.
6. System sets status Open, records the publish time, sends an Action notification to the unrestricted guardians of all 25 students in 5/2 and shows the tracker "0 of 25 submitted". For a multi-class target, System instead sets Pending approval, notifies no parent and adds the form to the wakeela's and mudira's approvals queues.
7. Approver opens the form in Approvals and taps Approve, or Reject with a reason.
8. System opens and notifies the targeted guardians on approval, or returns the form to its creator as Rejected with the reason; every approval decision is logged with approver and time.

**Post Conditions**

- A single-class form is Open and its targeted guardians have an Action notification and an inbox card sorted by deadline.
- A multi-class form is Pending approval, Open (after approval) or Rejected (with reason), and no parent was notified before approval.
- The approval or rejection is recorded with approver, time and reason.

**Acceptance Criteria**

- AC-H1: A teacher's form targeting one of her own classes publishes immediately on Publish with status "Open" and notifies the guardians of every student in that class. (REQ-019)
- AC-H2: A form targeting a grade or the whole school stays "Pending approval" after Publish and no parent is notified until a wakeel or mudir approves it; on approval its status becomes "Open" and only the guardians of the targeted students (e.g. 75 for Grade 5) are notified. (REQ-019)
- AC-H3: A form created by the mudira for the whole school publishes on her confirmation, and the approval is logged under her name.
- AC-H4: Once a form is Open its fields are locked; the creator can move the deadline later once, by up to 7 days, with no new approval; the new deadline shows on every guardian's card and the change is logged; moving it earlier is refused with "The deadline can only be extended".
- AC-U1: A teacher's target picker lists only her assigned classes; a direct API request targeting another class (e.g. 5/3) is refused with "You can target only your own classes".
- AC-U2: With a file-upload field that has no purpose, Publish is disabled with "State why you need this file"; once a purpose is entered, Publish is enabled and parents see the purpose beside the field.
- AC-U3: A deadline in the past or before the publish time is rejected with "Deadline must be after now".
- AC-U4: Rejecting without a reason is blocked and the form stays "Pending approval"; rejecting with a reason returns it to the creator as "Rejected" with that reason, and no parent is notified.
- AC-U5: The murshida cannot approve her own school-wide survey: the Approve action is not offered to her for that form, and it waits for the wakeela or mudira.
- AC-U6: If the deadline passes while a form is still "Pending approval", it becomes "Expired – not approved", it can no longer be approved, and the creator is notified.

**User Story ID:** FRM-CREATE-01  
**Priority:** Must · **Requirements:** REQ-019 · **Use cases:** UC-10

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Form title | Text, max 120 characters | Yes |
| Form ID | System reference | Read-only |
| Field label / question | Text, max 200 characters | Yes (per field) |
| Field type | Enum: Short text / Choice / Yes-no / Date / File upload | Yes (per field) |
| Required toggle | Boolean | Yes (per field, default Off) |
| Choice options | List of text, 2–10 options | Conditional (when type is Choice) |
| Short-text maximum length | Integer, 1–500 characters | Conditional (when type is Short text; default 200) |
| Upload purpose | Text, max 200 characters, shown to parents | Conditional (when type is File upload) |
| Target type | Enum: Class / Grade / School (teacher: own classes only) | Yes |
| Target value | Class or grade picker, with student count | Conditional (when target type is Class or Grade) |
| Deadline | Date-time, after publish time | Yes |
| Publish note | Enum: "Publishes immediately" / "Needs approval by the wakeel or mudir" | Read-only |
| Form status | Enum: Draft / Pending approval / Open / Rejected / Expired – not approved / Closed | Read-only |
| Created by | Staff name and role | Read-only |
| Target size | Text, e.g. "75 students, 3 classes" | Read-only |
| Approval decision | Enum: Approved / Rejected | Conditional (approver, on decision) |
| Rejection reason | Text, max 300 characters | Conditional (when Rejected) |
| Approved / rejected by and at | Staff name, date-time | Read-only |

**Open Questions**

—

**Data Gaps**

- DG-1: Source of class rosters and guardian links per class. Working assumption: a mock Noor roster export per class with student IDs, linked guardian IDs and class codes.

---

## Complete a school form

**User Story**  
As a parent, I can open a school form from my child's inbox, answer it and submit it before the deadline, so that nothing depends on a paper slip my child might lose.

**Description**  
An Open form appears as a card in the targeted child's home inbox, sorted by deadline, with an Action notification. The form screen shows the child, the creator, the deadline with weekday ("الخميس 10 ديسمبر" / Thursday 10 Dec), each question with its required marker, and, for upload fields, the stated purpose. Submit validates required answers and stores one response per student. After submission every linked guardian of that student sees "Submitted" with who and when; a co-guardian sees the answers read-only and is not asked to answer again. A guardian can edit the response until the deadline; the response time updates and the completion count does not change.

After the deadline the form shows "Closed – deadline passed" and has no Submit control. Caregivers never see forms (D-20). A guardian with a "no contact" restriction flag receives neither the form nor reminders, while the other guardian does. If both guardians submit at almost the same moment, the first submission wins and the second is refused with "Already submitted by Noura" (DEC-81).

**Roles**  
Parent / guardian

**Preconditions**

- The guardian is signed in and linked to a student in the form's target (e.g. Noura for Lama, 5/2).
- The form is Open (published or approved) and its deadline has not passed.
- The guardian has no "no contact" restriction flag for that student.

**Steps**

1. Parent taps the form card "Science museum trip – permission (5/2)" in Lama's home inbox.
2. System shows the form with the child's name, creator, deadline, questions, required markers and any upload purposes.
3. Parent answers "Yes", "Guardian pickup at 13:30" and "No allergies" and taps Submit.
4. System validates required answers and uploads, stores the response for Lama, and shows "Submitted · 06 Dec 2026 20:31". System marks the inbox item done for every linked guardian, showing the co-guardian "Submitted by Noura · 06 Dec 2026 20:31", and updates the staff tracker within 1 minute.
5. Before the deadline, Parent taps Edit response, changes an answer and resubmits.
6. System keeps status "Submitted" with the new time and does not change the completion count.

**Post Conditions**

- Exactly one response per student is stored and counts toward completion.
- All linked guardians see the Submitted state with who and when.

**Acceptance Criteria**

- AC-H1: After Noura submits, she sees "Submitted · <date> <time>" and Lama's form counts toward the school's completion count. (REQ-020)
- AC-H2: Khalid, opening the same form afterwards, sees Noura's answers read-only with "Submitted by Noura · 06 Dec 2026 20:31" and no Submit button; if he submits within seconds after Noura, his submission is refused with "Already submitted by Noura" and her answers are shown, which he can then change with "Edit response".
- AC-H3: Editing and resubmitting before the deadline keeps "Submitted" with the new time, and the tracker count does not change.
- AC-H4: An upload field shows its stated purpose beside it and accepts a PDF, JPG or PNG up to 5 MB.
- AC-U1: Tapping Submit with required questions empty shows "Answer the 2 required questions" (count matches the empty required fields) and highlights them; nothing is stored.
- AC-U2: Opening the form after its deadline shows "Closed – deadline passed" with no Submit or Edit response control; an API submission after the deadline is rejected.
- AC-U3: An upload larger than 5 MB or of another file type is rejected with "Attach a PDF, JPG or PNG up to 5 MB".
- AC-U4: Sara (caregiver, any delegation scope) does not see the form or its notification in Lama's items, and a direct request is refused with "Outside your delegated access".
- AC-U5: A guardian with a "no contact" restriction flag receives neither the form nor its reminders, while the other unrestricted guardian of that student does.
- AC-U6: Short-text answers longer than the field maximum (e.g. 200 characters) cannot be entered, and the remaining-character count is shown.

**User Story ID:** FRM-FILL-01  
**Priority:** Must · **Requirements:** REQ-020 · **Use cases:** UC-10

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Child name and class | Text, e.g. "Lama · 5/2" | Read-only |
| Form title | Text | Read-only |
| Created by | Staff name and role | Read-only |
| Deadline | Date-time with weekday name | Read-only |
| Answer – short text | Text, up to the field maximum | Conditional (when field is required) |
| Answer – choice | One of the field's options | Conditional (when field is required) |
| Answer – yes/no | Boolean | Conditional (when field is required) |
| Answer – date | Date | Conditional (when field is required) |
| Answer – file | PDF / JPG / PNG, max 5 MB | Conditional (when field is required) |
| Upload purpose | Text set by the creator | Read-only |
| Form state | Enum: Open / Submitted / Closed – deadline passed | Read-only |
| Submitted by and at | Guardian name, date-time | Read-only |

**Open Questions**

—

**Data Gaps**

—

---

## Track completion and send reminders

**User Story**  
As the staff member who created a form, I can see a live completion rate and the students whose guardians haven't responded, and remind only them with one tap, so that I reach full completion without chasing every family.

**Description**  
The form tracker shows completion as "X of Y submitted (Z%)" where Y is the number of targeted students (a student with a restricted guardian still counts in Y through the other guardian), an answer summary per question (e.g. Yes 17, No 1), and the list of non-responding students with their unrestricted guardians' names. The list updates within 1 minute of a submission. Remind non-responders sends one Action notification to the unrestricted guardians of the non-responding students only, logs "Reminder sent to N · date time · staff name", and is then disabled for 24 hours (D-19) with the next available time shown. When every student has responded the button is hidden and the tracker shows "Y of Y · complete". At the deadline the form closes, the final rate is frozen, and any non-returned forms appear as an exception for the creator and on the mudir's exceptions dashboard (MUD-DASH-01).

The tracker is visible to the form's creator, and to the approving wakeel or the mudir for forms they approved. No per-guardian response time or read speed is shown. Responses cannot be exported in the pilot, so no copy leaves the retention controls (DEC-53).

**Roles**  
Teacher, Murshida, Mudir

**Preconditions**

- The form is Open or Closed.
- The viewer is the form's creator, or the mudir, or the wakeel who approved it.

**Steps**

1. Teacher opens Forms › Science museum trip – permission (5/2) › Tracker.
2. System shows "18 of 25 submitted (72%)", the answer summary and the 7 non-responding students with their guardians' names.
3. Teacher taps Remind non-responders.
4. System sends one reminder to the unrestricted guardians of the 7 non-responding students only, logs "Reminder sent to 7 · 08 Dec 2026 08:01 · Ms. Hessa" and disables the button with "Next reminder available 09 Dec 08:01".
5. At the deadline (10 Dec 2026 12:00), System closes the form and shows the final rate, e.g. "24 of 25 submitted". System lists the non-returned form as an exception for the creator and on the mudir's dashboard with the creator as owner.

**Post Conditions**

- Reminders reached only non-responders and are logged.
- After the deadline the final completion is fixed and non-returns are exceptions.

**Acceptance Criteria**

- AC-H1: With 18 of 25 students submitted, the tracker shows "18 of 25 submitted (72%)" and lists exactly the 7 non-responding students. (REQ-021)
- AC-H2: Tapping Remind non-responders notifies only the guardians of the 7 non-responding students; Noura, whose child has submitted, receives no reminder. (REQ-021)
- AC-H3: A new submission moves that student off the non-responder list and increases X within 1 minute.
- AC-H4: When all 25 have submitted, the reminder button is hidden and the tracker shows "25 of 25 · complete".
- AC-H5: At the deadline the form closes, shows the final rate, and each non-returned student's form appears under "Forms not returned before deadline" on the mudir dashboard with the creator as owner; after the form closes, Remind non-responders is not shown.
- AC-U1: Within 24 hours of the last reminder the button is disabled with "Next reminder available 09 Dec 08:01"; a direct API request is refused.
- AC-U2: A guardian with a "no contact" restriction flag receives no reminder, while the student remains in Y and on the non-responder list.
- AC-U3: A teacher who did not create or approve the form opening its tracker URL is refused with "You can view only forms you created".
- AC-U4: A form in "Pending approval" shows no tracker and no reminder action, only its approval status.
- AC-U5: The tracker offers no export, download or print of responses; answers can be read only in the console, and a direct export request is refused with "Exports are not available in the pilot".

**User Story ID:** FRM-TRACK-01  
**Priority:** Should · **Requirements:** REQ-021 · **Use cases:** UC-10

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Completion | Text "X of Y submitted (Z%)" with progress ring | Read-only |
| Answer summary | Counts per option per question; short-text answers listed per student | Read-only |
| Non-responder list | Student name, class, unrestricted guardian names | Read-only |
| Last reminder | Text "Reminder sent to N · date time · staff name" | Read-only |
| Next reminder available at | Date-time (last reminder + 24 h) | Read-only |
| Form status | Enum: Open / Closed | Read-only |
| Final completion | Text, frozen at the deadline | Read-only (after close) |

**Open Questions**

—

**Data Gaps**

—

---

# Cross-Service Dependencies

- FAM-GUARD-01: guardian links and restriction flags decide who receives forms and reminders.
- FAM-DELEG-01: caregiver scopes exclude forms (D-20).
- OVR-HOME-01: the form card appears in the child's home inbox sorted by deadline.
- MSG-NOTIF-01: forms and reminders are Action-tier notifications.
- MUD-DASH-01: non-returned forms after the deadline feed the "Forms not returned before deadline" list.
- MUD-ADMIN-01: role and class assignments decide each creator's allowed targets and who can approve.
- MUD-RET-01: form uploads follow the attachment retention rules.
