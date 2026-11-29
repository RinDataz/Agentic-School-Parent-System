# UC-02 Check on all children at a glance
| | |
|---|---|
| Primary actor | Parent / guardian (PAR): Noura |
| Supporting actors | Co-guardian (PAR): Khalid; Noor (mocked system of record for attendance and grades); teachers who publish assignments and comments (Ms. Hessa at Al-Yasmeen) |
| Level | User goal |
| Trigger | Noura opens the app during her lunch break at work (Sunday 29 Nov 2026, 12:30). |
| Preconditions | 1. Noura is signed in and linked to Lama and Faisal (UC-01). 2. Mock Noor data was last synced at 12:15. 3. Pending items exist: Lama has an unexcused absence on Wed 25 Nov; Faisal has a school-trip permission form due Wed 2 Dec. |
| Success guarantee | Without tapping, Noura has seen whether anything needs her across both children; she has opened any item's action in one tap; every attendance and grade figure she saw carried its Noor source and sync time. |
| Covers | REQ-004, REQ-005, REQ-006, REQ-007, REQ-033, REQ-035, REQ-037, REQ-040 |

## Stakeholders & interests
- **Noura (working mother):** wants to know in under 30 seconds whether either child needs her today, without opening Noor, Madrasati or a chat group.
- **Khalid (travelling father):** wants the same picture from abroad, and wants items Noura has already handled not to nag him.
- **Abu Fahad (58, five children):** needs large text, few choices and one line per child.
- **Ms. Hessa (teacher):** wants her grades and comments to reach the parent as she wrote them, with no second entry outside Noor.
- **Ms. Nouf (mudira):** wants figures that match Noor so parents don't dispute numbers that differ between systems.

## Main success scenario
1. Noura opens the app.
2. The system shows the home screen, with no tap needed, within 3 seconds on a 4G connection:
   - a header "2 things need you";
   - the cross-child inbox sorted by deadline: (a) "Lama · Absence on Wed 25 Nov has no excuse · Excuse by Mon 30 Nov" with the button "Submit excuse"; (b) "Faisal · Trip permission form · Due Wed 2 Dec" with the button "Open form";
   - below it, one card per child: "Lama · Today: Present" and "Faisal · Today: Present", each labelled "Source: Noor · synced 12:15".
3. Noura reads the two items and taps the card "Lama".
4. The system opens Lama's summary on one screen with four sections:
   - "Today's attendance": Present, periods 1–4 so far · Source: Noor · synced 12:15;
   - "Unexcused absences this term": 1 · Source: Noor · synced 12:15;
   - "Latest grades": Mathematics 18/20, Science 6/10, Arabic Language 19/20 · Source: Noor · synced 12:15;
   - "Due this week": 2 assignments ("Science: water cycle poster · Tue 1 Dec", "English: unit 4 workbook · Wed 2 Dec").
5. Noura taps "Latest grades".
6. The system lists every subject Lama takes this term with its latest grade and, where one exists, the teacher's comment: "Mathematics 18/20 · Ms. Hessa: 'Excellent work on fractions'". Subjects without a comment show the grade only. Each grade carries "Source: Noor · synced 12:15".
7. Noura goes back and taps "Absences".
8. The system lists each absence this term with its date, its periods and a status badge: "Wed 25 Nov · Periods 1–7 · Unexcused" and "Tue 3 Nov · Periods 1–2 · Excused".
9. Noura goes back and taps "Timetable".
10. The system shows Lama's weekly timetable for 5 days (Sunday to Thursday) with subject per period, and below it the school calendar with upcoming items: "Mid-term exams: Sun 6 Dec – Thu 10 Dec", "Holiday: Thu 17 Dec", "Open day: Tue 22 Dec".
11. Noura returns home and taps "Submit excuse" on item (a).
12. The system opens the excuse form for Lama's 25 Nov absence directly (continues in UC-03). The whole check from step 1 to step 10 took Noura under 30 seconds of reading per child.

