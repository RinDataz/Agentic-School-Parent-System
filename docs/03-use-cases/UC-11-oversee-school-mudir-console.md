# UC-11 Oversee the school from the mudir console
| | |
|---|---|
| Primary actor | Ms. Nouf (MUD, mudira of Al-Yasmeen Primary School for Girls) |
| Supporting actors | Ms. Latifa (WKL, owner of excuses and pickups); Ms. Hessa (TCH); Ms. Maha (MUR, owner of counseling cases); Umm Saad (GATE); Noura and Khalid (PAR, receive announcements and book slots); Sara (CG); Noor (mock system of record); mock clock and retention job (prototype services) |
| Level | User goal |
| Trigger | Sunday 13 Dec 2026, 10:00. After the morning assembly, Ms. Nouf starts her school week and opens the mudir console. |
| Preconditions | 1. Ms. Nouf is signed in with the MUD role for Al-Yasmeen. 2. Mock data for 412 students, 22 staff and the term so far is loaded. 3. Retention periods are configured (see BR-9). |
| Success guarantee | Ms. Nouf has seen every open exception with its owner and no per-parent metric; her announcement reached only its targets and shows a read rate; staff roles and published slots are up to date, with removed staff refused within 24 hours; she has inspected the tamper-evident audit log, which no other role can view; expired records have been purged or anonymised and each purge is logged. |
| Covers | REQ-017, REQ-029, REQ-030, REQ-031, REQ-034, REQ-048 |

## Stakeholders & interests
- **Ms. Nouf (mudira):** wants to act on what is late or at risk in under 5 minutes each morning, prove the school contacted parents, and keep the school compliant without reading confidential records.
- **Ms. Latifa, Ms. Maha, Ms. Hessa (staff):** want exceptions routed to the right owner and not to be ranked or profiled by individual metrics; want role changes applied promptly so they never hold access they shouldn't.
- **Noura, Khalid (guardians):** want announcements relevant to their child's grade only, bookable visit times, and their own behaviour (read times, response speed) not shown to the principal as a league table.
- **Students and families:** want sensitive data kept no longer than needed and every read of it traceable.
- **Ministry and auditors (future):** want an unalterable record of contacts and sensitive reads.

## Main success scenario
1. Ms. Nouf opens **Exceptions** in the mudir console.
2. The system shows six exception lists, each item with a count, age and owner link, populated from mock data: chronic absentees (3 students with 5 or more unexcused absences this term · owner Ms. Latifa); excuses pending over 1 school day (4 · owner Ms. Latifa); staff replies past their expected time (2 threads · owners Ms. Hessa and one other teacher); overdue counseling cases (1 · "C-2026-0117 · 7 days without update · owner Ms. Maha", no student name or content); forms not returned before the deadline (Class 5/2 trip form · 1 of 25 missing · owner Ms. Hessa); today's pickups (2 approved early pickups · owner Ms. Latifa, gate Umm Saad). No list shows a per-parent figure.
3. Ms. Nouf taps the excuses item and selects **Remind owner**.
4. The system sends Ms. Latifa a task "4 excuses pending over 1 school day" linked to her queue, and logs the reminder.
5. Ms. Nouf opens **Announcements › New**, writes "Mid-year exams for Grade 5 begin Sunday 03 Jan 2027. Timetable attached.", targets **Grade 5** (3 classes, 75 students), and taps **Publish**.
6. The system delivers the announcement to the linked guardians of the 75 Grade 5 students only (Noura and Khalid each receive it for Lama), and shows "Read rate: 0% · 0 of 75 students reached". By 14 Dec 10:00 it shows "Read rate: 64% · 48 of 75 students have at least one guardian who read it", with no per-parent breakdown.
7. Ms. Nouf opens **Staff & roles**, removes the TCH role from account T-0417 (a substitute whose cover ended on 10 Dec 2026), and assigns Ms. Hessa as class teacher of 5/2 for the second term.
8. The system records both role changes in the audit log, ends T-0417's sessions immediately, and refuses any T-0417 request from then on with "Access ended" (no later than 24 hours after the change, REQ-034).
9. Ms. Nouf opens **Visit slots**, publishes six 20-minute slots on Tuesday 15 Dec 2026 from 10:00 to 12:00 for "Meet the mudira", and taps **Publish**.
10. The system makes the six slots bookable in the parent app. Noura books 10:20; the system removes that slot for other parents and shows Ms. Nouf "1 of 6 booked".
11. Ms. Nouf opens **Audit log** and filters "Reads of circumstance, case and attachment records" for 06–13 Dec 2026.
12. The system lists entries such as "08 Dec 2026 08:05 · Ms. Maha · read · Declaration D-2026-0042" and "06 Dec 2026 09:40 · Ms. Maha · read · Case C-2026-0117", each with actor, action, record reference and time, plus a chain status "Integrity verified · 1,284 entries". It shows record references only, never the record content.
13. In prototype demo mode, Ms. Nouf opens **Retention › Mock clock**, advances the clock to 11 Mar 2027 02:00 and runs the nightly retention job.
14. The system deletes the attachment "medical-report.jpg" of Lama's excuse E-2026-0311 (decided 10 Dec 2026, retention 90 days after decision), keeps the excuse record with "Attachment removed – retention period ended", and writes the audit entry "11 Mar 2027 02:00 · Retention job · purged · E-2026-0311 attachment".

