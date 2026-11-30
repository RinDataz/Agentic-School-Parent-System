import { test, expect } from "@playwright/test";
import { open, sendExcuse } from "./helpers.mjs";

test.describe("Bilingual · Arabic (Saudi dialect) and English", () => {
  test("Arabic is the default, right-to-left, with Arabic-Indic digits", async ({ page }) => {
    const { phone } = await open(page, { lang: "ar" });
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(phone.getByRole("heading", { name: "عندك ٣ أشياء تحتاجك" })).toBeVisible();
    await expect(phone.getByRole("button", { name: "ارفعي العذر" })).toBeVisible();
  });

  test("switching to English flips the layout to left-to-right and keeps the state", async ({ page }) => {
    await open(page, { lang: "ar" });
    await page.click("[data-act=go][data-arg=excuse]");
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

  test("Arabic parent copy avoids formal MSA boilerplate", async ({ page }) => {
    await page.goto("/index.html");
    const hits = await page.evaluate(() => {
      const banned = ["يرجى", "الرجاء", "عزيزي ولي الأمر", "نفيدكم", "تم إرسال"];
      const all = JSON.stringify(window.STR.ar);
      return banned.filter((w) => all.includes(w));
    });
    expect(hits).toEqual([]);
  });

  test("a decision made in another tab reaches the parent without a reload", async ({ page, context }) => {
    await open(page);
    await sendExcuse(page);
    const school = await context.newPage();
    await school.goto("/index.html");
    await school.click("[data-act=view][data-arg=school]");
    await school.getByTestId("q-x-lama").getByRole("button", { name: /Accept|قبول/ }).click();
    await page.getByRole("button", { name: "Back to home" }).click();
    await expect(page.getByTestId("child-lama")).toContainText("Excused");
  });
});
