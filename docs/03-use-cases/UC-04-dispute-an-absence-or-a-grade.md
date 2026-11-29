# UC-04 Dispute an absence or a grade
| | |
|---|---|
| Primary actor | Parent / guardian (PAR): Noura |
| Supporting actors | Wakeela shuoon al-tullab (WKL): Ms. Latifa, Al-Yasmeen (responds to absence disputes); Teacher (TCH): Ms. Hessa, who teaches Lama's class Mathematics and Science (responds to grade disputes and confirms attendance she recorded); Mudira (MUD): Ms. Nouf (receives overdue disputes); Co-guardian (PAR): Khalid; Noor (mocked system of record) |
| Level | User goal |
| Trigger | Noura sees a record she believes is wrong: Lama is shown absent for period 3 on Mon 30 Nov 2026, but Lama says she was at the school's Quran competition rehearsal in the school hall. |
| Preconditions | 1. Noura is signed in and linked to Lama as a guardian (UC-01). 2. The record "Mon 30 Nov · Period 3 · Unexcused · Source: Noor · synced 14:00" is shown in Lama's absence list (UC-02). 3. No dispute is open on this record. |
| Success guarantee | The dispute is recorded with its record, reason and submitter; both guardians see it as "Under review" with a response due date 3 school days later; the responsible staff member answers by that date or the dispute is escalated; both guardians see the outcome "Corrected" or "Upheld" with the staff member's reason; a correction is made in Noor and the displayed figure carries the new sync time. |
| Covers | REQ-044 |

## Stakeholders & interests
- **Noura (working mother):** wants to challenge a wrong record from her phone, without a school visit, and to get a clear answer by a known date.
- **Khalid (co-guardian):** wants to see the dispute and its outcome, and not to file a duplicate.
- **Lama:** wants her record to be accurate; an unfounded absence counts against her attendance.
- **Ms. Latifa (wakeela):** wants disputes in her queue with enough detail to check, and a clear deadline.
- **Ms. Hessa (teacher):** wants grade disputes to come to her in a structured, recorded way rather than through Lama or a chat group, and a fair chance to explain a grade.
- **Ms. Nouf (mudira):** wants to see disputes that pass their deadline, and wants Noor to stay the single record.

## Main success scenario
1. On Mon 30 Nov at 17:05, Noura opens Lama's absence list and taps the record "Mon 30 Nov · Period 3 · Unexcused".
2. The system shows the absence detail with two actions: "Submit excuse" and "I think this is wrong".
3. Noura taps "I think this is wrong".
4. The system opens "Dispute a record" with the record pre-filled and read-only ("Lama · Absence · Mon 30 Nov 2026 · Period 3 · Source: Noor · synced 14:00"), a required field "What is wrong?" (up to 500 characters), an optional attachment (PDF, JPG or PNG, up to 5 MB), and the statement "The school will reply by Thu 3 Dec."
5. Noura types "Lama was at the Quran competition rehearsal in the school hall during period 3, supervised by school staff." and taps "Send dispute".
6. The system records the dispute with Noura as submitter and the time, sets the dispute status "Under review · reply due Thu 3 Dec" on the record for Noura and Khalid, and places the dispute in Ms. Latifa's "Disputes" queue with the deadline. The absence keeps its Noor status until the outcome.
7. On Tue 1 Dec at 09:10, Ms. Latifa opens the dispute and taps "Ask the teacher who recorded it".
8. The system sends the request to Ms. Hessa with the record and the parent's text.
9. Ms. Hessa replies "Confirmed. Lama was released to the rehearsal; I marked her absent by mistake."
10. Ms. Latifa corrects the period-3 attendance in Noor, returns to the dispute, selects the outcome "Corrected" and enters the reason "Lama attended the Quran competition rehearsal with school approval. Attendance corrected in Noor."
11. The system closes the dispute with Ms. Latifa as responder and the time, and notifies Noura and Khalid: "Your dispute about Lama's absence on Mon 30 Nov: Corrected."
12. Noura opens the notification. The system shows "Corrected · Ms. Latifa · Tue 1 Dec 09:40" with the full reason. After the next Noor sync the period-3 absence no longer appears in Lama's list, and "Unexcused absences this term" shows the updated count with "Source: Noor · synced 10:00". Until that sync, the record shows "Corrected · waiting for Noor update".

