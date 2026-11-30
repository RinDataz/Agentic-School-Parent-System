# Prototype

**Try it:** [rindataz.github.io/Agentic-School-Parent-System](https://rindataz.github.io/Agentic-School-Parent-System/). It works on a phone or a laptop. On a laptop, choose **Side by side** to see the parent app and the school console together.

## Demo script (2 minutes)
1. **Home.** Four items need action, including Faisal's late arrival,, across two children in two schools, sorted by deadline.
2. **Excuse.** Tap «تقديم عذر», choose a reason, attach a report and send. It appears in the wakeela's queue marked **New**.
3. **Decision.** Accept it, or reject it with a reason. The parent app updates immediately.
4. **Pickup.** Request an 11:00 pickup and approve it in the console. The pass shows a code that changes every 30 seconds. If Sara is the collector, the parent sees "Pass held by Sara" and no code.
5. **Messages.** Ms. Hessa requests a meeting. Pick a time and confirm, and the home screen shows "Nothing pending".
6. **العربية / English.** Switch language at any point; the layout flips and nothing is lost.

## How it's built
- Plain HTML, CSS and JavaScript in [`app/`](../../app), with no framework, no build step and no paid API. The font is self-hosted (OFL).
- All copy is in [`app/strings.js`](../../app/strings.js), in both languages.
- Mock data follows the story personas: Noura, Khalid, Lama (5/2, Al-Yasmeen Primary), Faisal (Al-Fajr Intermediate), Sara (caregiver), Ms. Latifa (wakeela), Ms. Hessa (maths) and Ms. Maha (murshida).
- Demo time is fixed at Sunday 29 November 2026, 09:40, so the deadlines in the stories line up.

## Tests
[`tests/e2e/`](../../tests/e2e) holds 32 Playwright tests that run on every push, on a desktop and on a phone. Each test name starts with the story and the acceptance criteria it checks, for example `ABS-EXCUSE-01 AC-U2`. The workflow writes a story → AC → result table to the run summary, then publishes the prototype to GitHub Pages.

The suite covers 7 stories and 28 acceptance criteria. It also checks that Arabic is the default and right-to-left, that both languages define the same strings, that no interface string runs over 8 words, and that state is kept when switching language and across tabs.
