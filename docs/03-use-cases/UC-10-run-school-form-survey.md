# UC-10 Run a school form or survey
| | |
|---|---|
| Primary actor | Ms. Hessa (TCH, Grade 5 teacher, Al-Yasmeen Primary School for Girls) |
| Supporting actors | Noura (PAR, primary guardian of Lama); Khalid (PAR, co-guardian); Ms. Latifa (WKL, approver for multi-class forms); Ms. Nouf (MUD, approver and override); Ms. Maha (MUR, may also create forms); Sara (CG, cannot submit forms) |
| Level | User goal |
| Trigger | Ms. Hessa needs written parent permission and details for the Class 5/2 science museum trip on Tuesday 15 Dec 2026. |
| Preconditions | 1. Ms. Hessa is signed in with the TCH role and is assigned to class 5/2 (25 students). 2. Each 5/2 student has at least one linked guardian. 3. Noura and Khalid are linked guardians of Lama with no restriction flag. |
| Success guarantee | The form is published to the targeted parents only (immediately for one class, after wakeel or mudir approval for more than one class); each submission shows "Submitted" to the guardians and counts toward completion; staff see a live "X of Y" rate and the non-responder list; a reminder reaches only non-responders. |
| Covers | REQ-019, REQ-020, REQ-021 |

## Stakeholders & interests
- **Ms. Hessa (teacher):** wants permissions back before the deadline without chasing 25 paper slips, and wants to remind only the families who have not answered.
- **Noura (working guardian):** wants to answer in under 2 minutes from her phone, after working hours, and see confirmation that it was received.
- **Khalid (co-guardian, travelling):** wants to see that his daughter's form has been answered so he does not answer twice.
- **Ms. Latifa (wakeel) and Ms. Nouf (mudira):** want to stop unvetted forms from reaching the whole school or grade, and to keep the number of requests per family reasonable.
- **Families:** want file uploads requested only with a reason, and no data collected beyond what the form needs.

## Main success scenario
1. Sunday 06 Dec 2026, 10:00. Ms. Hessa opens **Forms › New form** in the teacher console and enters the title "Science museum trip – permission (5/2)".
2. The system offers field types short text, choice, yes/no and date, and the targets the teacher may use: her own classes only.
3. Ms. Hessa adds the fields "Do you allow your daughter to join the trip on 15 Dec 2026?" (yes/no, required), "Pickup arrangement on return" (choice: School bus / Guardian pickup at 13:30, required) and "Allergies or medical notes" (short text, optional, maximum 200 characters), sets target **Class 5/2** and deadline **Thursday 10 Dec 2026 12:00**, and taps **Publish**.
4. The system validates that the target is a single class, publishes the form immediately with status **Open**, and sends an Action notification to the guardians of all 25 students in 5/2. It shows the tracker "0 of 25 submitted".
5. 20:30 the same day, Noura opens the form from Lama's home inbox, answers "Yes", "Guardian pickup at 13:30" and "No allergies", and taps **Submit**.
6. The system stores the response for Lama, shows Noura "Submitted · 06 Dec 2026 20:31", marks the item done in Khalid's app as "Submitted by Noura", and updates Ms. Hessa's tracker.
7. Tuesday 08 Dec 2026, 08:00. Ms. Hessa opens the tracker.
8. The system shows "18 of 25 submitted (72%)", the answers summary (e.g. Yes 17, No 1), and the 7 students whose guardians have not responded, with the guardians' names.
9. Ms. Hessa taps **Remind non-responders**.
10. The system sends one reminder to the guardians of the 7 non-responding students only, logs "Reminder sent to 7 · 08 Dec 2026 08:01 · Ms. Hessa", and disables the button until 09 Dec 2026 08:01.
11. Thursday 10 Dec 2026, 12:00. The system closes the form, shows the final rate (e.g. "24 of 25 submitted"), and lists the one non-returned form as an exception for Ms. Hessa and on the mudir dashboard (see UC-11).