## Extensions
- **1a. Dispute a grade:** Noura taps "Science 6/10 · Quiz 3 · Source: Noor · synced 14:00" in Lama's grades view, then "I think this is wrong", writes "The marked paper adds up to 8, not 6." and attaches a photo of the paper (1.2 MB). The system routes the dispute to Ms. Hessa, who recorded the grade, with the same 3-school-day deadline; Ms. Latifa is not involved.
- **1b. Grade upheld:** Ms. Hessa selects "Upheld" and must enter a reason: "Question 4 was awarded 0 of 2 marks; the 2 shown on the paper is the question number. The total of 6/10 is correct." The system shows both guardians "Upheld · Ms. Hessa" with the reason in full; the grade stays 6/10.
- **1c. Grade corrected:** Ms. Hessa changes the grade to 8/10 in Noor and selects "Corrected" with a reason. The system shows "Corrected"; the grades view shows "Science 8/10" only after the Noor sync, labelled with the new sync time.
- **1d. Faisal's record:** the dispute goes to the wakeel (absence) or the recording teacher (grade) at Al-Fajr Intermediate School for Boys. Al-Yasmeen staff never see it.
- **1e. The record is a rejected excuse:** Noura wants to dispute the wakeela's rejection of an excuse, not the absence itself. The system does not offer "I think this is wrong" on the excuse decision and shows "Appeals of excuse decisions are not available yet. You can message the school." (excuse appeals are deferred, REQ-N05).
- **3a. A dispute is already open on the record:** Khalid filed one at 16:50. The system shows "Khalid disputed this record on Mon 30 Nov at 16:50 · Under review · reply due Thu 3 Dec" and "View dispute" instead of a new form. One open dispute per record.
- **3b. Sara (caregiver) views Lama's attendance:** the dispute action is not shown; only a linked guardian can dispute. (Related: REQ-002, REQ-034)
- **5a. Text missing:** Noura taps "Send dispute" with an empty "What is wrong?". The system keeps the form, moves focus to the field and shows "Tell the school what is wrong".
- **5b. Noura is offline:** the system saves the dispute as a draft, shows "Waiting for connection", and sends it when the connection returns; the 3-school-day deadline starts from the actual send time.
- **6a. Sent outside school hours:** Noura sends at 21:30 on Thu 3 Dec. Thursday evening is outside school hours, so the deadline counts 3 school days from Sunday 6 Dec and the system states "The school will reply by Tue 8 Dec."
- **10a. No response within 3 school days:** at the end of the school day on Thu 3 Dec the dispute has no outcome. The system marks it "Response overdue", adds it to Ms. Nouf's exceptions dashboard with Ms. Latifa as owner, and shows both guardians "Reply overdue · referred to the mudira". The dispute stays open until an outcome is recorded. (Related: REQ-029)
- **10b. Staff try to close without a reason:** the system does not allow "Corrected" or "Upheld" to be saved with an empty reason.
- **12a. Noura disagrees with "Upheld":** the dispute is closed; the record offers "Message the school" for follow-up. A second dispute on the same record is not allowed in the pilot.

## Business rules
- BR-1. A linked guardian can dispute an absence or a grade shown in the app; caregivers cannot. (REQ-044)
- BR-2. Absence disputes go to the wakeel shuoon al-tullab of the child's school; grade disputes go to the teacher who recorded the grade. (REQ-044)
- BR-3. Staff must respond within 3 school days of submission; days outside the school week and holidays in the school calendar are not counted. The due date is shown to the parent at submission. (REQ-044)
- BR-4. A dispute moves from "Under review" to "Corrected" or "Upheld"; both outcomes require a staff reason, which both guardians see in full. (REQ-044)
- BR-5. A correction is made in Noor, the system of record; the app shows the corrected figure only after the Noor sync, with its source and sync time. (REQ-044; related: REQ-040)
- BR-6. One open dispute per record; a closed dispute cannot be reopened in the pilot. (REQ-044)
- BR-7. A dispute that passes its deadline appears on the mudir's exceptions dashboard and shows "Reply overdue" to the guardians. (REQ-044; related: REQ-029)
- BR-8. Excuse decisions cannot be disputed through this flow; excuse appeals are deferred (REQ-N05).

## UI notes for design (Stage 4)
- Frames needed: record detail with "I think this is wrong", dispute form (empty, error, offline), sent confirmation with the due date, record with "Under review" label, outcome "Corrected" (including "waiting for Noor update"), outcome "Upheld" with reason, "Reply overdue", and the staff response sheet (outcome plus required reason).
- The dispute label ("Under review · reply due Thu 3 Dec") sits beside the record's own status badge, not in place of it, so the four absence statuses stay intact.
- Zero taps after opening the record: the outcome, the responder's name, the time and the full reason are visible without expanding.
- "I think this is wrong" is a secondary action, visually lighter than "Submit excuse", so parents do not dispute when they mean to excuse.
- RTL: the record header, the outcome card and the timeline (Sent → Under review → Corrected/Upheld) run right to left; grades like "6/10" and dates stay LTR runs.
- Easy mode: the form is one screen at 20px or more with a single text field, a "Send" button and the due date in large text.
