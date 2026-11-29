@UC-05
Feature: Delegate a caregiver
  As a guardian who can't always reach the school
  I want to give a verified adult time-limited permission for one child
  So that pickups and follow-ups happen without me, under my control

  Background:
    Given "Noura" and "Khalid" are linked guardians of "Lama" at "Al-Yasmeen Primary School for Girls"
    And "Lama" is in Grade 5, class "5/2"
    And Noura is signed in with the simulated national single sign-on
    And no restriction flag is set on "Lama"'s custody record
    And the simulated identity service holds "Sara", born 2004-03-15, with mobile "0500001234"
    And the current time is "2026-12-07 20:10"

  @REQ-002
  Scenario: Noura delegates pickup for today to a verified adult and Khalid is notified
    When Noura opens "Add a caregiver" on Lama's card
    And Noura chooses permission "Pickup" with window "2026-12-08 07:00" to "2026-12-08 14:00"
    And Noura sends an invitation to mobile "0500001234"
    Then the delegation state is "Invited"
    When Sara opens the invitation and signs in with the simulated national single sign-on at "2026-12-07 20:25"
    Then the system confirms Sara is 22 years old
    And Sara sees the scope "You can see Lama's attendance, timetable and pickups. You can't see grades, messages or cases."
    When Sara taps "Accept"
    Then the delegation state is "Active" for "Lama" only, permission "Pickup", from "2026-12-08 07:00" to "2026-12-08 14:00"
    And Khalid receives the notification "Noura added Sara as a caregiver for Lama: pickup, Tue 8 Dec 07:00–14:00"
    And the audit log has an entry "delegation granted" with grantor "Noura", caregiver "Sara", child "Lama" and time "2026-12-07 20:25"
    When the time is "2026-12-08 09:30"
    And Sara requests a pickup for "Lama" on "2026-12-08" at "11:00"
    Then the request is accepted with state "Pending"
    When Sara requests a pickup for "Lama" on "2026-12-09" at "11:00"
    Then the request is refused with "Outside your caregiver window (Tue 8 Dec, 07:00–14:00)"
    And the refusal is logged

  @REQ-002
  Scenario: An under-18 person can't be added as a caregiver
    Given the simulated identity service holds "Faisal", born 2013-05-02, with mobile "0500005678"
    When Noura invites mobile "0500005678" as a "Pickup" caregiver for "Lama" for "2026-12-08 07:00" to "2026-12-08 14:00"
    And Faisal signs in with the simulated national single sign-on
    Then the delegation state is "Refused – under 18"
    And Noura sees "Caregivers must be 18 or over"
    And Faisal has no access to Lama's data
    And the audit log has an entry "delegation refused: under 18"

  @REQ-002
  Scenario: A caregiver who never verifies gets no access
    When Noura invites mobile "0500001234" as a "Pickup" caregiver for "Lama" at "2026-12-07 20:10"
    And nobody signs in with the invitation before "2026-12-08 20:10"
    Then the delegation state is "Expired – not verified"
    And Noura sees "Sara didn't verify. Send a new invitation?"
    And no access to "Lama" was ever granted to Sara

  @REQ-003
  Scenario: Noura revokes the delegation mid-window and Sara loses access immediately
    Given Sara holds an active "Pickup" delegation for "Lama" from "2026-12-08 07:00" to "2026-12-08 14:00"
    And Sara holds an approved pickup pass for "Lama" valid "11:00" to "12:00"
    And the current time is "2026-12-08 10:30"
    When Noura taps "Revoke" on Sara's caregiver row and confirms
    Then within 5 seconds the delegation state is "Revoked"
    And Sara's next request for Lama's data is refused
    And Sara's pickup pass for "Lama" has state "Revoked"
    And Sara receives "Your access for Lama has ended"
    And Khalid receives "Noura revoked Sara's caregiver access for Lama"
    And the audit log shows "delegation granted" by "Noura" and "delegation revoked" by "Noura" at "2026-12-08 10:30"

  @REQ-042
  Scenario: A guardian flagged 'no pickup' can't delegate pickup, and a flagged person can't be added
    Given Ms. Latifa has set a "no pickup" flag on "Khalid" for "Lama"
    And Ms. Latifa has set a "no contact" flag on "the holder of mobile 0500009999" for "Lama"
    When Khalid opens "Add a caregiver" on Lama's card
    Then the permission "Pickup" is disabled with "Not available for this child. Contact the school."
    When Khalid sends a "Pickup" delegation request for "Lama" directly to the server
    Then the request is refused and the attempt is logged
    When Noura invites mobile "0500009999" as a "Pickup" caregiver for "Lama"
    And the invitee signs in with the simulated national single sign-on
    Then the delegation is refused with "This person can't be added for Lama. Contact the school."
    And the refusal message reveals no restriction detail
    And Ms. Latifa's queue shows a "refused delegation attempt" item for "Lama"

  @REQ-042 @REQ-002
  Scenario: A second guardian flagged 'no contact' is not notified of a grant
    Given Ms. Latifa has set a "no contact" flag on "Khalid" for "Lama"
    When Noura delegates "View" for "Lama" to Sara for "2026-12-08 07:00" to "2026-12-08 14:00" and Sara accepts
    Then Khalid receives no notification
    And the audit log has an entry "notification skipped: restriction" for "Khalid"
    And Sara can see Lama's attendance, timetable and pickups
    And Sara can't see Lama's grades, messages, forms or cases
    And Sara has no "Request pickup" action
