# E7 · Special Circumstances: User Story Specification

## Document Metadata

| Field | Value |
|---|---|
| Target release | Pilot |
| Epic | **Special Circumstances** (E7) |
| Document status | Reviewed · decisions DEC-26–DEC-91 applied |
| Product Owner | Rinad Almjishai |
| Product Reviewer | Review Board |
| Product Designer | — |

## Purpose

Defines the confidential special-circumstances declaration: how a guardian declares a circumstance with an explicit, withdrawable consent, and how the murshida verifies it, records support and decides whether a teacher gets a 'needs care' flag, while every other role sees nothing or only protected counts. It is written for design, engineering and test, and for the privacy review.

## Rationale

Paper declarations carried by children fail, and vulnerable students lose entitlements as a result (F-04). The Gate 2 privacy review (PRV-01) found no consent or notice, identifiable small counts in the mudir's view, and a stigmatising teacher flag. The fix is a dedicated flow separate from general forms, with a purpose notice and withdrawable consent, details restricted to the murshida, counts below 5 hidden with complementary suppression (D-18), and a teacher flag only when the murshida enables it, never with the reason. Whether this data is 'sensitive' under PDPL is still open (V-04).

## Personas

- Parent / guardian (Noura, Khalid)
- Murshida (Ms. Maha)
- Deputy murshida (account MUR-0219, during cover)
- Teacher (Ms. Hessa)
- Mudira (Ms. Nouf)
- Wakeela shuoon al-tullab (Ms. Latifa)
- Caregiver (Sara)
- Gate attendant (Umm Saad)

---

# User Stories

| User Story ID | Story | Priority | Requirements | Use cases |
|---|---|---|---|---|
| CIR-DECLARE-01 | Declare a special circumstance | Must | REQ-022 | UC-09 |
| CIR-REVIEW-01 | Review and verify declarations as the murshida | Must | REQ-023, REQ-024 | UC-09 |

---

## Declare a special circumstance

**User Story**  
As a parent, I can declare my child's special circumstance confidentially, after reading who will see it and giving consent I can withdraw, so that my child receives the support she is entitled to without teachers or other parents learning our situation.

**Description**  
The declaration has its own entry point in the child profile ("Lama · Confidential declaration", lock icon) and is never built as or listed among general forms. Before any field, the screen shows the purpose notice (version CIR-1.0): only the murshida will see it, it is used to identify entitlement to school support, it is kept until 30 days after the end of the academic year (D-22), and consent can be withdrawn at any time. The guardian chooses a category (including "Other", which needs a description, DEC-83), writes a short description and may attach a supporting document in a field labelled with its purpose. Submit stays disabled until the consent box is ticked; consent is stored with guardian, time and notice version. On submit the declaration gets a reference (e.g. D-2026-0042), status Submitted, and appears only in the murshida's console.

The guardian follows the status (Submitted, Needs information, Verified, Withdrawn); on Needs information she sees the murshida's request and can update and resubmit. The co-guardian sees only that a declaration exists, who submitted it, when and its status, never its content, and cannot withdraw it (D-17). The submitting guardian can withdraw consent at any time: processing stops, any 'needs care' flag is removed, the murshida is notified, the declaration leaves the mudir's counts and the withdrawal is logged. Declarations can be submitted at any time of the year: the murshida's declaration window is a campaign that sends the notification and one reminder, not a deadline (DEC-82). The co-guardian may submit a declaration of his own for the same child, which the first guardian then sees as existence and status only (DEC-84). Circumstance data is handled as sensitive personal data (DEC-55).

**Roles**  
Parent / guardian

**Preconditions**

- The guardian is signed in through the simulated national sign-on and has accepted the general privacy notice (REQ-041).
- The guardian is linked to the child with no restriction flag.
- The declaration entry is available all year; in this scenario the murshida's campaign (01 Dec to 17 Dec 2026) sent guardians the Action notification "Confidential declaration: campaign until 17 Dec".

**Steps**

