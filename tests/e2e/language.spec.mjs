import { test, expect } from "@playwright/test";
import { open, sendExcuse } from "./helpers.mjs";

test.describe("Bilingual · Arabic and English", () => {
  test("Arabic is the default, right-to-left, with Arabic-Indic digits", async ({ page }) => {
    const { phone } = await open(page, { lang: "ar" });
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(phone.getByRole("heading", { name: "بحاجة لإجراء" })).toBeVisible();
    await expect(phone.getByRole("button", { name: "تقديم عذر" })).toHaveCount(2);
  });

  test("switching to English flips the layout to left-to-right and keeps the state", async ({ page }) => {
    await open(page, { lang: "ar" });
    await page.click("[data-act=excuse][data-arg=absence]");
    await page.click("[data-act=ex-reason][data-arg=medical]");
    await page.click("#ex-send");
    await page.click("[data-act=lang]");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page.getByRole("heading", { name: "Excuse sent" })).toBeVisible();
    await expect(page.getByTestId("q-x-lama")).toContainText("Medical appointment");
  });

  test("both languages define the same copy keys", async ({ page }) => {
    await page.goto("/index.html");
    const diff = await page.evaluate(() => {
      const walk = (o, p = "") => Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" && !Array.isArray(v) ? walk(v, `${p}${k}.`) : [`${p}${k}`]));
      const ar = new Set(walk(window.STR.ar)), en = new Set(walk(window.STR.en));
      return [...ar].filter((k) => !en.has(k)).concat([...en].filter((k) => !ar.has(k)));
    });
    expect(diff).toEqual([]);
  });

  test("labels stay short: no interface string over 8 words (message bodies and the disclaimer aside)", async ({ page }) => {
    await page.goto("/index.html");
    const long = await page.evaluate(() => {
      const out = [];
      const walk = (o, p) => { for (const [k, v] of Object.entries(o)) {
        if (["msgs", "disclaimer"].includes(k)) continue;
        if (typeof v === "function") { const r = String(v.length > 1 ? v("x", "y") : v("x")); if (r.split(/\s+/).length > 8) out.push(`${p}${k}`); }
        else if (typeof v === "string" && v.split(/\s+/).length > 8) out.push(`${p}${k}`);
        else if (v && typeof v === "object" && !Array.isArray(v)) walk(v, `${p}${k}.`);
      } };
      walk(window.STR.ar, "ar."); walk(window.STR.en, "en.");
      return out;
    });
    expect(long).toEqual([]);
  });

  test("a decision made in another tab reaches the parent without a reload", async ({ page, context }) => {
    await open(page);
    await sendExcuse(page);
    const school = await context.newPage();
    await school.goto("/index.html");
    await school.click("[data-act=view][data-arg=school]");
    await school.getByTestId("q-x-lama").getByRole("button", { name: /Accept|قبول/ }).click();
    await page.getByRole("button", { name: "Home", exact: true }).click();
    await expect(page.getByTestId("child-lama")).toContainText("Excused");
  });
});
