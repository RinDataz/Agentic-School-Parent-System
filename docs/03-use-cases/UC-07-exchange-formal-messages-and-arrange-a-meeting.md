# UC-07 Exchange formal messages and arrange a meeting

*Stage 3 · Use cases · Independent concept, not affiliated with the Ministry of Education. All names and data are fictional.*

| | |
|---|---|
| Primary actor | School staff member (TCH, MUR or MUD). In the main scenario: Ms. Hessa, Lama's Grade 5 mathematics teacher at Al-Yasmeen Primary School for Girls. |
| Supporting actors | Parents (PAR): Noura (primary guardian) and Khalid (co-guardian). Murshida (MUR): Ms. Maha, sender of an urgent message in an extension. Wakeel shuoon al-tullab (WKL): Ms. Latifa, receiver of escalation call tasks and keeper of restriction flags. Mudir (MUD): Ms. Nouf, who publishes school visit slots (and slots for any host) and views the audit log. Push notification service (mocked). |
| Level | User goal |
| Trigger | On Sun 6 Dec 2026 Ms. Hessa sees that Lama scored below 60% in two consecutive mathematics quizzes and decides to contact her guardians formally and meet them. |
| Preconditions | 1. Ms. Hessa is signed in to the teacher console and teaches Lama's class 5/2 (REQ-034). 2. Noura and Khalid are both linked guardians of Lama with their own sign-ins (REQ-036). 3. Ms. Hessa has published her own meeting slots for the coming week in "My slots" (REQ-031, DEC-28). 4. Office hours for Ms. Hessa are Sun–Thu 07:00–14:00; school hours are Sun–Thu 07:00–13:00. |
| Success guarantee | The message and replies are stored in Lama's thread under the topic "Mathematics – recent quizzes", with Sent, Delivered and Read times per guardian visible to staff. A meeting is confirmed in both Ms. Hessa's console and Noura's app, and the booked slot is no longer offered to any other parent. Every school-to-parent contact is in the audit log. |
| Covers | REQ-013, REQ-014, REQ-015, REQ-016, REQ-018, REQ-043, REQ-046 |

## Stakeholders & interests

- **Ms. Hessa (teacher):** wants to reach a guardian the same day, with proof that she did, without sharing her personal phone number and without messages arriving at night.
- **Noura (primary guardian):** wants verified information from the school, not Lama's version, and to arrange a meeting without leaving work for a school visit.
- **Khalid (co-guardian, often travelling):** wants to see the same thread as Noura and to be told if the school urgently can't reach her, without being flooded with routine messages.
- **Ms. Maha (murshida):** needs urgent contact to reach a guardian within the school day, and must not have counseling content exposed to anyone else.
- **Ms. Latifa (wakeel):** wants a concrete call task when an urgent message goes unanswered, not an inbox to watch.
- **Ms. Nouf (mudir):** needs a tamper-evident record of every contact; must not see per-parent read-rate profiles (aggregates only).
- **Lama (child):** benefits from early, documented intervention.

## Main success scenario

1. Ms. Hessa opens Lama's profile in class 5/2 and taps "New message".
2. The system checks Lama's custody record, shows the addressees Noura and Khalid as fixed chips (every linked guardian without a 'no contact' flag; D-01 option A, DEC-27), the topic field and the priority choice (Normal or Urgent).
3. Ms. Hessa enters topic "Mathematics – recent quizzes", priority Normal, text "Lama scored 55% and 52% in the last two quizzes on fractions. I'd like to meet to agree how we can support her at home.", and taps "Send" at 10:05.
4. The system creates the thread under Lama › "Mathematics – recent quizzes", sets status "Sent 10:05", classifies the notification as Action (pushed now, not held for the Info digest) and writes an audit entry (sender, child, addressees, time).
5. The system delivers the message to both guardians' apps and records per guardian "Delivered": Noura 10:05, Khalid 10:07.
6. At 12:40 Noura opens Lama's thread from her home inbox.
7. The system shows the message and records "Read – Noura 12:40". Ms. Hessa's console shows "Noura: Read 12:40 · Khalid: Delivered 10:07".
8. Noura replies at 12:45: "Thank you. I can meet after work hours or by phone."
9. The system adds the reply to the same thread, notifies Ms. Hessa (inside her office hours), and records Sent/Delivered/Read times for the reply, visible to both sides.
10. Ms. Hessa taps "Request meeting" in the thread, selects three of her published slots (Mon 7 Dec 12:30, Wed 9 Dec 13:00, Thu 10 Dec 12:30; 20 minutes each; mode "In person" or "Phone call"), and sends.
11. The system posts a meeting request card in the thread with the three times and three actions: Accept a time, Propose another, Decline. It holds the three slots for this request so no other parent can book them for 2 school days.
12. Noura selects Wed 9 Dec 13:00, mode "Phone call", and taps "Accept".
13. The system creates a confirmed meeting in Ms. Hessa's console calendar and in Noura's app ("Meetings": Wed 9 Dec 13:00–13:20, phone call, Ms. Hessa), removes that slot from the published availability, releases the other two held slots, notifies Khalid "Meeting confirmed: Ms. Hessa, Wed 9 Dec 13:00", and writes an audit entry.
14. At 12:00 on Wed 9 Dec the system sends a reminder to Noura and Ms. Hessa.