## Extensions
- 2a. *Ms. Hessa tries to target class 5/3, which she does not teach:* the class is not offered; a direct API request is refused with "You can target only your own classes".
- 3a. *Ms. Hessa adds a file-upload field without a purpose:* **Publish** stays disabled with "State why you need this file". She enters "Copy of medical card for the trip first-aid kit" and the field becomes valid; parents see the purpose beside the field.
- 3b. *The deadline is in the past or before the publish time:* the system rejects it with "Deadline must be after now".
- 4a. *The form targets more than one class (Grade 5, 3 classes, 75 students; or the whole school):* the system sets status **Pending approval**, sends nothing to parents, and puts the form in Ms. Latifa's and Ms. Nouf's approval queues. Ms. Latifa approves at 11:15; the system publishes it and notifies the targeted parents. If she rejects it, she must give a reason (e.g. "Duplicate of the school-wide trip notice"), the form returns to Ms. Hessa as **Rejected** with that reason, and no parent is notified.
- 4b. *Ms. Maha (MUR) creates a school-wide wellbeing survey:* the same approval rule applies; she cannot approve her own form.
- 4c. *Ms. Nouf (MUD) creates a school-wide form:* as an approver, her own form publishes on her confirmation, and the approval is logged under her name.
- 5a. *Noura leaves a required field empty:* **Submit** shows "Answer the 2 required questions" and highlights them.
- 5b. *Noura opens the form after 10 Dec 2026 12:00:* the form shows "Closed – deadline passed" and cannot be submitted.
- 5c. *Noura edits her answer before the deadline:* she taps **Edit response**, changes "Guardian pickup" to "School bus", resubmits, and the system keeps "Submitted" with the new time; the tracker count does not change.
- 6a. *Khalid opens the form after Noura submitted:* he sees her answers read-only with "Submitted by Noura · 06 Dec 2026 20:31"; one submission per student counts.
- 6b. *Sara (CG) opens Lama's items:* forms are not part of the 'pickup' or 'view' delegation scopes, so the form is not shown.
- 6c. *A guardian of a 5/2 student has a "no contact" restriction flag:* that guardian receives neither the form nor reminders; the student still counts in Y and the other guardian receives it.
- 9a. *Ms. Hessa taps Remind again within 24 hours:* the button is disabled with "Next reminder available 09 Dec 08:01".
- 9b. *All 25 have submitted:* the reminder button is hidden and the tracker shows "25 of 25 · complete".

## Business rules
- BR-1 Staff (TCH, MUR, MUD) can create forms with short text, choice, yes/no and date fields, a deadline, and a target of class, grade or school (REQ-019).
- BR-2 A form targeting exactly one class publishes immediately; a form reaching more than one class stays **Pending approval** until a wakeel or mudir approves it; the creator cannot approve their own form unless they are the mudir (REQ-019).
- BR-3 A file-upload field cannot be published without a stated purpose shown to parents (REQ-019).
- BR-4 A guardian can submit only before the deadline; a submission shows "Submitted" with its time to every linked guardian and counts once per student (REQ-020).
- BR-5 Completion is shown as "X of Y" where Y is the number of targeted students; the non-responder list updates within 1 minute of a submission (REQ-021).
- BR-6 A reminder notifies only the guardians of non-responding students, at most once per 24 hours per form (REQ-021; the 24-hour limit is a prototype default).
- BR-7 Teachers target only their own classes (REQ-034, related).

## UI notes for design (Stage 4)
- Staff console: **Form builder** (field list with type picker, required toggle, upload-purpose field, target picker limited by role, deadline picker) with a live note "Publishes immediately" or "Needs approval by the wakeel or mudir" depending on target.
- Staff console: **Form tracker** with an "X of Y" progress ring, answer summary, non-responder list and a **Remind non-responders** button with its cooldown state.
- Wakeel and mudir consoles: **Approvals** queue with form preview, target size ("75 students, 3 classes"), Approve and Reject (reason required).
- Parent app: form card in the home inbox sorted by deadline; form screen; states Open, Submitted (with who and when), Closed.
- RTL: the progress ring reads "18 من 25" in Arabic; choice options and yes/no toggles mirror; deadline shows the weekday name ("الخميس 10 ديسمبر").
