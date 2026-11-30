import { test, expect } from "@playwright/test";
import { open, sendExcuse } from "./helpers.mjs";

test.describe("E2 Child overview · OVR-HOME-01", () => {
  test("OVR-HOME-01 AC-H1 · every pending item shows child, title, deadline and action with zero taps", async ({ page }) => {
    const { phone } = await open(page);
    await expect(phone.getByRole("heading", { name: "Needs action" })).toBeVisible();
    await expect(phone.locator(".sec-head .count")).toHaveText("3");
    const items = phone.locator(".inbox-item");
    await expect(items).toHaveCount(3);
    for (const i of await items.all()) {
      await expect(i.locator(".who")).not.toBeEmpty();
      await expect(i.locator(".title")).not.toBeEmpty();
      await expect(i.locator(".due")).not.toBeEmpty();
      await expect(i.getByRole("button")).toBeVisible();
    }
  });

  test("OVR-HOME-01 AC-H2 · items are sorted by nearest deadline across children and schools", async ({ page }) => {
    const { phone } = await open(page);
    await expect(phone.locator(".inbox-item .due")).toHaveText(["Reply by Tue 1 Dec", "Excuse due Wed 2 Dec", "Due Thu 3 Dec"]);
    await expect(phone.locator(".inbox-item .who")).toHaveText(["Lama", "Lama", "Faisal"]);
  });

  test("OVR-HOME-01 AC-H3 · one tap on an item's action opens that exact action", async ({ page }) => {
    const { phone } = await open(page);
    await phone.getByRole("button", { name: "Submit excuse" }).click();
    await expect(phone.getByRole("heading", { name: "Reason for Lama's absence" })).toBeVisible();
    await expect(phone.getByText("Sunday 29 November · periods 1–3")).toBeVisible();
  });

  test("OVR-HOME-01 AC-H4 · with nothing pending the home shows an empty state with the update time", async ({ page }) => {
    const { phone } = await open(page);
    await sendExcuse(page);
    await phone.getByRole("button", { name: "Home", exact: true }).click();
    await phone.getByRole("button", { name: "Open form" }).click();
    await phone.getByRole("button", { name: "Agree" }).click();
    await phone.getByRole("button", { name: "Pick a time" }).click();
    await phone.getByRole("radio", { name: /Wed 9 Dec · 1:00 pm/ }).click();
    await phone.getByRole("button", { name: "Confirm" }).click();
    await page.click("[data-act=tab][data-arg=home]");
    await expect(phone.getByTestId("all-clear")).toContainText("Nothing pending");
    await expect(phone.getByTestId("all-clear")).toContainText(/Updated \d{1,2}:\d{2}/);
  });

  test("OVR-HOME-01 AC-H5 · a completed item leaves the inbox and the child card shows who did it and when", async ({ page }) => {
    const { phone } = await open(page);
    await phone.getByRole("button", { name: "Open form" }).click();
    await phone.getByRole("button", { name: "Agree" }).click();
    await expect(phone.locator(".inbox-item")).toHaveCount(2);
    await expect(phone.getByTestId("child-faisal")).toContainText(/Trip form sent \d{1,2}:\d{2}/);
  });
});
