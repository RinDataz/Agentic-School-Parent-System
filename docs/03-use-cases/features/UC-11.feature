@UC-11
Feature: Oversee the school from the mudir console
  As the mudira I want to see exceptions, communicate with parents, manage staff
  and keep the school's records compliant, without reading confidential details.

  Background:
    Given Ms. Nouf is signed in as mudira of "Al-Yasmeen Primary School for Girls"
    And mock data for 412 students and 22 staff is loaded

  @REQ-029
  Scenario: The exceptions dashboard shows owned exceptions and no per-parent metrics
    Given 4 excuses have been pending for more than 1 school day in Ms. Latifa's queue
    And case "C-2026-0117" owned by Ms. Maha has had no update for 7 days
    And the form "Science museum trip – permission (5-B)" closed with 1 of 25 not returned
    When Ms. Nouf opens "Exceptions" on "13 Dec 2026 10:00"
    Then she sees the lists "Chronic absentees", "Excuses pending over 1 school day", "Staff replies past expected time", "Overdue counseling cases", "Forms not returned before deadline" and "Today's pickups"
    And "Excuses pending over 1 school day" shows 4 items linked to owner Ms. Latifa
    And "Overdue counseling cases" shows "C-2026-0117" linked to owner Ms. Maha without the student's name or any note
    And no list shows a figure for an individual parent

  @REQ-030
  Scenario: A grade announcement reaches only its targets and shows a read rate
    When Ms. Nouf publishes "Mid-year exams for Grade 5 begin Sunday 03 Jan 2027." to grade "5"
    Then the guardians of the 75 Grade 5 students receive it
    And Noura and Khalid each receive it for Lama
    And no guardian of a Grade 4 or Grade 6 student receives it
    When guardians of 48 of the 75 students have read it
    Then Ms. Nouf sees "Read rate: 64% · 48 of 75 students"

  @REQ-031 @REQ-034 @REQ-017
  Scenario: A removed staff member is refused and the role change is logged
    Given account "T-0417" holds the teacher role for class "5-B"
    When Ms. Nouf removes the teacher role from "T-0417" at "13 Dec 2026 10:10"
    Then the audit log contains a role-change entry with actor "Ms. Nouf" and time "13 Dec 2026 10:10"
    When "T-0417" requests class "5-B" at "13 Dec 2026 10:30"
    Then the request is refused with "Access ended"

  @REQ-031
  Scenario: Published visit slots become bookable in the parent app
    When Ms. Nouf publishes 6 slots of 20 minutes on "15 Dec 2026" from "10:00" to "12:00"
    Then Noura sees 6 bookable slots in the parent app
    When Noura books the slot at "10:20"
    Then Khalid and other parents are no longer offered the slot at "10:20"
    And Ms. Nouf sees "1 of 6 booked"

  @REQ-034
  Scenario Outline: Each role is restricted to its own data
    When <user> with role <role> requests <resource>
    Then the request is refused with <message>

    Examples:
      | user       | role | resource                                  | message                                          |
      | Noura      | PAR  | grades of a student who is not her child  | "Not available"                                  |
      | Sara       | CG   | Lama's grades under a 'pickup' delegation | "Outside your delegated access"                  |
      | Ms. Hessa  | TCH  | the register of class "5-C"               | "You are not assigned to this class"             |
      | Umm Saad   | GATE | Lama's messages                           | "The gate sees pass data only"                   |
      | Ms. Latifa | WKL  | case "C-2026-0117" notes                  | "The wakeel role cannot see counseling details"  |
      | Ms. Nouf   | MUD  | declaration "D-2026-0042"                 | "Circumstance details are restricted to the murshida" |

  @REQ-017
  Scenario: The audit log records sensitive reads, cannot be edited and is visible only to the mudir
    Given Ms. Maha read declaration "D-2026-0042" at "08 Dec 2026 08:05"
    When Ms. Nouf filters the audit log by "Reads of circumstance, case and attachment records"
    Then she sees the entry "08 Dec 2026 08:05 · Ms. Maha · read · Declaration D-2026-0042"
    And the entry offers no edit or delete action
    And a direct request to change the entry is rejected
    And the integrity badge shows "Integrity verified"
    When Ms. Latifa opens the audit log
    Then she sees "Only the mudir can view the audit log"
    And her refused attempt is logged

  @REQ-048 @REQ-017
  Scenario: The retention job purges an expired excuse attachment under a mock clock and logs it
    Given excuse "E-2026-0311" for Lama was decided on "10 Dec 2026" with the attachment "medical-report.jpg"
    And excuse attachments are retained for 90 days after the decision
    When the mock clock is advanced to "11 Mar 2027 02:00" and the retention job runs
    Then the attachment "medical-report.jpg" no longer exists
    And excuse "E-2026-0311" shows "Attachment removed – retention period ended"
    And the audit log contains "11 Mar 2027 02:00 · Retention job · purged · E-2026-0311 attachment"
