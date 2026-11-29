@UC-09
Feature: Declare a special circumstance confidentially
  As a guardian I want to declare my child's circumstance confidentially so that she
  receives support, while only the murshida sees the details.

  Background:
    Given the declaration window for "Al-Yasmeen Primary School for Girls" is open from "01 Dec 2026" to "17 Dec 2026"
    And Noura is signed in as a guardian of Lama
    And Ms. Maha is the murshida of "Al-Yasmeen Primary School for Girls"

  @REQ-022
  Scenario: Guardian submits a declaration with consent and it reaches the murshida only
    When Noura opens "Lama · Confidential declaration"
    Then the purpose notice version "CIR-1.0" is shown before the fields
    When Noura selects "Parent working away from home for extended periods"
    And Noura attaches "employer-letter.pdf" of 210 KB
    And Noura ticks the consent box and submits at "07 Dec 2026 20:14"
    Then declaration "D-2026-0042" has status "Submitted"
    And consent is stored as "Noura · 07 Dec 2026 20:14 · notice CIR-1.0"
    And "D-2026-0042" appears in Ms. Maha's declarations queue
    And "D-2026-0042" does not appear in any form list or in any other staff console

  @REQ-022
  Scenario: A declaration cannot be submitted without consent
    When Noura completes the declaration fields without ticking the consent box
    Then the "Submit" button is disabled
    When the declaration is posted to the API without consent
    Then the request is rejected with "Consent required"
    And no declaration is stored for Lama

  @REQ-023
  Scenario Outline: Each role sees only what it is allowed to see about the declaration
    Given declaration "D-2026-0042" for Lama is "Verified"
    And Ms. Maha has enabled the 'needs care' flag for Lama for Ms. Hessa only
    When <user> with role <role> looks up Lama
    Then <user> sees <visible>
    And <user> does not see <hidden>

    Examples:
      | user        | role | visible                              | hidden                                   |
      | Ms. Maha    | MUR  | category, text and attachment        | a "Restricted to the murshida" message   |
      | Ms. Hessa   | TCH  | the 'needs care' marker              | category, text and attachment            |
      | Ms. Latifa  | WKL  | no declaration and no marker         | category, text, attachment and marker    |
      | Sara        | CG   | no declaration and no marker         | category, text, attachment and marker    |

  @REQ-023
  Scenario: A teacher without an enabled flag sees nothing
    Given Ms. Maha has not enabled the 'needs care' flag for Lama for any teacher
    When Ms. Hessa opens the class "5-B" list
    Then no 'needs care' marker is shown beside Lama
    When Ms. Hessa requests the URL of "D-2026-0042"
    Then she sees "Restricted to the murshida"
    And the attempt is written to the audit log with actor "Ms. Hessa"

  @REQ-023
  Scenario: The mudir sees school-level counts with values below 5 hidden
    Given the verified declarations are "Low income: 9", "Orphan: 6", "Parent working away: 3" and "Parent deployed at the border: 2"
    When Ms. Nouf opens "Care overview"
    Then she sees "Low income: 9" and "Orphan: 6"
    And she sees "Parent working away: <5" and "Parent deployed at the border: <5"
    And no student name, class or grade is shown
    When Ms. Nouf requests the list of declared students
    Then she sees "Circumstance details are restricted to the murshida"

  @REQ-024
  Scenario: The murshida verifies a declaration and records support with dates
    Given declaration "D-2026-0042" has status "Submitted"
    When Ms. Maha marks it "Verified" at "08 Dec 2026 08:12"
    And Ms. Maha adds the support entry "Weekly check-in, Sundays" dated "13 Dec 2026"
    And Ms. Maha adds the support entry "Place in after-school homework club" dated "13 Dec 2026"
    Then the declaration shows "Verified · 08 Dec 2026 08:12 · Ms. Maha"
    And it lists 2 support entries each dated "13 Dec 2026"
    And Noura's app shows the status "Verified"

  @REQ-022 @REQ-023
  Scenario: Withdrawing consent stops processing and is logged
    Given declaration "D-2026-0042" is "Verified" and Ms. Hessa has the 'needs care' flag for Lama
    When Noura withdraws consent at "05 Jan 2027 18:30"
    Then "D-2026-0042" has status "Withdrawn"
    And Ms. Maha cannot add a new support entry to "D-2026-0042"
    And Ms. Hessa no longer sees a 'needs care' marker beside Lama
    And the audit log contains "Consent withdrawn by Noura · 05 Jan 2027 18:30"
