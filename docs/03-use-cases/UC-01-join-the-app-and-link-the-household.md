# UC-01 Join the app and link the household
| | |
|---|---|
| Primary actor | Parent / guardian (PAR): Noura, mother, 38, primary guardian |
| Supporting actors | Co-guardian (PAR): Khalid; simulated national single sign-on service; Noor (mocked system of record for enrolment and the guardian record); Al-Yasmeen wakeela shuoon al-tullab Ms. Latifa (only when a link must be corrected) |
| Level | User goal |
| Trigger | Noura installs the parent app for the first time and taps "Sign in". |
| Preconditions | 1. Noura has a national ID registered with the simulated national single sign-on. 2. Lama (Grade 5, Al-Yasmeen Primary School for Girls) and Faisal (Grade 8, Al-Fajr Intermediate School for Boys) are enrolled in the mock Noor data. 3. The mock guardian record lists Noura and Khalid as guardians of both children. 4. The device is online. |
| Success guarantee | Noura holds one account that shows both children; her acknowledgement of the privacy notice and each consent choice are stored with time and notice version; Khalid is linked to the same children with his own sign-in and his own read status; the app is shown in Arabic, right to left, unless Noura chose English. |
| Covers | REQ-001, REQ-036, REQ-041, REQ-032 |

## Stakeholders & interests
- **Noura (primary guardian):** wants one sign-in that shows both children in two schools, and wants to know what is done with her family's data before she uses the app.
- **Khalid (co-guardian):** travels for work; wants his own access and his own notifications, not a shared password with Noura.
- **Lama and Faisal (children):** their records must reach only their own guardians.
- **Ms. Latifa (wakeela) and the Al-Fajr wakeel:** want no manual account creation; links come from the guardian record, and any correction is checked against it.
- **Ms. Nouf (mudira):** wants a defensible record of consent for the school's use of the app.
- **Abu Fahad (58, father of five):** needs the first-use flow to work at a base text size of 20px or more.

## Main success scenario
1. Noura opens the app. The system shows the welcome screen in Arabic, right to left, with a language switch "English" in the top corner and one button: "Sign in with the national single sign-on (simulation)".
2. Noura taps "Sign in with the national single sign-on (simulation)".
3. The system hands over to the simulated sign-on screen, which asks for her national ID and shows a 2-digit matching number.
4. Noura confirms the matching number in the simulated sign-on screen.
5. The system receives her verified identity (name "Noura", national ID ending 4417) and, before any child data is loaded, shows the privacy notice "How we use your family's data" (version 1.0): what is collected, why, who at school can see it, how long it is kept and how to withdraw consent.
6. Noura scrolls to the end of the notice and taps "I have read the notice".
7. The system shows the optional consents as separate switches, all off by default: "Receive school surveys in the app" and "Share anonymous usage data to improve the app". It states that the app works without them.
8. Noura turns on "Receive school surveys in the app", leaves the other off, and taps "Continue".
9. The system stores the acknowledgement and each consent choice with the time (29 Nov 2026, 19:42), the notice version (1.0) and Noura's ID, then looks up the mock guardian record in Noor for her national ID.
10. The system shows "We found 2 children linked to you": a card for Lama (Grade 5, Al-Yasmeen Primary School for Girls) and a card for Faisal (Grade 8, Al-Fajr Intermediate School for Boys), each labelled "Source: Noor · synced 19:40", and lists the other guardian on record: "Khalid, father, not joined yet".
11. Noura taps "Confirm" on the found children.
12. The system links both children to Noura's account and asks "Text size": "Standard" or "Larger (easy mode)".
13. Noura chooses "Standard".
14. The system opens the home screen showing both children with no further login.
15. Later, Khalid installs the app on his own phone and repeats steps 1–13 with his own national ID.
16. The system links Khalid to Lama and Faisal from the same guardian record, gives him his own account and notification settings, and marks him "Joined" on Noura's household screen. Message threads for each child are shared; read status is kept per guardian.

