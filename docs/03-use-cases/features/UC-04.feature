@UC-04
Feature: Dispute an absence or a grade
  As a guardian
  I want to dispute a record I believe is wrong and get a reasoned answer by a known date
  So that my child's official record is accurate without a school visit

  Background:
    Given Noura and Khalid are linked guardians of "Lama" at "Al-Yasmeen Primary School for Girls"
    And Ms. Latifa holds the wakeela shuoon al-tullab role at Al-Yasmeen
    And Ms. Hessa recorded Lama's attendance for period 3 and Lama's Science grades
    And the school week runs Sunday to Thursday

  @REQ-044
  Scenario: A disputed absence is reviewed and corrected
    Given Lama has the absence "Mon 30 Nov 2026 · Period 3" with status "Unexcused"
    When Noura disputes the absence at "2026-11-30 17:05" with "Lama was at the Quran competition rehearsal in the school hall during period 3, supervised by school staff."
    Then Noura and Khalid see "Under review · reply due Thu 3 Dec" on the record
    And the dispute appears in Ms. Latifa's "Disputes" queue with the due date "Thu 3 Dec 2026"
    When Ms. Latifa records the outcome "Corrected" with the reason "Lama attended the Quran competition rehearsal with school approval. Attendance corrected in Noor."
    Then Noura and Khalid see "Corrected" with that reason
    And the record shows "Corrected · waiting for Noor update" until the next Noor sync
    When the mock Noor sync runs at "10:00"
    Then the period-3 absence on "Mon 30 Nov 2026" no longer appears in Lama's absence list

  @REQ-044
  Scenario: A disputed grade is upheld with a reason
    Given Lama has the grade "Science 6/10 · Quiz 3"
    When Noura disputes the grade with "The marked paper adds up to 8, not 6." and a 1.2 MB photo
    Then the dispute appears in Ms. Hessa's queue and not in Ms. Latifa's queue
    And Noura sees "Under review"
    When Ms. Hessa records the outcome "Upheld" with the reason "Question 4 was awarded 0 of 2 marks; the 2 shown on the paper is the question number. The total of 6/10 is correct."
    Then Noura and Khalid see "Upheld · Ms. Hessa" with the full reason
    And the grade still shows "Science 6/10"

  @REQ-044
  Scenario: A dispute without a response in 3 school days is escalated
    Given Noura disputed the absence "Mon 30 Nov 2026 · Period 3" at "2026-11-30 17:05"
    And no outcome has been recorded by the end of the school day on "Thu 3 Dec 2026"
    Then the dispute is marked "Response overdue"
    And it appears on Ms. Nouf's exceptions dashboard with Ms. Latifa as owner
    And Noura and Khalid see "Reply overdue · referred to the mudira"

  @REQ-044
  Scenario: The response deadline counts school days only
    When Noura sends a dispute at "2026-12-03 21:30"
    Then the dispute shows "The school will reply by Tue 8 Dec."

  @REQ-044
  Scenario: Staff cannot close a dispute without a reason
    Given Noura has an open dispute on the absence "Mon 30 Nov 2026 · Period 3"
    When Ms. Latifa selects "Corrected" with an empty reason
    Then the outcome is not saved
    And the dispute status remains "Under review"

  @REQ-044
  Scenario: Only one open dispute is allowed per record
    Given Khalid disputed the absence "Mon 30 Nov 2026 · Period 3" at "2026-11-30 16:50"
    When Noura opens that absence
    Then Noura sees "Khalid disputed this record on Mon 30 Nov at 16:50 · Under review · reply due Thu 3 Dec"
    And no new dispute form is offered
