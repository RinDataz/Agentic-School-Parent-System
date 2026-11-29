@UC-01
Feature: Join the app and link the household
  As a guardian of children in government schools
  I want one sign-in that links all my children and my co-guardian
  So that our household sees every child without separate logins

  Background:
    Given the mock Noor guardian record lists "Noura" and "Khalid" as guardians of "Lama" and "Faisal"
    And "Lama" is in Grade 5 at "Al-Yasmeen Primary School for Girls"
    And "Faisal" is in Grade 8 at "Al-Fajr Intermediate School for Boys"
    And the current privacy notice is version "1.0"

  @REQ-001 @REQ-041 @REQ-032
  Scenario: First sign-in shows the privacy notice, records consent and links both children
    Given Noura opens the app for the first time
    Then the welcome screen is shown in Arabic with right-to-left layout
    When Noura signs in with the simulated national single sign-on
    Then the privacy notice version "1.0" is shown before any child data is loaded
    When Noura taps "I have read the notice"
    And Noura turns on the consent "Receive school surveys in the app"
    And Noura leaves the consent "Share anonymous usage data to improve the app" off
    And Noura taps "Continue"
    Then the acknowledgement is stored with notice version "1.0" and time "2026-11-29 19:42"
    And the consent "Receive school surveys in the app" is stored as "given" with version "1.0"
    And the consent "Share anonymous usage data to improve the app" is stored as "declined" with version "1.0"
    And Noura sees 2 child cards: "Lama" and "Faisal"
    And each child card shows "Source: Noor · synced 19:40"
    And Noura is not asked to sign in again to view either child

  @REQ-036
  Scenario: The co-guardian joins with his own sign-in and gets his own read status
    Given Noura has joined and is linked to "Lama" and "Faisal"
    And Noura's household screen shows "Khalid, father, not joined yet"
    When Khalid signs in on his own phone with his own national ID
    And Khalid completes the privacy notice
    Then Khalid is linked to "Lama" and "Faisal" under his own account
    And Noura's household screen shows "Khalid, father, Joined"
    When Ms. Hessa sends a message in Lama's thread at "2026-11-30 10:00"
    And Noura reads it at "10:05"
    And Khalid reads it at "13:20"
    Then both guardians see the message in the same thread
    And Ms. Hessa sees the read times "Noura 10:05" and "Khalid 13:20" separately

  @REQ-001 @REQ-036
  Scenario: A child missing from the guardian record is not linked until the school confirms
    Given the Al-Fajr guardian record lists only "Khalid" for "Faisal"
    When Noura signs in and completes the privacy notice
    Then Noura sees 1 child card: "Lama"
    And Noura sees "Missing a child? Ask the school to add you to the guardian record."
    When Noura taps "Missing a child? Ask the school to add you to the guardian record."
    Then a link request appears in the Al-Fajr wakeel's queue
    And Noura sees "Request sent to Al-Fajr Intermediate School for Boys"
    And "Faisal" does not appear on Noura's home screen

  @REQ-041
  Scenario: Withdrawing a consent is logged and stops that processing
    Given Noura gave the consent "Receive school surveys in the app" with version "1.0"
    When Noura turns off "Receive school surveys in the app" in Settings > Privacy at "2026-12-01 08:00"
    Then the withdrawal is logged with time "2026-12-01 08:00" and version "1.0"
    And no school survey is shown to Noura after "2026-12-01 08:00"

  @REQ-041
  Scenario: Declining the privacy notice blocks access to child data
    Given Noura has signed in with the simulated national single sign-on
    When Noura taps "Not now" on the privacy notice
    Then no child data is loaded
    And Noura sees "You need to read the notice before using the app."

  @REQ-032
  Scenario: The onboarding screens switch to English and stay accessible
    Given Noura is on the welcome screen
    When Noura taps "English"
    Then every onboarding screen renders in English with left-to-right layout
    And an automated accessibility scan of the onboarding screens reports 0 serious violations
    And the result "2 children found" is announced to a screen reader as a live alert
