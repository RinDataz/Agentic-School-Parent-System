@UC-06
Feature: Pick up a child early with a gate pass
  As a guardian or authorized caregiver
  I want to book an early pickup and receive a secure gate pass
  So that my child leaves school only with the named adult, at the approved time

  Background:
    Given "Noura" and "Khalid" are linked guardians of "Lama", Grade 5, class "5/2", at "Al-Yasmeen Primary School for Girls"
    And Sara holds an active "Pickup" delegation for "Lama" from "2026-12-08 07:00" to "2026-12-08 14:00"
    And school hours on "2026-12-08" are "07:00" to "13:00"
    And Ms. Latifa is the wakeel shuoon al-tullab
    And Umm Saad is signed in to the gate console on "Gate 1"

  @REQ-011 @REQ-012 @REQ-039
  Scenario: Noura requests a pickup, the wakeel approves, and Sara collects Lama at the gate
    Given the current time is "2026-12-08 09:40"
    When Noura requests a pickup for "Lama" on "2026-12-08" at "11:00" with reason "Medical appointment" and collector "Sara"
    Then Ms. Latifa's "Today's pickups" queue shows "Lama · 5/2", requester "Noura (mother)", collector "Sara (caregiver)", time "11:00" and reason "Medical appointment"
    When Ms. Latifa taps "Approve" at "09:52"
    Then a signed, single-use pass is issued for child "Lama" and collector "Sara" valid from "11:00" to "12:00"
    And the pass with its QR code appears only in Sara's app
    And Noura and Khalid receive "Pickup approved: Sara collects Lama, 11:00–12:00"
    When the time is "11:18" and Umm Saad scans the live QR code on Sara's phone
    Then the gate console shows "VALID" with "Lama", "Grade 5", "Class 5/2" and "Collector: Sara"
    And the gate console shows "Check the collector's national ID"
    And the gate console shows no grades, messages, cases or circumstances
    When Umm Saad taps "Confirm handover" at "11:21"
    Then the pass state is "Used"
    And the audit log has a "handover" entry with time "11:21", gate user "Umm Saad", collector "Sara" and child "Lama"
    And Noura and Khalid receive "Lama left school with Sara at 11:21"

  @REQ-011
  Scenario: The caregiver requests a pickup herself and the wakeel rejects it with a reason
    Given the current time is "2026-12-08 09:00"
    When Sara opens "Request pickup" on Lama's card
    Then the collector is fixed to "Sara" and can't be changed
    When Sara requests a pickup for "Lama" at "10:30" with reason "Family matter"
    And Ms. Latifa taps "Reject" without entering a reason
    Then the rejection is blocked with "A reason is required"
    When Ms. Latifa rejects with reason "Maths exam in period 4. Please request 12:00 instead."
    Then the request state is "Rejected"
    And Sara and Noura see the reason "Maths exam in period 4. Please request 12:00 instead."
    And no pass is issued

  @REQ-045
  Scenario: The pass and last status work with no connectivity on the collector's phone
    Given Sara's pass for "Lama" valid "11:00" to "12:00" was issued at "09:52"
    And Sara's phone is in airplane mode
    When Sara opens the pass at "11:18"
    Then the pass is shown with "Collector: Sara" and a QR code that refreshes every 30 seconds
    And the banner shows "Offline · pass saved 09:52"
    And Lama's status card shows "Updated at 09:52"
    When Umm Saad scans the QR code
    Then the gate console shows "VALID"

  @REQ-012
  Scenario Outline: Replayed, expired, early or screenshot passes are rejected and logged
    Given Sara's pass for "Lama" is valid "11:00" to "12:00"
    And <precondition>
    When Umm Saad scans <presented code> at "<time>"
    Then the gate console shows "<result>"
    And the "Confirm handover" button is not shown
    And the audit log has a "scan rejected" entry with reason "<reason>", gate user "Umm Saad" and time "<time>"

    Examples:
      | precondition                                         | presented code                         | time  | result                             | reason         |
      | the pass was used for a handover at "11:21"          | the live QR code on Sara's phone       | 11:40 | REJECTED · Already used at 11:21   | already used   |
      | the pass has not been used                           | the live QR code on Sara's phone       | 12:05 | REJECTED · Expired at 12:00        | expired        |
      | the pass has not been used                           | the live QR code on Sara's phone       | 10:45 | NOT YET VALID · from 11:00         | not yet valid  |
      | a screenshot of the pass was taken at "11:10"        | the screenshot forwarded to another phone | 11:15 | REJECTED · Not a live pass      | stale code     |

  @REQ-012 @REQ-042
  Scenario: A pass is rejected at the gate after the delegation is revoked
    Given Sara's pass for "Lama" is valid "11:00" to "12:00"
    And Noura revoked Sara's caregiver access for "Lama" at "11:05"
    When Umm Saad scans the live QR code on Sara's phone at "11:15"
    Then the gate console shows "REJECTED · Revoked"
    And the scan is logged with reason "revoked"
    And Noura receives "No collector is booked for Lama"

  @REQ-042 @REQ-011
  Scenario: A guardian flagged 'no pickup' can't request a pickup or appear on a pass
    Given Ms. Latifa has set a "no pickup" flag on "Khalid" for "Lama"
    When Khalid opens Lama's card
    Then no "Request pickup" action is shown
    When Khalid sends a pickup request for "Lama" directly to the server
    Then the request is refused with "Not available for this child. Contact the school."
    And the attempt is logged
    When Noura opens "Request pickup" for "Lama"
    Then the collector list shows "Noura" and "Sara" and does not show "Khalid"

  @REQ-039
  Scenario: The gate stops a handover when the collector's ID doesn't match, and can't open other data
    Given Sara's pass for "Lama" is valid "11:00" to "12:00"
    When Umm Saad scans the live QR code at "11:20" and the gate console shows "VALID"
    And Umm Saad taps "ID doesn't match"
    Then the pass state is "Suspended"
    And Lama is not marked as handed over
    And Ms. Latifa receives an urgent alert "Pickup stopped at Gate 1 for Lama"
    And Noura receives "The pickup for Lama was stopped at the gate. Contact the school."
    When Umm Saad opens a link to Lama's grades
    Then access is refused with "Not available for the gate role"
    And the refusal is logged
