# UC-03 Excuse an absence
| | |
|---|---|
| Primary actor | Parent / guardian (PAR): Noura |
| Supporting actors | Wakeela shuoon al-tullab (WKL): Ms. Latifa, Al-Yasmeen; Mudira (MUD): Ms. Nouf; Teacher (TCH): Ms. Hessa (sees advance notices on her roster); Co-guardian (PAR): Khalid; Noor (mocked system of record for attendance) |
| Level | User goal |
| Trigger | Noura taps "Submit excuse" on the home item "Lama · Absence on Wed 25 Nov has no excuse" (from UC-02), or taps "Notify the school of a future absence" on Lama's summary. |
| Preconditions | 1. Noura is signed in and linked to Lama as a guardian (UC-01). 2. The absence "Wed 25 Nov · Periods 1–7 · Unexcused" exists in the mock Noor data. 3. Al-Yasmeen has a user in the wakeela role (Ms. Latifa). |
| Success guarantee | The excuse is stored with its reason category, note and any attachment; the absence shows "Excuse submitted" to both guardians; the excuse is in Ms. Latifa's queue; when she decides, the absence shows "Excused" or "Rejected" with the reason, and both guardians are notified. For an advance notice, the planned absence appears on the teacher's roster for that day. |
| Covers | REQ-008, REQ-009, REQ-010, REQ-038 |

## Stakeholders & interests
- **Noura (working mother):** wants to excuse Lama's fever day from her phone in under 2 minutes, without a school visit or a paper note carried by Lama.
- **Khalid (co-guardian):** wants to see that the excuse was sent and decided, so he does not send a second one.
- **Ms. Latifa (wakeela):** wants every excuse in one queue with the evidence attached, and to decide each in one step with a recorded reason.
- **Ms. Nouf (mudira):** wants to be involved only for overrides and escalations, with every override logged.
- **Ms. Hessa (teacher):** wants planned absences on her roster before the day, so she doesn't chase the parent.
- **Lama:** her absence record should reflect the real reason, without her carrying notes between home and school.

## Main success scenario
1. Noura taps "Submit excuse" on the home item for Lama's absence on Wed 25 Nov.
2. The system opens "Excuse an absence" with the absence pre-filled and read-only: "Lama · Wed 25 Nov 2026 · Periods 1–7 · Source: Noor · synced 12:15", and the fields "Reason" (required), "Note" (required, up to 300 characters) and "Attachment" (optional: PDF, JPG or PNG, up to 5 MB).
3. Noura selects the reason category "Illness" from the list (Illness, Medical appointment, Family emergency, Bereavement, Official travel, Other).
4. The system shows the "Note" field with the hint "Briefly describe the reason".
5. Noura types "Lama had a fever of 38.5 and stayed home on the doctor's advice." and taps "Add attachment".
6. The system opens the phone's file picker.
7. Noura picks "medical-report-25-nov.pdf" (420 KB).
8. The system shows the file name and size with a "Remove" option and the notice "Only the school's student affairs staff can open this file. It is deleted after the school's retention period."
9. Noura taps "Send excuse".
10. The system stores the excuse with Noura as submitter and the time (Sun 29 Nov 2026, 12:31), changes the absence status to "Excuse submitted", removes the item from both guardians' home inbox, shows "Excuse sent to Al-Yasmeen Primary School for Girls. You'll be notified of the decision.", and places the excuse in Ms. Latifa's "Excuses" queue.
11. Ms. Latifa opens her queue on Mon 30 Nov at 08:20, opens Lama's excuse, views the attachment and taps "Accept".
12. The system sets the absence status to "Excused", records Ms. Latifa as decider with the time, and sends Noura and Khalid the notification "Lama's absence on Wed 25 Nov has been excused."
13. Noura opens the notification. The system shows the absence with the badge "Excused · Ms. Latifa · Mon 30 Nov 08:20", and Lama's "Unexcused absences this term" drops from 1 to 0 at the next Noor sync, labelled "Source: Noor · synced HH:MM".

