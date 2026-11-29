# UC-08 Raise a concern and manage a counseling case
| | |
|---|---|
| Primary actor | Ms. Hessa (TCH, Grade 5 teacher, Al-Yasmeen Primary School for Girls) |
| Supporting actors | Ms. Maha (MUR, murshida); Noura (PAR, primary guardian of Lama); Khalid (PAR, co-guardian); deputy murshida account MUR-0219 (time-limited cover); Ms. Latifa (WKL, no counseling access); Noor (mock system of record for attendance and grades) |
| Level | User goal |
| Trigger | While recording period attendance and grades in the teacher console, Ms. Hessa sees a pattern in a student's record and decides the murshida should follow it up. |
| Preconditions | 1. Ms. Hessa is signed in with the TCH role and is assigned to class 5/2, where Lama is enrolled. 2. Ms. Maha is the active MUR for Al-Yasmeen. 3. Noura and Khalid are both linked as guardians of Lama with no restriction flag. 4. The Noor mock is reachable. |
| Success guarantee | Period attendance and the quiz grade are recorded and synced to Noor; a case exists in Ms. Maha's console with a time-stamped status history; Noura and Khalid see each shared update in Lama's child thread; Ms. Hessa sees the case status only; every read of the case record is in the audit log. |
| Covers | REQ-025, REQ-026, REQ-027, REQ-028, REQ-047 |

## Stakeholders & interests
- **Ms. Hessa (teacher):** wants to record period 1 attendance and grades once, raise a concern in under 1 minute from the student row, and be able to show she raised it, without carrying the case herself.
- **Ms. Maha (murshida):** wants every concern in one queue with a priority, a clear status, overdue warnings for a case load of 400+ students, and cover when she is absent.
- **Noura and Khalid (guardians):** want verified information from the school about Lama, early, in writing, and in the same child thread whether they are at work or travelling.
- **Lama (student, not a user):** her counseling notes must stay with the murshida; classmates and other teachers must not learn of the case.
- **Ms. Latifa (wakeel):** needs attendance to be accurate for excuses, but has no need to see counseling details.
- **Ms. Nouf (mudira):** wants overdue cases surfaced as exceptions (see UC-11), not to read notes.

## Main success scenario
1. Sunday 6 Dec 2026, 07:15. Ms. Hessa opens **Class 5/2 · Period 1 · Mathematics** in the teacher console and marks 24 students present and Lama absent.
2. The system saves the register, sends it to the Noor mock, and shows "Synced to Noor 07:16". Within 5 minutes Lama's absence for period 1 appears in Noura's and Khalid's apps with the label "Source: Noor · synced 07:16".
3. Ms. Hessa opens **Assessments**, records Lama's quiz "Fractions Quiz 2" as 9/20 with the comment "Struggled with equivalent fractions; please review pages 34–36 at home", and taps **Publish**.
4. The system syncs the grade to Noor and shows it in the parents' grades view for Mathematics with the comment and "Source: Noor · synced 07:22".
5. From Lama's row, Ms. Hessa taps **Raise concern**, selects type **Academic + attendance**, and writes "3 period-1 absences since 22 Nov; quiz scores fell from 17/20 to 9/20."
6. The system creates case **C-2026-0117** with status **Open**, time-stamps it "Opened 06 Dec 2026 07:25 by Ms. Hessa", places it in Ms. Maha's case queue, and shows Ms. Hessa a confirmation with the case number and status only.
7. 09:40. Ms. Maha opens C-2026-0117 in the murshida console.
8. The system shows the concern text, Lama's last 30 days of attendance and grades (each labelled with its Noor source and sync time), and an empty notes area, and writes an audit entry "Case C-2026-0117 read by Ms. Maha 09:40".
9. Ms. Maha sets priority **High**, changes status to **In progress**, and adds a private note "Spoke with Lama; reports difficulty sleeping since father's travel began."
10. The system records "In progress · 06 Dec 2026 09:46 · Ms. Maha" in the status history and starts a 7-day no-update timer for the High-priority case.
11. Ms. Maha writes a parent update "Lama is meeting me weekly on Sundays for support with routine and fractions. Please contact me with any questions." and taps **Share with guardians**.
12. The system posts the update to Lama's child thread under topic "Counseling – Ms. Maha"; Noura and Khalid each receive it and their read times are recorded separately. The private note is not shared.
13. Ms. Hessa opens **My raised concerns**. The system shows "C-2026-0117 · Lama · In progress · last updated 06 Dec 09:46" and no notes or parent updates.
14. Sunday 20 Dec 2026, after two weeks of improved attendance, Ms. Maha changes status to **Monitoring**, then on Sunday 10 Jan 2027 to **Closed** with the outcome "Attendance and quiz scores back to baseline."
15. The system time-stamps each change, notifies the guardians with a shared closing update, and shows Ms. Hessa "Closed · 10 Jan 2027".