1. Parent taps the notification and opens Lama · Confidential declaration.
2. System shows the purpose notice CIR-1.0 expanded above the fields, then the category, description and attachment fields, with Submit disabled.
3. Parent selects "Parent working away from home for extended periods", writes the description and attaches "employer-letter.pdf" (210 KB).
4. System validates the attachment and shows the consent checkbox "I agree that the murshida may process this information for the stated purpose. I can withdraw at any time."
5. Parent ticks the consent box and taps Submit.
6. System stores declaration D-2026-0042 with status Submitted, records consent "Noura · 07 Dec 2026 20:14 · notice CIR-1.0", places it in the murshida's Declarations queue only and shows "Submitted · only the murshida can see this".
7. Later, Parent taps Withdraw consent and confirms on the sheet explaining what stops.
8. System sets status Withdrawn, blocks further processing, removes any 'needs care' flag, notifies the murshida "Consent withdrawn for D-2026-0042", excludes the declaration from the mudir's counts and logs "Consent withdrawn by Noura · 05 Jan 2027 18:30".

**Post Conditions**

- The declaration and its consent record exist and are visible in detail only to the murshida (and an active deputy murshida).
- The co-guardian sees existence and status only.
- After withdrawal no new processing is possible and the remaining record waits for the retention job (MUD-RET-01).

**Acceptance Criteria**

- AC-H1: The purpose notice version "CIR-1.0" is shown before the fields, and the declaration screen is not listed in, nor reachable from, any form list. (REQ-022)
- AC-H2: Submitting with consent ticked stores "D-2026-0042" with status "Submitted", stores consent as "Noura · 07 Dec 2026 20:14 · notice CIR-1.0", and the declaration appears in the murshida's Declarations queue and in no other staff console. (REQ-022)
- AC-H3: Withdrawing consent sets status "Withdrawn", prevents the murshida from adding support entries, removes the teacher's 'needs care' marker and writes "Consent withdrawn by Noura · <date> <time>" to the audit log. (REQ-022)
- AC-H4: When the murshida marks the declaration "Needs information", the guardian sees the request text, can replace the attachment or edit the description, and resubmit; the status returns to "Submitted".
- AC-H5: Khalid sees "Confidential declaration submitted by Noura · 07 Dec 2026 · Verified" on Lama's profile, with no category, text or attachment and no withdraw control; he can submit his own declaration for Lama, which Noura then sees as existence and status only.
- AC-H6: On 10 Mar 2027, outside the campaign, Noura can open the declaration and submit it; it reaches the murshida's Declarations queue as usual. (REQ-022)
- AC-U1: Without consent ticked, Submit is disabled; an API request without consent is rejected with "Consent required" and nothing is stored. (REQ-022)
- AC-U2: An attachment over 5 MB or not PDF, JPG or PNG (e.g. a 12 MB file) is rejected with "Attach a PDF, JPG or PNG up to 5 MB".
- AC-U3: Submitting without a category is blocked with "Choose a category"; choosing "Other" with an empty description is blocked with "Describe the circumstance".
- AC-U4: Sara (caregiver), Ms. Latifa (wakeel) and Umm Saad (gate) see no declaration entry, status or flag for Lama.

**User Story ID:** CIR-DECLARE-01  
**Priority:** Must · **Requirements:** REQ-022 · **Use cases:** UC-09

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Child | Text, e.g. "Lama · 5/2" | Read-only |
| Purpose notice | Versioned text (e.g. CIR-1.0): who sees it, purpose, retention, how to withdraw; Arabic-first with English toggle | Read-only |
| Window closes | Date of the current campaign end (information only; submission stays open) | Read-only |
| Category | Enum: Orphan / Parent deployed at the border / Low income / Parent working away from home for extended periods / Other | Yes |
| Description | Text, max 500 characters | Conditional (required when category is Other) |
| Supporting document | PDF / JPG / PNG, max 5 MB, labelled "Purpose: confirms the circumstance for support eligibility" | No |
| Consent checkbox | Boolean, must be true to submit | Yes |
| Consent record | Guardian name, date-time, notice version | Read-only |
| Declaration reference | Text, format D-YYYY-NNNN | Read-only |
| Status | Enum: Submitted / Needs information / Verified / Withdrawn | Read-only |
| Murshida's information request | Text | Read-only (when Needs information) |
| Co-guardian summary | Text: submitted by, date, status only | Read-only |
| Withdrawal record | Guardian name, date-time | Read-only |

