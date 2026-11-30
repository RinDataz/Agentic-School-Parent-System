import { test, expect } from "@playwright/test";

test("Phone · the parent app fills the screen and the main flow works with touch", async ({ page }) => {
  await page.goto("/index.html");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  const phone = page.getByTestId("parent-app");
  await expect(phone).toBeVisible();
  await expect(page.getByTestId("console")).toBeHidden();
  const box = await phone.boundingBox();
  expect(box.width).toBeGreaterThan(370);
  await page.locator("[data-act=excuse][data-arg=absence]").tap();
  await page.locator("[data-act=ex-reason][data-arg=sick]").tap();
  await page.locator("#ex-send").tap();
  await expect(page.getByRole("heading", { name: "تم إرسال العذر" })).toBeVisible();
});