## Extensions
- **1a. Noura prefers English:** Noura taps "English". The system re-renders every screen left to right in English and stores the preference; she can switch back from Settings > Language at any time.
- **1b. Noura uses a screen reader:** every control in steps 1–14 has an accessible name; the reading order follows the right-to-left visual order; the result of step 10 ("2 children found") is announced as a live alert.
- **3a. Sign-on fails or is cancelled:** the system returns to the welcome screen with "Sign-in was not completed. No data was shared. Try again." No account is created.
- **3b. No connectivity:** the system shows "You are offline. Sign-in needs a connection." with a "Try again" button, and stores nothing.
- **6a. Noura taps "Not now" on the privacy notice:** the system does not load any child data and returns to the welcome screen with "You need to read the notice before using the app."
- **7a. Noura turns on no optional consent:** the system stores both choices as "declined" with time and version, and the app works fully, except that school surveys are not shown in the app.
- **9a. No child found for Noura's national ID:** the system shows "We couldn't find children linked to your ID. Your child's school can add you to the guardian record." with each school's office phone number. Noura cannot add a child herself.
- **9b. Only one child found:** the guardian record at Al-Fajr lists only Khalid for Faisal. The system shows Lama only, with "Missing a child? Ask the school to add you to the guardian record." Noura taps it; the system sends a link request to the Al-Fajr wakeel, who checks it against the guardian record before Faisal appears. Noura sees "Request sent to Al-Fajr Intermediate School for Boys".
- **9c. A restriction flag applies to a guardian:** the school has entered a "no pickup" or "no contact" flag for a guardian. The system still links that guardian to the child, applies the flag in every flow (for example, no pickup action is shown), and never shows the reason to that guardian or to the other guardian.
- **9d. Sara (older sister, 22) signs in:** the guardian record does not list her. The system shows "You are not listed as a guardian. A guardian can give you access to a child from the household screen." No child data is shown.
- **12a. Abu Fahad chooses "Larger (easy mode)":** the system raises base text to at least 20px, shows one row per child with a status and at most 4 home actions; he can change this later in Settings.
- **16a. Khalid has not joined after 7 days:** Noura can tap "Remind Khalid" on the household screen; the system sends one SMS invitation to the mobile number held for Khalid in the guardian record (at most one reminder per 7 days). Until he joins, his read status is shown to staff as "Not joined".
- **\*a. Noura withdraws a consent later:** in Settings > Privacy, Noura turns off "Receive school surveys in the app". The system stops showing surveys from that moment and logs the withdrawal with time and notice version.
- **\*b. The privacy notice changes to version 1.1:** on her next opening, the system shows the changes and asks again for any consent whose purpose changed, before loading child data.

## Business rules
- BR-1. One sign-in through the simulated national single sign-on gives access to every child linked to that guardian in government schools; there is no per-school or per-child login. (REQ-001)
- BR-2. Children are linked only from the guardian record held in Noor (mocked). A parent cannot claim a child; a missing link is corrected by the school. (REQ-001, REQ-036)
- BR-3. Each child can have two or more linked guardians, each with their own sign-in, shared message threads and an individual read status. (REQ-036)
- BR-4. The privacy notice is shown in Arabic first, before any child data loads, and must be acknowledged before first use. (REQ-041)
- BR-5. Consent for each consent-based purpose is recorded separately with time, notice version and guardian ID; it is off by default and can be withdrawn at any time, and each withdrawal is logged. (REQ-041)
- BR-6. All screens in this flow render in RTL Arabic by default and in LTR English on request, and meet WCAG 2.2 AA: text contrast of at least 4.5:1, visible focus, labelled controls, screen-reader alerts for results. (REQ-032)
- BR-7. Restriction flags entered by the school apply from the moment of linking, and their reasons are never shown to guardians. (Related: REQ-042, REQ-034)

## UI notes for design (Stage 4)
- Frames needed: welcome, simulated sign-on hand-off, privacy notice (long-scroll with a sticky "I have read the notice" button enabled only at the end), optional consents, "children found", text-size choice, household screen with guardian join status.
- Key states: sign-on failed, offline, no child found, one child missing (with "Ask the school" request sent), not-a-guardian, notice updated to a new version.
- Zero taps: on the "children found" screen, each child's name, grade, school and "Source: Noor · synced HH:MM" are visible without scrolling for up to 3 children.
- RTL: child cards, step order and the back arrow mirror in Arabic; national ID digits and the matching number stay left to right inside the RTL layout.
- Consent switches must be off by default, each with its own one-line purpose; never a single "accept all".
- Provide the easy-mode variant of the "children found" and home frames at 20px base text.