## Extensions
- **2a. Nothing needs Noura:** the system shows "All clear" with a check icon and the time of the last update, above the child cards.
- **2b. Khalid already acted on an item:** Khalid submitted the trip form at 11:58. On Noura's home the item no longer appears in the inbox; Faisal's card shows "Trip form submitted by Khalid · 11:58". Khalid's and Noura's inboxes are the same list for shared children.
- **2c. Noor has not synced for more than 2 hours:** the system still shows each figure with its last sync label ("Source: Noor · synced 07:05") and adds the banner "School data may be out of date. Last update 07:05." It never shows a figure without a source and time.
- **2d. A figure has no sync time:** the mock Noor feed returns Faisal's attendance without a sync time. The system shows "Not available from Noor" instead of the figure, rather than an unlabelled number.
- **2e. Noura is offline:** the system shows the last cached home screen with the banner "You are offline · Updated 12:15"; action buttons that need the school (for example "Submit excuse") open a saved draft that is sent when the connection returns (see UC-03, extension 9a).
- **2f. More than 10 pending items:** the inbox shows the 5 nearest deadlines and "Show all 12"; the header count is always the full number.
- **2g. Abu Fahad uses easy mode:** the system shows base text of at least 20px, one row per child with a single status ("Needs you" or "All clear") and an icon, and at most 4 home actions ("My children", "Excuses", "Messages", "Pickup"). Every task in this use case remains reachable from those rows.
- **4a. A section has no data:** "Due this week" shows "No assignments due this week" instead of an empty area.
- **6a. A grade has a comment longer than 2 lines:** the system shows the first 2 lines and "Read more"; the full comment opens in place.
- **8a. An excuse is under review:** the badge reads "Excuse submitted" until the wakeela decides; then "Excused" or "Rejected" with the reason.
- **\*a. Sara (caregiver) has "view" permission for Lama:** her home shows only Lama, with today's attendance, the timetable and pickups; grades, assignments, excuse actions, the household inbox and messages are not shown, and Faisal does not appear. (Related: REQ-002, REQ-034)

## Business rules
- BR-1. The home screen shows, with zero taps, whether anything needs the guardian across all their children, and every item opens its action in one tap. (REQ-035)
- BR-2. The home inbox lists items that need parent action across all linked children and schools, sorted by nearest deadline first, and shows "All clear" when there are none. An item completed by one guardian closes for every guardian of that child. (REQ-037)
- BR-3. Each child's summary shows, on one screen, today's attendance, unexcused absences this term, the latest grades and assignments due this week. (REQ-004)
- BR-4. The grades view lists every subject the child takes this term, with the teacher's comment when one exists. (REQ-005)
- BR-5. Each absence is listed with its date, periods and one of four statuses: Unexcused, Excuse submitted, Excused, Rejected. (REQ-006)
- BR-6. The timetable shows 5 school days; the calendar shows upcoming exams, holidays and events. (REQ-007)
- BR-7. Noor is the system of record for attendance and grades. No attendance or grade figure is shown without a "Source: Noor · synced HH:MM" label; if the sync time is unknown, the figure is not shown. (REQ-040)
- BR-8. Easy mode uses base text of at least 20px, short Arabic labels with icons, one row per child with a status and at most 4 home actions, and keeps every task reachable. (REQ-033)
- BR-9. An inbox item's deadline comes from its source: the form's own deadline, or, for an unexcused absence, the school's configured excuse window (mock value: 3 school days after the absence; to be confirmed with V-01/V-03). (REQ-037)
- BR-10. Performance targets for the prototype: home rendered within 3 seconds on 4G; checking one child's status (grades, absences, homework) in under 30 seconds from opening the app (discovery metric). (REQ-035)

## UI notes for design (Stage 4)
- Frames needed: home with pending items, home "All clear", child summary, grades by subject, absence list with badges, timetable and calendar, offline and stale-data banners, easy-mode home.
- Zero taps on home: the pending count, every pending item's child, title and deadline, its action button, and each child's today status with its Noor label must be visible above the fold for 2 children and up to 3 items.
- Badge set for absences (Unexcused, Excuse submitted, Excused, Rejected) must differ by icon and text, not colour alone, and meet 4.5:1 contrast.
- The "Source: Noor · synced HH:MM" label is a reusable component placed next to every attendance and grade figure; design its stale (>2 hours) and missing variants.
- RTL: the inbox list, child cards and timetable columns run right to left (Sunday at the right); times, dates and grades like "18/20" stay as LTR runs.
- Easy mode: one row per child at 20px or more, with 4 large home actions and no horizontal scrolling.
