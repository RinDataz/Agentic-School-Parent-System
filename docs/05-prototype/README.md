# Prototype

**Try it:** [rindataz.github.io/Agentic-School-Parent-System](https://rindataz.github.io/Agentic-School-Parent-System/). It works on a phone or a laptop. On a laptop, choose **Side by side** to see the parent's phone and the school console together.

## Demo script (2 minutes)
1. **Home.** Noura has 3 things that need her, across two children in two schools, sorted by deadline.
2. **Excuse.** Tap «ارفعي العذر», choose a reason, attach the report and send. The excuse appears in Ms. Latifa's queue with a **New** tag.
3. **Decision.** Ms. Latifa accepts (or rejects with a reason). Noura's phone updates at once, and Lama's card shows who sent the excuse and when.
4. **Pickup.** Request an 11:00 pickup and the deputy approves it. A pass appears with a code that refreshes every 30 seconds. Choose Sara as the collector instead, and Noura sees "Pass issued to Sara · Not used yet", with no code.
5. **Messages.** Ms. Hessa asks to meet. Pick Wed 9 Dec 1:00 pm by phone and confirm. The inbox reaches **All clear**.
6. **العربية / English.** Switch language at any point; the layout flips and nothing is lost.

## How it's built
- Plain HTML, CSS and JavaScript in [`app/`](../../app), with no framework, no build step and no paid API. The font is self-hosted (OFL).
- All copy sits in [`app/strings.js`](../../app/strings.js) in two languages, so the dialect can be reviewed in one place.
- Mock data follows the story personas: Noura, Khalid, Lama (5/2, Al-Yasmeen Primary), Faisal (Al-Fajr Intermediate), Sara (caregiver), Ms. Latifa (wakeela), Ms. Hessa (maths) and Ms. Maha (murshida).
- Demo time is fixed at Sunday 29 November 2026, 09:40, so the deadlines in the stories line up.

## Tests
[`tests/e2e/`](../../tests/e2e) holds 32 Playwright tests that run on every push, on a desktop and on a phone. Each test name starts with the story and the acceptance criteria it checks, for example `ABS-EXCUSE-01 AC-U2`. The workflow writes a traceability table (story → AC → result) to the run summary and then publishes the prototype to GitHub Pages.

The suite covers 7 stories and 28 acceptance criteria, plus bilingual checks: Arabic is the default and right-to-left; both languages have the same copy keys; formal MSA boilerplate is banned from the Arabic; and state is kept when switching language and across tabs.