## Extensions
- 1a. *Ms. Hessa opens the register for class 5/3, which she does not teach:* the system shows "You are not assigned to this class" and opens no student data (REQ-034 related).
- 2a. *The Noor mock is unreachable:* the system stores the register locally, shows "Not yet synced – retrying", retries every 2 minutes, and does not show the absence to parents until Noor confirms it; after 3 failed retries it alerts Ms. Hessa.
- 2b. *Ms. Hessa corrects Lama to "present" at 07:40:* the system syncs the correction and the parent view changes to present with the new sync time; both versions remain in Noor history.
- 3a. *Ms. Hessa saves the grade without a comment:* the grade publishes with no comment line; the comment is optional.
- 5a. *Ms. Hessa leaves the concern description empty:* **Raise concern** stays disabled until the description has at least 20 characters.
- 5b. *An open case for Lama already exists:* the system links Ms. Hessa's new concern to the existing case as an additional concern and shows her that case's status only.
- 7a. *Ms. Maha is on leave 13–17 Dec 2026:* before leaving she assigns deputy cover to account MUR-0219 from 13 Dec 00:00 to 17 Dec 23:59. The system grants MUR-0219 access to her open cases for that window only, logs the grant, and logs every case read by MUR-0219. At 18 Dec 00:00 access ends; an attempt by MUR-0219 to open C-2026-0117 is refused with "Cover period ended".
- 7b. *Ms. Maha tries to assign Ms. Latifa (WKL) as deputy:* the system refuses with "Deputy cover must hold the murshida role"; the wakeel never sees counseling details.
- 9a. *No update is recorded on the High-priority case for 7 days (06 Dec 09:46 to 13 Dec 09:46):* the system flags C-2026-0117 as **Overdue** in Ms. Maha's queue and adds it to the mudir's overdue-cases exception list with owner Ms. Maha and no case content (see UC-11).
- 9b. *Ms. Maha records a referral:* she selects "External – Family counseling centre (fictional: Al-Wafa Centre)", referral date 15 Dec 2026, and later records the outcome "Attended 2 sessions". The system time-stamps the referral and its outcome in the case history; neither is shared with the teacher.
- 11a. *Ms. Maha chooses not to share an update:* the status still changes and is time-stamped; nothing is posted to the guardians.
- 11b. *A guardian has a "no contact" restriction flag:* the system excludes that guardian from the shared update and logs the exclusion.
- 12a. *Sara (CG) holds a "pickup" delegation for Lama:* she does not receive the counseling update; caregivers never see counseling threads.
- 13a. *Ms. Hessa tries to open the case detail URL directly:* the system returns "Case details are restricted to the murshida", shows status only, and logs the attempt.
- 13b. *Ms. Latifa (WKL) or Umm Saad (GATE) searches for Lama:* no case, status or flag is shown to either role.

## Business rules
- BR-1 A concern can be raised only by a teacher assigned to the student's class, and always creates or links to a case in the murshida's console (REQ-025).
- BR-2 The raising teacher sees the case number, status and last-update time only; never notes, referrals or parent updates (REQ-025).
- BR-3 Case statuses are Open, In progress, Monitoring, Closed; every change stores actor, date and time to the minute and cannot be edited afterward (REQ-026).
- BR-4 Only text explicitly marked **Share with guardians** reaches the parents, posted in the child thread to every linked guardian without a restriction flag (REQ-026).
- BR-5 Period attendance entered by a teacher is a pilot-only feature; Noor remains the official record and parents see an absence only after Noor confirms it (REQ-027).
- BR-6 A published grade is visible to the parents with its optional comment; the comment is limited to 300 characters (REQ-028).
- BR-7 Case priority is Low, Normal or High; a High-priority case with no recorded update for 7 calendar days is flagged Overdue (REQ-047). Thresholds for Normal (14 days) and Low (30 days) are kept as configurable prototype defaults (DEC-87).
- BR-8 Deputy cover is granted to a holder of the murshida role only, for a stated start and end time, and ends automatically at the end time (REQ-047).
- BR-9 Referrals store destination, date and outcome and are visible only to the murshida and any active deputy (REQ-047).

## UI notes for design (Stage 4)
- Teacher console: **Class register** (period picker, one row per student, present/absent toggle, sync status chip "Synced to Noor HH:MM" / "Not yet synced") and **Assessments** (score entry, optional comment, Publish).
- Teacher console: **Raise concern** sheet from the student row, and a **My raised concerns** list showing status badges only (Open, In progress, Monitoring, Closed).
- Murshida console: **Case queue** sorted by priority then days since last update, with an Overdue badge; **Case detail** with three clearly separated zones: private notes, referrals, and "Shared with guardians" updates (distinct colour and lock icon on private zones).
- Murshida console: **Deputy cover** dialog with role-filtered staff picker, start and end date-time, and a visible countdown to expiry.
- Parent app: counseling updates appear in the child thread under their own topic; no notes or priority are ever shown.
- RTL: status history timeline runs right-to-left in Arabic; dates use the Gregorian format "06 Dec 2026" with an option for Hijri; scores keep "9/20" order in both directions.
