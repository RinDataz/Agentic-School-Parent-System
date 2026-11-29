@UC-07
Feature: Exchange formal messages and arrange a meeting
  As school staff and as a guardian
  We want a formal, recorded message thread per child and topic, with meeting requests
  So that concerns reach the household the same day and both sides can prove it

  Background:
    Given "Noura" and "Khalid" are linked guardians of "Lama", Grade 5, class "5/2", at "Al-Yasmeen Primary School for Girls"
    And Ms. Hessa teaches mathematics to class "5/2"
    And school hours are Sunday to Thursday "07:00" to "13:00"
    And Ms. Hessa's office hours are Sunday to Thursday "07:00" to "14:00"
    And Noura's quiet hours are "22:00" to "06:00"
    And Ms. Hessa has published 20-minute meeting slots "2026-12-07 12:30", "2026-12-09 13:00", "2026-12-10 12:30" and "2026-12-13 12:30"

  @REQ-014 @REQ-015 @REQ-016
  Scenario: A teacher messages both guardians, sees receipts, and a meeting is confirmed
    Given the current time is "2026-12-06 10:05"
    When Ms. Hessa sends a Normal message about "Lama" with topic "Mathematics – recent quizzes" to "Noura" and "Khalid"
    Then the message appears in Lama's thread "Mathematics – recent quizzes" for Noura and for Khalid
    And Ms. Hessa sees "Sent 10:05"
    When Noura's app receives the message at "10:05" and Khalid's app at "10:07"
    And Noura opens the thread at "12:40"
    Then Ms. Hessa sees "Noura: Read 12:40" and "Khalid: Delivered 10:07"
    When Ms. Hessa sends a meeting request proposing "2026-12-07 12:30", "2026-12-09 13:00" and "2026-12-10 12:30"
    Then those 3 slots are not offered to any other parent
    When Noura accepts "2026-12-09 13:00" with mode "Phone call"
    Then a confirmed meeting "Wed 9 Dec 13:00–13:20, phone call, Ms. Hessa" appears in Noura's app and in Ms. Hessa's calendar
    And the slots "2026-12-07 12:30" and "2026-12-10 12:30" are offered again
    And Khalid receives "Meeting confirmed: Ms. Hessa, Wed 9 Dec 13:00"
    And the audit log has entries for the message and the meeting confirmation with actor and time

  @REQ-018 @REQ-043
  Scenario: An unread urgent message escalates after 4 school hours, counting school hours only, with no content
    Given the current time is "2026-12-08 11:00"
    When Ms. Maha sends an Urgent message about "Lama" to "Noura" only with text "Lama was very upset at break today. Please call me before the end of the school day."
    Then Noura receives a push notification immediately
    And Noura does not open the message
    When the time is "2026-12-08 13:00"
    Then the escalation timer shows 2 of 4 school hours elapsed
    When the time is "2026-12-09 08:59"
    Then no escalation has been sent
    When the time is "2026-12-09 09:00"
    Then Khalid receives a notification reading exactly "Please contact the school" with the school's phone number
    And Khalid's notification contains no message text, no topic, no sender role and no link to the thread
    And Noura receives the urgent notice "Please contact the school", which opens the message
    And Ms. Latifa's console shows a call task "Call Noura about Lama · urgent message from the school unread since Tue 11:00"
    And the call task contains no message text and no sender name or role

  @REQ-018
  Scenario: A restricted second guardian is skipped, and the call task is still created
    Given Ms. Latifa has set a "no contact" flag on "Khalid" for "Lama"
    And Ms. Maha sent an Urgent message about "Lama" to "Noura" at "2026-12-08 11:00"
    And Noura has not read it
    When the time is "2026-12-09 09:00"
    Then Khalid receives no notification
    And the audit log has an entry "escalation skipped: restriction" for "Khalid"
    And Ms. Latifa's console shows a call task for "Lama"

  @REQ-043
  Scenario: Info items go to one daily digest and quiet hours hold all but Urgent
    Given Ms. Nouf publishes 5 Info announcements to class "5/2" on "2026-12-08" between "08:00" and "12:00"
    Then Noura receives no push for them before "16:00"
    And at "16:00" Noura receives 1 digest listing 5 announcements
    When Ms. Hessa sends a Normal message about "Lama" at "2026-12-08 22:30"
    Then Noura receives its push at "2026-12-09 06:00"
    When Ms. Maha sends an Urgent message about "Lama" at "2026-12-08 22:40"
    Then Noura receives its push at "2026-12-08 22:40"

  @REQ-046
  Scenario: A parent message sent outside office hours is queued with an expected reply time
    Given the current time is "2026-12-08 21:00"
    When Noura sends "Can Lama redo the fractions quiz?" in Lama's thread "Mathematics – recent quizzes"
    Then Ms. Hessa receives no notification at "21:00"
    And Noura sees "Ms. Hessa's office hours are Sun–Thu 07:00–14:00. Expected reply by Wed 9 Dec, 14:00."
    And Ms. Hessa receives the notification at "2026-12-09 07:00"

  @REQ-016 @REQ-013
  Scenario: The parent proposes another published time, or declines with a reason
    Given Ms. Hessa sent a meeting request proposing "2026-12-07 12:30", "2026-12-09 13:00" and "2026-12-10 12:30"
    When Noura taps "Propose another"
    Then Noura sees only Ms. Hessa's other published slots, including "2026-12-13 12:30"
    When Noura proposes "2026-12-13 12:30" and Ms. Hessa confirms it
    Then a confirmed meeting on "Sun 13 Dec 12:30" appears on both sides
    And the 3 originally proposed slots are offered again
    When Ms. Hessa sends a new meeting request proposing "2026-12-10 12:30"
    And Noura taps "Decline" without a reason
    Then the decline is blocked with "A reason is required"
    When Noura declines with reason "I'm travelling until 15 Dec. Please call me instead."
    Then the request state is "Declined" and Ms. Hessa sees the reason in the thread

  @REQ-013
  Scenario: A parent books a published slot and it is no longer offered to others
    Given Ms. Maha has published the meeting slot "2026-12-10 10:00"
    When Noura books "2026-12-10 10:00" with Ms. Maha from "Book a meeting" on Lama's card
    Then the booking is confirmed for Noura
    And the slot "2026-12-10 10:00" is not offered to any other parent
    When Abu Fahad tries to confirm "2026-12-10 10:00" with Ms. Maha 2 seconds later
    Then Abu Fahad sees "This time was just taken" and the next free slots