## Extensions
- 2a. *No items exist in a list:* the list shows "Nothing needs action" with the time of the last check.
- 2b. *Ms. Nouf opens an exception item:* the system routes her to the owner's item summary (reference, age, owner) and offers **Remind owner** or **Reassign**; it never opens counseling notes or circumstance details.
- 2c. *Ms. Nouf looks for per-parent metrics (e.g. "parent response time" or a ranking of guardians by read speed):* no such view exists; the dashboard offers aggregates and medians only.
- 2d. *Ms. Nouf opens Care overview:* she sees circumstance counts per category with values below 5 shown as "<5" (see UC-09); she cannot open any declaration.
- 5a. *Ms. Nouf targets one class (5/2):* only the guardians of the 25 students in 5/2 receive it.
- 5b. *A guardian has a "no contact" restriction flag:* that guardian is skipped; the student still counts toward the read rate through the other guardian.
- 6a. *Sara (CG, 'view' delegation for Lama):* she does not receive announcements, which are outside the 'view' scope (attendance, timetable and pickups).
- 7a. *Ms. Nouf tries to give Ms. Latifa (WKL) access to counseling cases:* the system refuses with "The wakeel role cannot see counseling details".
- 7b. *Ms. Nouf tries to remove her own MUD role and no other MUD exists:* the system refuses with "A school must keep at least one mudir".
- 8a. *T-0417 tries to open class 5/2 at 13 Dec 2026 10:30:* the system refuses with "Access ended" and logs the refused attempt.
- 9a. *Ms. Nouf publishes a slot that overlaps an existing one:* the system rejects it with "Overlaps 10:00–10:20".
- 10a. *Khalid tries to book the 10:20 slot after Noura:* the slot is no longer offered to him; he sees Noura's booking in Lama's family calendar.
- 11a. *Ms. Latifa, Ms. Maha, Ms. Hessa or Umm Saad open the audit log URL:* the system refuses with "Only the mudir can view the audit log" and logs the refused attempt.
- 11b. *Anyone, including Ms. Nouf, tries to edit or delete an audit entry:* no edit or delete control exists; a direct write to an entry is rejected, and if the stored chain is altered outside the system the integrity check shows "Integrity broken at entry 1,102".
- 11c. *Ms. Nouf filters "School-to-parent contacts":* the log lists each message, meeting request and announcement with sender, recipient guardian, channel and time.
- 13a. *The mock clock is used outside demo mode:* the control is hidden; the real nightly job uses the server clock.
- 14a. *A declaration (D-2026-0042) reaches its retention end (31 Jul 2027, 30 days after the academic year ends):* the system deletes its text and attachment, keeps only an anonymised count entry for school statistics, and logs the purge.
- 14b. *A closed counseling case reaches 1 year after closing:* the system anonymises it (student identity removed, status history kept) and logs the purge.
- 14c. *A record is under an active dispute (REQ-044):* the retention job skips it, logs "Purge deferred – open dispute", and retries nightly.

## Business rules
- BR-1 The audit log records every school-to-parent contact, every read of circumstance, case and attachment records, every delegation, pass issue and scan, and every role change, each with actor and time (REQ-017).
- BR-2 Audit entries are append-only and hash-chained; no role can edit or delete them; only the mudir can view the log (REQ-017).
- BR-3 The exceptions dashboard shows six lists: chronic absentees (prototype default: 5 or more unexcused absences this term), excuses pending over 1 school day, staff replies past their expected time, overdue counseling cases, forms not returned before the deadline, and today's pickups; each item links to its owner role. A seventh card lists disputes unanswered after 3 school days (D-07, DEC-50). A parent message is past its expected time when it has no staff reply by the expected reply time shown to the parent (DEC-49) (REQ-029).
- BR-4 No dashboard shows a per-parent metric; parent-related figures are aggregates or medians only (REQ-029).
- BR-5 Announcements target the whole school, a grade or a class; the read rate counts a student as reached when at least one linked guardian has read it (REQ-030).
- BR-6 Only the mudir manages staff roles. The mudir publishes school visit slots and slots for any host; every other staff member publishes her own slots only. A published slot becomes bookable in the parent app and a booked slot is offered to no one else (REQ-031, DEC-28).
- BR-7 Role-based access: parents see only their own children; caregivers only their delegated scope; teachers only their classes; the gate only pass data; the wakeel no counseling details; the mudir no circumstance details (REQ-034).
- BR-8 Staff access ends within 24 hours of a role change; the prototype ends it immediately (REQ-034).
- BR-9 Retention periods (prototype defaults, to be confirmed against PDPL guidance): excuse attachments 90 days after decision; pickup passes 30 days after their window; declarations 30 days after the academic year ends; counseling cases 1 year after closing; messages 2 years; form responses and uploads 90 days after the form closes (DEC-58); audit log entries 2 years (DEC-54). The mudir may shorten a period but not lengthen it beyond the default (DEC-57). At the end of the period the record is deleted or anonymised and the purge is logged (REQ-048).

## UI notes for design (Stage 4)
- Mudir console: **Exceptions** home with six cards (count, oldest age, owner avatar) and an empty state "Nothing needs action"; the overdue-cases card shows references and owners only.
- Mudir console: **Announcements** composer (target picker school / grade / class with student counts) and a sent list with read-rate bars.
- Mudir console: **Staff & roles** table (role chips, assigned classes, "access ends" status) and **Visit slots** calendar with bookable/booked states.
- Mudir console: **Audit log** with filters (event type, actor, date range), an integrity badge (verified / broken) and no edit affordances; a refusal screen for non-mudir roles.
- Prototype only: **Retention › Mock clock** panel clearly marked "Demo mode", showing the simulated date, the next items due, and the purge log.
- RTL: card grid flows right-to-left; numbers in read rates and counts use Western Arabic digits by default with an Eastern Arabic option; date-range pickers mirror.