## Extensions

- **2a. Khalid carries a 'no contact' flag for Lama:** Khalid is not offered as an addressee, the message reaches Noura only, and the skip is logged (REQ-042). He never receives escalation notices either (see 3a4).
- **3a. Ms. Maha (murshida) sends an urgent message to Noura only on Tue 8 Dec at 11:00** ("Lama was very upset at break today. Please call me before the end of the school day."): the system classifies it as Urgent, pushes it at once, even during Noura's quiet hours, and starts an escalation timer that counts school hours only (REQ-043, REQ-018).
  - **3a1. Noura reads it at 12:10:** the timer stops; no escalation happens.
  - **3a2. Noura hasn't read it after 4 school hours:** the timer counts 11:00–13:00 on Tuesday (2 hours), pauses from 13:00 Tuesday to 07:00 Wednesday, and reaches 4 school hours at 09:00 Wednesday. At 09:00 the system (a) sends Khalid a notification and an inbox card reading only "Please contact the school" with Al-Yasmeen's phone number, with no message body, no topic, no sender role and no link to the thread, and sends Noura the same urgent notice, which opens the message (D-01 option A, DEC-26); and (b) creates a call task in Ms. Latifa's console: "Call Noura about Lama · urgent message from the school unread since Tue 11:00", with no message content and no sender name or role (REQ-018, REQ-034, DEC-29).
  - **3a3. Thursday 13:00 to Sunday 07:00, or a holiday in the school calendar:** the timer stays paused for the whole period.
  - **3a4. Khalid carries a 'no contact' or other restriction flag:** he is skipped and the skip is logged; the call task to Ms. Latifa is still created (REQ-018, REQ-042).
  - **3a5. Lama has only one linked guardian, or the message was addressed to both guardians and neither has read it:** every unrestricted guardian is re-notified with the urgent "Please contact the school" notice, which opens the message for an addressee, and the call task is created (D-01 option A, DEC-26).
  - **3a6. The call task is closed "Couldn't reach", or is still open at 13:00 that school day:** the task stays open as "Try again", the sender is told, and at 13:00 the mudira receives "Guardians of Lama could not be reached" with no message content (DEC-30).
- **4a. Info items (e.g. 5 class announcements on Tue 8 Dec):** they are not pushed one by one; Noura gets 1 daily digest at 16:00 listing all 5 (REQ-043).
- **4b. A Normal (Action) message is sent during Noura's quiet hours (22:00–06:00):** the push is held until 06:00; the message is in the thread at once (REQ-043).
- **4c. A restricted guardian opens the app:** threads for the child they are restricted from are not shown (REQ-042).
- **5a. Khalid's phone is off for 2 days:** his status stays "Sent" until his app syncs; then "Delivered" shows the actual sync time. Staff see per-message receipts only; dashboards show aggregate counts and medians, never a per-parent read rate (REQ-015).
- **8a. Noura sends a message outside Ms. Hessa's office hours (Tue 8 Dec, 21:00):** the system stores it in the thread but does not notify Ms. Hessa; it posts an automatic note "Ms. Hessa's office hours are Sun–Thu 07:00–14:00. Expected reply by Wed 9 Dec, 14:00." and delivers the notification to Ms. Hessa at 07:00 Wednesday (REQ-046).
- **8b. Noura sends on Thursday at 15:30:** expected reply shown as "by Sun 13 Dec, 14:00"; Ms. Hessa is notified at 07:00 Sunday.
- **8c. Noura needs an answer today about safety or health:** the composer shows "For an emergency today, call the school: 011 XXX 0000 (fictional)". Parent messages carry no Urgent flag in the pilot.
- **12a. Noura proposes another time:** she taps "Propose another", sees only Ms. Hessa's remaining published slots (e.g. Sun 13 Dec 12:30) and picks one. The system holds it and asks Ms. Hessa to confirm; on confirmation the meeting is created as in step 13 (REQ-016, REQ-013).
- **12b. Noura declines:** a reason is mandatory (e.g. "I'm travelling until 15 Dec. Please call me instead."). The request becomes "Declined", the held slots are released, and Ms. Hessa sees the reason in the thread (REQ-016).
- **12c. No answer within 2 school days:** the held slots are released, the request is marked "No response", and Ms. Hessa gets a reminder to follow up.
- **\*a. Noura books a meeting herself, without a request:** from Lama's card she taps "Book a meeting", selects Ms. Maha's published slot Thu 10 Dec 10:00 and confirms. The slot is booked for Noura and is no longer offered to any other parent (REQ-013, REQ-031).
  - **\*a1. Abu Fahad confirms the same slot 2 seconds later:** the system refuses "This time was just taken" and shows the next free slots.

