@UC-03
Feature: Excuse an absence
  As a guardian
  I want to excuse my child's absence or announce a planned one from my phone
  So that I don't have to visit the school or send a paper note

  Background:
    Given Noura and Khalid are linked guardians of "Lama" at "Al-Yasmeen Primary School for Girls"
    And Ms. Latifa holds the wakeela shuoon al-tullab role at Al-Yasmeen
    And Ms. Nouf holds the mudira role at Al-Yasmeen
    And Lama has the absence "Wed 25 Nov 2026 · Periods 1–7" with status "Unexcused"

  @REQ-008 @REQ-009 @REQ-038
  Scenario: A parent submits an excuse with a medical report and the wakeela accepts it
    When Noura opens the excuse form for the absence on "Wed 25 Nov 2026"
    And Noura selects the reason "Illness"
    And Noura enters the note "Lama had a fever of 38.5 and stayed home on the doctor's advice."
    And Noura attaches "medical-report-25-nov.pdf" of 420 KB
    And Noura taps "Send excuse" at "2026-11-29 12:31"
    Then the absence status is "Excuse submitted" for Noura and for Khalid
    And the excuse appears in Ms. Latifa's "Excuses" queue with the attachment
    And the excuse does not appear in Ms. Nouf's decision queue
    When Ms. Latifa accepts the excuse at "2026-11-30 08:20"
    Then the absence status is "Excused"
    And Noura and Khalid each receive "Lama's absence on Wed 25 Nov has been excused."

  @REQ-009 @REQ-038
  Scenario: The wakeela cannot reject an excuse without a reason
    Given Noura has submitted an excuse for the absence on "Wed 25 Nov 2026"
    When Ms. Latifa taps "Reject" without entering a reason
    Then the decision is not saved
    When Ms. Latifa rejects with the reason "The report is dated 20 Nov and does not cover 25 Nov."
    Then the absence status is "Rejected"
    And Noura and Khalid see the reason "The report is dated 20 Nov and does not cover 25 Nov."
    And the absence screen offers "Message the school" and no appeal action

  @REQ-009 @REQ-038
  Scenario: The mudira overrides a rejection and the override is logged
    Given Ms. Latifa rejected the excuse for the absence on "Wed 25 Nov 2026"
    When Ms. Nouf overrides the decision to "Excused" with the reason "Clinic confirmed the visit date by phone on 1 Dec"
    Then the absence status is "Excused"
    And the log records Ms. Nouf, the time, the previous decision "Rejected" and the reason "Clinic confirmed the visit date by phone on 1 Dec"
    And Noura and Khalid are notified of the new decision

  @REQ-010
  Scenario: An advance notice of a planned absence appears on the teacher's roster
    Given Ms. Hessa teaches Lama's class on "Wed 2 Dec 2026"
    When Noura sends a planned absence notice for Lama for "Wed 2 Dec 2026", "All day", reason "Medical appointment", note "Dental surgery at 09:00"
    Then Lama's absence list shows "Planned absence · Wed 2 Dec · Notice sent"
    And Ms. Hessa's roster for "Wed 2 Dec 2026" shows Lama with "Planned absence (parent notice)"
    When Noura tries to send a planned absence notice for "Thu 26 Nov 2026"
    Then the notice is refused because the date is in the past

  @REQ-008
  Scenario: An excuse written offline is sent when the connection returns
    Given Noura's phone has no connection
    When Noura completes the excuse form for the absence on "Wed 25 Nov 2026" and taps "Send excuse"
    Then Noura sees "Waiting for connection · will send automatically"
    And the absence status remains "Unexcused"
    When the connection returns
    Then the excuse is sent and the absence status is "Excuse submitted"
    And the excuse appears in Ms. Latifa's "Excuses" queue

  @REQ-008
  Scenario: A second excuse for the same absence is prevented
    Given Khalid submitted an excuse for the absence on "Wed 25 Nov 2026" at "2026-11-29 10:05"
    When Noura opens the absence on "Wed 25 Nov 2026"
    Then Noura sees "Khalid sent an excuse for this absence on Sun 29 Nov at 10:05 · Status: Excuse submitted"
    And no new excuse form is offered
