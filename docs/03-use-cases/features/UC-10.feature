@UC-10
Feature: Run a school form or survey
  As staff I want to send a form to parents and track responses so that I collect
  permissions on time without paper slips.

  Background:
    Given Ms. Hessa is signed in as teacher of class "5/2" with 25 students
    And Noura and Khalid are linked guardians of Lama in class "5/2"

  @REQ-019 @REQ-020
  Scenario: A single-class form publishes immediately and a guardian submits it
    When Ms. Hessa creates the form "Science museum trip – permission (5/2)" with a yes/no, a choice and a short text field
    And she targets class "5/2" with the deadline "10 Dec 2026 12:00" and publishes it
    Then the form status is "Open"
    And the guardians of all 25 students in "5/2" receive an Action notification
    When Noura answers "Yes", "Guardian pickup at 13:30" and "No allergies" and submits at "06 Dec 2026 20:31"
    Then Noura sees "Submitted · 06 Dec 2026 20:31"
    And Khalid sees "Submitted by Noura" for Lama's form
    And Ms. Hessa's tracker shows "1 of 25 submitted"

  @REQ-019
  Scenario Outline: A form reaching more than one class needs wakeel or mudir approval
    When <creator> creates a form targeting <target>
    And <creator> taps "Publish"
    Then the form status is "Pending approval"
    And no parent is notified
    When Ms. Latifa approves the form
    Then the form status is "Open"
    And the guardians of <students> students are notified

    Examples:
      | creator   | target                        | students |
      | Ms. Hessa | grade "5" (3 classes)         | 75       |
      | Ms. Maha  | the whole school              | 412      |

  @REQ-019
  Scenario: A rejected multi-class form returns to its creator with a reason
    Given Ms. Hessa's grade "5" form is "Pending approval"
    When Ms. Latifa rejects it without a reason
    Then the system asks for a reason and the form stays "Pending approval"
    When Ms. Latifa rejects it with the reason "Duplicate of the school-wide trip notice"
    Then Ms. Hessa sees the form as "Rejected" with that reason
    And no parent is notified

  @REQ-019
  Scenario: A file-upload field needs a stated purpose
    When Ms. Hessa adds a file-upload field with no purpose
    Then "Publish" is disabled with the message "State why you need this file"
    When she enters the purpose "Copy of medical card for the trip first-aid kit"
    Then "Publish" is enabled
    And parents see "Copy of medical card for the trip first-aid kit" beside the upload field

  @REQ-020
  Scenario: A guardian cannot submit after the deadline
    Given the form "Science museum trip – permission (5/2)" has the deadline "10 Dec 2026 12:00"
    When Noura opens the form at "10 Dec 2026 12:05"
    Then she sees "Closed – deadline passed"
    And no "Submit" button is shown

  @REQ-021
  Scenario: Live completion and a reminder that reaches only non-responders
    Given 18 of the 25 students in "5/2" have a submitted response
    When Ms. Hessa opens the form tracker
    Then she sees "18 of 25 submitted (72%)"
    And she sees a list of 7 students whose guardians have not responded
    When Ms. Hessa taps "Remind non-responders" at "08 Dec 2026 08:01"
    Then only the guardians of the 7 non-responding students receive a reminder
    And Noura receives no reminder
    And the "Remind non-responders" button is disabled until "09 Dec 2026 08:01"