**Open Questions**

- Q1: Resolved as assumption → DEC-55 (verify V-04): circumstance data is treated as sensitive personal data, with explicit consent, murshida-only access and D-22 retention.

**Data Gaps**

- DG-1: Whether official circumstance data already exists in Noor. Working assumption: none is used in the pilot; declarations stand alone and nothing is pre-filled.

---

## Review and verify declarations as the murshida

**User Story**  
As the murshida, I can review declarations, verify them, record the support provided and choose which teacher, if any, gets a 'needs care' flag, while the mudir sees only protected counts, so that vulnerable students get support without being exposed.

**Description**  
The murshida console has a Declarations queue (filter by status and category), a Declaration detail view and Care flags. Opening a declaration shows category, description, attachment and consent record, and writes audit entries for the declaration read and each attachment read. The murshida can mark it Verified or Needs information (with a message to the guardian) and add dated support entries; each status change and support entry carries date and her name. Care flags let her enable a 'needs care' flag for a student per named teacher; the flagged teacher sees a small neutral marker beside the student's name with the tooltip "Please contact the murshida for guidance" and never the category, text or documents. Enabling and disabling flags are logged. A flag ends automatically at the end of the term, or when the teacher no longer teaches the student; the murshida can enable it again for the new term (DEC-85). An active deputy murshida (CAS-MANAGE-01, D-16) has the same access during cover only.

The mudir's Care overview shows school-level counts of verified declarations per category, with no names, classes or grades. Any count from 1 to 4 shows "<5"; if exactly one category is suppressed, the next-smallest is also shown as "<5" so the hidden value cannot be derived from the total (D-18). Requests from any non-murshida role for a declaration or the list of declared students are refused and logged.

**Roles**  
Murshida, Deputy murshida (during cover), Teacher, Mudir, Wakeel shuoon al-tullab, Caregiver, Gate attendant

**Preconditions**

- The murshida is signed in with the MUR role at Al-Yasmeen.
- At least one declaration has status Submitted (e.g. D-2026-0042 for Lama).
- Consent for that declaration has not been withdrawn.

**Steps**

1. Murshida opens Declarations and selects D-2026-0042.
2. System shows category, description, attachment and consent record, and writes "Declaration D-2026-0042 read by Ms. Maha 08:05" and, when she opens the file, "Attachment read by Ms. Maha 08:06".
3. Murshida marks it Verified and adds the support entries "08 Dec 2026 – Weekly check-in, Sundays" and "08 Dec 2026 – Place in after-school homework club".
4. System shows "Verified · 08 Dec 2026 08:12 · Ms. Maha" with both dated entries and updates the guardian's status to Verified.
5. Murshida opens Care flags, enables 'needs care' for Lama for Ms. Hessa only and saves.
6. System shows the neutral marker beside Lama in Ms. Hessa's 5/2 lists only, with the tooltip "Please contact the murshida for guidance", and logs the flag change.
7. Mudira opens Care overview.
8. System shows counts per category, e.g. "Low income: 9 · Orphan: 6 · Parent working away: <5 · Parent deployed at the border: <5", with the footnote "Counts below 5 are hidden to protect students".

**Post Conditions**

- The declaration shows its status history and dated support entries.
- Only teachers explicitly flagged by the murshida see a marker, without reason.
- Every read of a declaration or attachment, and every refused attempt, is in the audit log.

**Acceptance Criteria**