## Business rules

- **BR-1** Every message belongs to exactly one child and one topic thread. Staff can message only guardians of children they are allowed to see: a teacher only her classes (REQ-014, REQ-034).
- **BR-2** Threads are shared (D-01 option A): the addressees of a staff message are always all linked guardians of the child without a 'no contact' flag, and teachers, the wakeel and the mudir cannot narrow the list. Only the murshida may address a counseling message to one guardian; a guardian who isn't an addressee doesn't see that message (REQ-014, REQ-036, REQ-042, DEC-27). A thread a guardian starts with the murshida is visible to that guardian only; any other parent-started thread is shared (DEC-31).
- **BR-3** Each message shows staff Sent, Delivered and Read with a timestamp per addressee. Receipts are shown per message only; dashboards show aggregates and medians, never per-parent rates (REQ-015).
- **BR-4** Notification tiers: Urgent (pushed immediately, including in quiet hours), Action (pushed, held during quiet hours), Info (one daily digest at 16:00). Quiet hours are set by each parent; default 22:00–06:00 (REQ-043).
- **BR-5** Only staff can mark a message Urgent. An urgent message not read by any addressee within 4 school hours escalates: an urgent "Please contact the school" notice to every linked guardian without a restriction flag (for an addressee it opens the message; for anyone else it carries no message content, topic, sender role or link); and a call task to the wakeel with no message content and no sender name or role (D-01 option A, DEC-26, DEC-29). The timer counts only school hours (default Sun–Thu 07:00–13:00, minus calendar holidays) (REQ-018).
- **BR-6** A non-urgent parent message sent outside the recipient's office hours is queued, notifies the staff member at the start of the next office period, and shows the parent an expected reply time: the end of office hours on the next school day (default office hours Sun–Thu 07:00–14:00) (REQ-046).
- **BR-7** A meeting request offers 1 to 3 times taken from the staff member's published slots; those slots are held for 2 school days or until the parent answers. Accept creates a confirmed meeting on both sides; Propose another picks from published slots only; Decline needs a reason (REQ-016, REQ-013).
- **BR-8** A booked slot is removed from availability for all other parents at once; simultaneous bookings resolve to the first confirmed (REQ-013).
- **BR-9** Every school-to-parent contact (message, escalation notice, meeting request, meeting confirmation) is written to the tamper-evident audit log with actor and time (REQ-017).

## UI notes for design (Stage 4)

- **Parent app, child thread list and thread view:** threads grouped by child and topic; message bubbles with sender name and role; meeting request card with three time chips and Accept / Propose another / Decline; office-hours auto-note with the expected reply time.
- **Parent app, second-guardian escalation card:** plain "Please contact the school" with a call button and the school's name, no content and no thread link.
- **Teacher / murshida console, compose and thread:** fixed addressee chips per guardian (restricted guardians absent; only the murshida can choose addressees on a counseling message), priority toggle with an explanation of escalation, per-guardian receipt rows "Sent 10:05 · Delivered 10:07 · Read 12:40".
- **Wakeel console, call tasks:** list with child, guardian to call, unread since (no sender name or role), and Done / Couldn't reach outcomes; no message body.
- **Meetings:** slot picker shared by "Request meeting" and "Book a meeting", with held, booked and "just taken" states; confirmed meeting card on both sides.
- **RTL:** in Arabic, the parent's own bubbles align left and the school's align right (inverse of LTR); receipt timestamps sit at the trailing edge; mixed Arabic and English topic names keep correct bidi ordering.
