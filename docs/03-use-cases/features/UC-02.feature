@UC-02
Feature: Check on all children at a glance
  As a working parent of children in two schools
  I want to see with zero taps whether anything needs me
  So that I can check on every child without opening several apps

  Background:
    Given Noura is signed in and linked to "Lama" at "Al-Yasmeen Primary School for Girls" and "Faisal" at "Al-Fajr Intermediate School for Boys"
    And the mock Noor data was last synced at "12:15" on "2026-11-29"
    And Lama has the absence "Wed 25 Nov · Periods 1–7" with status "Unexcused"
    And Faisal has the form "Trip permission form" due "Wed 2 Dec"

  @REQ-035 @REQ-037 @REQ-040
  Scenario: Home shows every pending item across both children with zero taps
    When Noura opens the app at "12:30"
    Then without any tap she sees the header "2 things need you"
    And the inbox lists, in this order:
      | child  | item                                     | deadline   | action         |
      | Lama   | Absence on Wed 25 Nov has no excuse      | Mon 30 Nov | Submit excuse  |
      | Faisal | Trip permission form                     | Wed 2 Dec  | Open form      |
    And the child cards show "Lama · Today: Present" and "Faisal · Today: Present"
    And each attendance figure is labelled "Source: Noor · synced 12:15"
    When Noura taps "Submit excuse" on the Lama item
    Then the excuse form for Lama's absence on "Wed 25 Nov" opens

  @REQ-004 @REQ-005 @REQ-006 @REQ-007 @REQ-040
  Scenario: The child summary shows attendance, absences, grades, assignments and timetable
    When Noura taps the card "Lama"
    Then she sees on one screen the sections "Today's attendance", "Unexcused absences this term", "Latest grades" and "Due this week"
    And "Unexcused absences this term" shows "1" with "Source: Noor · synced 12:15"
    When Noura opens "Latest grades"
    Then every subject Lama takes this term is listed with its latest grade
    And "Mathematics 18/20" shows the comment "Excellent work on fractions" from Ms. Hessa
    And every grade shows "Source: Noor · synced 12:15"
    When Noura opens "Absences"
    Then she sees "Wed 25 Nov · Periods 1–7" with the badge "Unexcused"
    And she sees "Tue 3 Nov · Periods 1–2" with the badge "Excused"
    When Noura opens "Timetable"
    Then she sees 5 school days from Sunday to Thursday
    And the calendar shows "Mid-term exams: Sun 6 Dec – Thu 10 Dec"

  @REQ-037 @REQ-035
  Scenario: Home shows "All clear" when nothing needs the parent
    Given Lama's absence on "Wed 25 Nov" has status "Excused"
    And Khalid submitted the "Trip permission form" for Faisal at "11:58"
    When Noura opens the app
    Then without any tap she sees "All clear"
    And Faisal's card shows "Trip form submitted by Khalid · 11:58"

  @REQ-040
  Scenario: A figure without a sync time is never shown
    Given the mock Noor feed returns Faisal's attendance for today without a sync time
    When Noura opens the app
    Then Faisal's card shows "Not available from Noor" instead of an attendance status
    And no attendance or grade figure on any screen appears without a "Source: Noor · synced HH:MM" label

  @REQ-033
  Scenario: Easy mode shows one row per child with large text and at most 4 home actions
    Given Abu Fahad is signed in and linked to 5 children
    When Abu Fahad turns on easy mode
    Then the base text size is at least 20px
    And the home screen shows 5 rows, one per child, each with a status "Needs you" or "All clear" and an icon
    And the home screen shows at most 4 actions: "My children", "Excuses", "Messages", "Pickup"
    And every task in this feature can be reached from the easy-mode home screen