- AC-H1: The murshida sees category, description and attachment of D-2026-0042, and the audit log gets one entry for the declaration read and one for the attachment read, each with actor and time. (REQ-023)
- AC-H2: After verification and two support entries, the declaration shows "Verified · 08 Dec 2026 08:12 · Ms. Maha" and lists both support entries each with its date, and the guardian's app shows "Verified". (REQ-024)
- AC-H3: Marking "Needs information" requires a message to the guardian; the status history keeps both entries with dates.
- AC-H4: With the flag enabled for Ms. Hessa only, she sees the marker beside Lama with the tooltip "Please contact the murshida for guidance" and no category, text or attachment; no other teacher sees a marker. (REQ-023)
- AC-H5: Given verified counts Low income 9, Orphan 6, Parent working away 3, Parent deployed at the border 2, the mudir sees "Low income: 9", "Orphan: 6", "Parent working away: <5", "Parent deployed at the border: <5" and no student name, class or grade. (REQ-023)
- AC-H6: When exactly one category is below 5 and the total is shown (e.g. 9, 6, 7, 3), the next-smallest category (6) is also shown as "<5"; a withdrawn declaration is excluded from all counts.
- AC-U1: With no flag enabled, Ms. Hessa sees no marker beside Lama; requesting the declaration URL returns "Restricted to the murshida" and the attempt is logged with her name and time. (REQ-023)
- AC-U2: The mudir requesting the list of declared students or a single declaration is refused with "Circumstance details are restricted to the murshida" and the attempt is logged.
- AC-U3: Disabling the flag for Ms. Hessa removes the marker from her view at the next screen refresh and the change is logged; a flag also ends automatically at the end of the term, or when Ms. Hessa no longer teaches Lama, and that end is logged as "Flag ended: term end" or "Flag ended: teacher reassigned".
- AC-U4: On a Withdrawn declaration the Verify, Needs information, Add support entry and Care flag controls are disabled, and an API attempt is rejected with "Consent withdrawn – processing stopped".

**User Story ID:** CIR-REVIEW-01  
**Priority:** Must · **Requirements:** REQ-023, REQ-024 · **Use cases:** UC-09

**Supporting Documents**

### Data Elements

| Field Name | Type / Allowed Values | Mandatory |
|---|---|---|
| Declaration window start / end | Date pair, set by the murshida | Yes (to open a window) |
| Queue filters | Status, category | No |
| Declaration reference | Text D-YYYY-NNNN | Read-only |
| Student name, class | Text (murshida and active deputy only) | Read-only |
| Category, description, attachment | As submitted (murshida and active deputy only) | Read-only |
| Consent record | Guardian, date-time, notice version | Read-only |
| Status action | Enum: Verified / Needs information | Yes (to change status) |
| Information request message | Text, max 300 characters | Conditional (when Needs information) |
| Status history | List: status, date-time, murshida name | Read-only |
| Support entry date | Date | Yes (per entry) |
| Support entry description | Text, max 200 characters | Yes (per entry) |
| Care flag – teacher picker | Multi-select of the student's current teachers; default none | No |
| Teacher 'needs care' marker | Neutral icon with tooltip "Please contact the murshida for guidance"; no reason | Read-only (flagged teacher only) |
| Care overview count per category | Integer ≥ 5 or "<5" (with D-18 complementary suppression) | Read-only (mudir) |
| Care overview total | Integer or "<5" | Read-only (mudir) |
| Care flag end | Date-time: end of term, teacher reassignment, or murshida disables (logged with reason) | Read-only |

**Open Questions**

- Q1: Resolved as assumption → DEC-61 (verify V-02): configurable counselor title, default "المرشدة الطلابية" / "Student counselor".
- Q2: Resolved as assumption → DEC-55 (verify V-04): threshold 5 with complementary suppression (D-18) stays; the school total is also shown as "<5" when fewer than 5 declarations are verified.

**Data Gaps**

—

---

# Cross-Service Dependencies

- FAM-ONBOARD-01: simulated national sign-on and acceptance of the general privacy notice (REQ-041).
- FAM-GUARD-01: co-guardian visibility of existence and status (D-17) and restriction flags.
- CAS-MANAGE-01: deputy murshida cover grants the same declaration access for the cover period only.
- TCH-ATT-01: the 'needs care' marker appears in the flagged teacher's class lists.
- MUD-AUDIT-01: declaration and attachment reads, flag changes, consent withdrawals and refused attempts are written to the audit log.
- MUD-RET-01: declarations are purged 30 days after the academic year ends, keeping an anonymised count only.
- MSG-THREAD-01: the guardian is directed to Messages to contact the murshida when the window is closed.
