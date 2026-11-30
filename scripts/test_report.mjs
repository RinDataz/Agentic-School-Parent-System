// Turns Playwright's JSON results into a traceability table: story → acceptance criteria → result.
// Usage: node scripts/test_report.mjs test-results/results.json >> "$GITHUB_STEP_SUMMARY"
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(process.argv[2] || "test-results/results.json", "utf8"));
const rows = [];
const walk = (suite) => {
  for (const s of suite.suites || []) walk(s);
  for (const spec of suite.specs || []) {
    for (const t of spec.tests) {
      const status = t.results.at(-1)?.status ?? "skipped";
      const title = spec.title;
      const story = (title.match(/^[A-Z]{3}-[A-Z]+-\d{2}/) || [title.split(" · ")[0]])[0];
      const acs = [...title.matchAll(/AC-[HU]\d/g)].map((m) => m[0]).join(" ") || "—";
      const what = title.split(" · ").slice(1).join(" · ") || title;
      rows.push({ story, acs, what, project: t.projectName, status });
    }
  }
};
for (const s of data.suites) walk(s);

const ok = rows.filter((r) => r.status === "passed").length;
const stories = new Set(rows.map((r) => r.story).filter((s) => /^[A-Z]{3}-[A-Z]+-\d{2}$/.test(s)));
const acCount = new Set(rows.flatMap((r) => r.acs === "—" ? [] : r.acs.split(" ").map((a) => `${r.story}/${a}`))).size;
console.log(`## Prototype tests\n\n**${ok} of ${rows.length} passed** · ${stories.size} stories · ${acCount} acceptance criteria checked in the browser\n`);
console.log("| Story | Acceptance criteria | What the test checks | Device | Result |\n|---|---|---|---|---|");
for (const r of rows.sort((a, b) => a.story.localeCompare(b.story))) {
  console.log(`| ${r.story} | ${r.acs} | ${r.what.replace(/\|/g, "\\|")} | ${r.project} | ${r.status === "passed" ? "✅" : "❌ " + r.status} |`);
}