## Extensions
- **1a. Advance notice of a planned absence:** on Lama's summary, Noura taps "Notify the school of a future absence", picks Wed 2 Dec, "All day", reason "Medical appointment", note "Dental surgery at 09:00", and taps "Send notice". The system rejects past dates, stores the notice, shows "Planned absence · Wed 2 Dec · Notice sent" on Lama's absence list, and places the notice on Ms. Hessa's class roster for Wed 2 Dec with the label "Planned absence (parent notice)". When Noor records the absence on that day, it is linked to the notice and enters Ms. Latifa's queue as an excuse without Noura re-entering it.
- **1b. Faisal's absence:** the same flow sends the excuse to the wakeel of Al-Fajr Intermediate School for Boys, not to Ms. Latifa. Each school sees only its own student's excuses.
- **1c. Khalid has already sent an excuse for the same absence:** the system shows "Khalid sent an excuse for this absence on Sun 29 Nov at 10:05 · Status: Excuse submitted" and offers "View excuse" instead of a new form. One active excuse per absence.
- **1d. Sara (caregiver) tries to excuse the absence:** her delegation covers "view" or "pickup" only, so no "Submit excuse" action is shown to her; excuses can be submitted only by a linked guardian. (Related: REQ-002, REQ-034)
- **3a. Noura picks "Other":** the note becomes required with at least 20 characters.
- **7a. File too large or wrong type:** Noura picks a 9 MB video. The system shows "Attach a PDF, JPG or PNG up to 5 MB" and keeps the rest of the form.
- **9a. Noura is offline:** the system saves the excuse as a draft on the phone, shows "Waiting for connection · will send automatically", keeps the absence status "Unexcused", and sends the excuse when the connection returns, then continues at step 10 with the actual send time.
- **9b. Required field missing:** Noura taps "Send excuse" without a reason. The system moves focus to "Reason", shows "Choose a reason", and a screen reader announces the error.
- **11a. Ms. Latifa rejects the excuse:** she taps "Reject"; the system requires a reason before saving. She writes "The report is dated 20 Nov and does not cover 25 Nov." The system sets the status "Rejected", shows the reason to both guardians and notifies them. The parent cannot appeal in the app in this pilot (excuse appeals are deferred, REQ-N05); the absence screen offers "Message the school" instead.
- **11b. No decision within 1 school day:** the excuse appears on Ms. Nouf's exceptions dashboard as "Excuse pending over 1 school day", linked to Ms. Latifa as owner. Noura still sees "Excuse submitted". (Related: REQ-029)
- **11c. Mudira override:** after a rejection, Lama's doctor confirms the date to the school by phone. Ms. Nouf opens the excuse, taps "Override decision", selects "Excused" and must enter a reason ("Clinic confirmed the visit date by phone on 1 Dec"). The system changes the status to "Excused", logs the override with Ms. Nouf, the time, the previous decision and the reason, and notifies both guardians. Ms. Latifa sees the override on the excuse.
- **11d. The school has no wakeel user:** the system routes the excuse to the mudira's queue and marks it "Routed to the mudira: no wakeel assigned".
- **\*a. Easy mode (Abu Fahad):** the excuse form appears as 3 steps on separate screens (Reason with icons, Note with a voice-to-text keyboard option, Send) at 20px base text, with the same rules.

## Business rules
- BR-1. A guardian can submit one excuse per absence with a reason category (required), a note (required, up to 300 characters) and an optional attachment (PDF, JPG or PNG, up to 5 MB). On submission the absence status becomes "Excuse submitted" for every guardian of the child. (REQ-008)
- BR-2. Every excuse is routed to the wakeel shuoon al-tullab of the child's school, who accepts or rejects it; a rejection requires a reason. (REQ-009, REQ-038)
- BR-3. The mudir can override a wakeel's decision only with a reason; the override is logged with actor, time, previous decision and reason. (REQ-009, REQ-038)
- BR-4. Every linked guardian of the child without a 'no contact' flag is notified of every decision and override. (REQ-009, REQ-042)
- BR-5. A guardian can notify the school of a future-dated absence; the notice appears on the roster of each teacher who teaches the child on that day, with the label and periods only, never the reason or note. Past dates, and today after 07:00, are refused; a notice can cover up to 5 school days and start up to 30 days ahead, and can be cancelled until 07:00 on the day. (REQ-010, DEC-70 to DEC-73)
- BR-6. Attachments are visible only to the wakeel and the mudir of that school; each read of an attachment is logged, and attachments are purged at the end of the retention period. (Related: REQ-017, REQ-048)
- BR-7. Excuses pending for more than 1 school day appear on the mudir's exceptions dashboard. (Related: REQ-029)
- BR-8. Appeals of a rejected excuse are out of scope for the pilot (REQ-N05, deferred).

## UI notes for design (Stage 4)
- Frames needed: excuse form (empty, filled, error), attachment added, offline "waiting to send", sent confirmation, absence detail with each badge (Excuse submitted, Excused, Rejected with reason, Excused by override), advance-notice form, the wakeela's queue item and decision sheet.
- The pre-filled absence header (child, date, periods, Noor label) must be visible at the top of the form with zero scrolling, so the parent knows which absence is being excused.
- Reason categories as large tappable chips with icons (minimum 44 × 44 px targets); "Send excuse" stays fixed at the bottom and is disabled until required fields are filled.
- A rejected status shows the wakeela's reason in full on the absence detail, never truncated, with "Message the school" as the only follow-up action.
- RTL: chips wrap right to left; the date "Wed 25 Nov 2026" and file sizes render as LTR runs; the attachment remove icon sits on the left in Arabic.
- Easy-mode variant: three single-question screens at 20px or more with a progress indicator "1 of 3".
