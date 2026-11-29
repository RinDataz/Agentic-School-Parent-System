@UC-08
Feature: Raise a concern and manage a counseling case
  As a teacher I want to raise a concern about a student so that the murshida follows it up,
  while counseling details stay with the murshida.

  Background:
    Given Ms. Hessa is signed in as teacher of class "5/2" at "Al-Yasmeen Primary School for Girls"
    And Lama is enrolled in class "5/2"
    And Noura and Khalid are linked guardians of Lama with no restriction flag
    And Ms. Maha is the murshida of "Al-Yasmeen Primary School for Girls"

  @REQ-027 @REQ-028
  Scenario: Teacher records period attendance and a grade that reach the parents via Noor
    When Ms. Hessa marks Lama "absent" for period 1 on "06 Dec 2026" at "07:15"
    And the Noor mock confirms the sync at "07:16"
    Then Noura sees an absence for Lama for period 1 on "06 Dec 2026" labelled "Source: Noor · synced 07:16"
    When Ms. Hessa publishes the grade "9/20" for "Fractions Quiz 2" with the comment "Struggled with equivalent fractions; please review pages 34–36 at home"
    Then Noura sees "9/20" with that comment in Lama's Mathematics grades view

  @REQ-025 @REQ-026
  Scenario: A raised concern becomes a case and a shared update reaches both guardians
    When Ms. Hessa raises an "Academic + attendance" concern about Lama with the text "3 period-1 absences since 22 Nov; quiz scores fell from 17/20 to 9/20."
    Then case "C-2026-0117" appears in Ms. Maha's case queue with status "Open"
    When Ms. Maha changes the status of "C-2026-0117" to "In progress" at "06 Dec 2026 09:46"
    And Ms. Maha shares the update "Lama is meeting me weekly on Sundays for support with routine and fractions."
    Then the status history shows "In progress · 06 Dec 2026 09:46 · Ms. Maha"
    And the update appears in Lama's child thread under topic "Counseling – Ms. Maha" for Noura and for Khalid
    And a separate read time is recorded for Noura and for Khalid

  @REQ-025
  Scenario: The raising teacher sees the case status only
    Given case "C-2026-0117" for Lama has status "In progress" and the private note "Reports difficulty sleeping"
    When Ms. Hessa opens "My raised concerns"
    Then she sees "C-2026-0117 · Lama · In progress · last updated 06 Dec 09:46"
    And she does not see the text "Reports difficulty sleeping"
    When Ms. Hessa requests the case detail page for "C-2026-0117" directly
    Then she sees "Case details are restricted to the murshida"
    And the attempt is written to the audit log with actor "Ms. Hessa"

  @REQ-047
  Scenario: A high-priority case with no update for 7 days is flagged overdue
    Given case "C-2026-0117" has priority "High" and its last update was at "06 Dec 2026 09:46"
    When the clock reaches "13 Dec 2026 09:46" with no new update
    Then case "C-2026-0117" shows the badge "Overdue" in Ms. Maha's case queue

  @REQ-047
  Scenario: Deputy cover ends when the cover period ends
    Given Ms. Maha assigned deputy cover to account "MUR-0219" from "13 Dec 2026 00:00" to "17 Dec 2026 23:59"
    When "MUR-0219" opens case "C-2026-0117" at "15 Dec 2026 10:00"
    Then the case detail is shown and the read is logged with actor "MUR-0219"
    When "MUR-0219" opens case "C-2026-0117" at "18 Dec 2026 00:01"
    Then access is refused with "Cover period ended"

  @REQ-047
  Scenario: The wakeel cannot be assigned as deputy and a referral is recorded
    When Ms. Maha tries to assign deputy cover to Ms. Latifa
    Then the system refuses with "Deputy cover must hold the murshida role"
    When Ms. Maha records a referral to "Al-Wafa Centre" dated "15 Dec 2026" with the outcome "Attended 2 sessions"
    Then the case history shows the referral and its outcome with their dates
    And Ms. Hessa's view of "C-2026-0117" shows no referral

  @REQ-026
  Scenario: Closing a case is time-stamped and the caregiver receives nothing
    Given Sara holds a "pickup" delegation for Lama
    When Ms. Maha changes the status of "C-2026-0117" to "Monitoring" on "20 Dec 2026"
    And Ms. Maha changes the status to "Closed" on "10 Jan 2027" and shares "Attendance and quiz scores back to baseline."
    Then the status history contains "Monitoring · 20 Dec 2026" and "Closed · 10 Jan 2027"
    And Noura and Khalid see the closing update in Lama's child thread
    And Sara sees no counseling update
    And Ms. Hessa sees "Closed · 10 Jan 2027"
