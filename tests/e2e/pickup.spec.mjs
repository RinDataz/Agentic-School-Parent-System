import { test, expect } from "@playwright/test";
import { open, requestPickup } from "./helpers.mjs";

test.describe("E4 Pickups · PCK-REQUEST-01 / PCK-PASS-01", () => {
  test("PCK-REQUEST-01 AC-H1 · a request lands in 'Today's pickups' with requester, collector, child and time, and can be approved", async ({ page }) => {
    const { phone, school } = await open(page);
    await requestPickup(page, { collector: "sara" });
    await expect(phone.getByRole("heading", { name: "With the deputy" })).toBeVisible();
    await page.click("[data-act=ctab][data-arg=pickups]");
    const item = school.getByTestId("q-p-lama");
    await expect(item).toContainText("Lama Khalid · 5/2");
    await expect(item).toContainText("11:00");
    await expect(item).toContainText("Collector: Sara (caregiver)");
    await expect(item).toContainText("Requested by Noura (mother)");
    await item.getByRole("button", { name: "Approve" }).click();
    await expect(school.getByTestId("q-p-lama")).toHaveCount(0);
  });

  test("PCK-REQUEST-01 AC-H2 · a rejection shows the reason to the requester and issues no pass", async ({ page }) => {
    const { phone, school } = await open(page);
    await requestPickup(page);
    await page.click("[data-act=ctab][data-arg=pickups]");
    const item = school.getByTestId("q-p-lama");
    await item.getByRole("button", { name: "Reject" }).click();
    await item.getByRole("textbox").fill("Maths exam in period 4. Please request 12:00 instead.");
    await item.getByRole("button", { name: "Confirm rejection" }).click();
    await expect(phone).toContainText("Pickup not approved");
    await expect(phone).toContainText("Maths exam in period 4. Please request 12:00 instead.");
    await expect(phone.getByTestId("pass")).toHaveCount(0);
  });

  test("PCK-REQUEST-01 · a request missing time, collector or reason is not sent", async ({ page }) => {
    const { phone, school } = await open(page);
    await page.click("[data-act=tab][data-arg=pickup]");
    await page.click("[data-act=pk-send]");
    await expect(phone.getByRole("alert")).toHaveText("Choose a time, a collector and a reason");
    await page.click("[data-act=ctab][data-arg=pickups]");
    await expect(school.getByTestId("q-p-lama")).toHaveCount(0);
  });

  test("PCK-REQUEST-01 · routing: Faisal's pickup goes to his own school, never to Al-Yasmeen staff", async ({ page }) => {
    const { phone, school } = await open(page);
    await requestPickup(page, { child: "faisal" });
    await expect(phone).toContainText("Your request went to the deputy at Al-Fajr Intermediate.");
    await page.click("[data-act=ctab][data-arg=pickups]");
    await expect(school).not.toContainText("Faisal");
  });

  test("PCK-PASS-01 AC-H1 AC-U1 · the approved pass has a window of at most 60 minutes and shows 'Valid from' before it starts, QR visible", async ({ page }) => {
    const { phone, school } = await open(page);
    await requestPickup(page);
    await page.click("[data-act=ctab][data-arg=pickups]");
    await school.getByTestId("q-p-lama").getByRole("button", { name: "Approve" }).click();
    const pass = phone.getByTestId("pass");
    await expect(pass).toContainText("11:00–12:00");
    await expect(pass).toContainText("Valid from 11:00");
    await expect(pass.locator("#qr svg")).toBeVisible();
  });

  test("PCK-PASS-01 AC-H2 · the QR code changes every 30 seconds with a countdown", async ({ page }) => {
    const { phone, school } = await open(page);
    await requestPickup(page);
    await page.click("[data-act=ctab][data-arg=pickups]");
    await school.getByTestId("q-p-lama").getByRole("button", { name: "Approve" }).click();
    const seed = await phone.locator("#qr svg").getAttribute("data-seed");
    await expect(phone.locator("#ring")).toContainText(/Refreshes in \d+s/);
    await page.clock.runFor(31_000);
    await expect(phone.locator("#qr svg")).not.toHaveAttribute("data-seed", seed);
  });

  test("PCK-PASS-01 AC-H4 · a guardian who is not the collector sees 'Issued to Sara · Not used yet' and no QR", async ({ page }) => {
    const { phone, school } = await open(page);
    await requestPickup(page, { collector: "sara" });
    await page.click("[data-act=ctab][data-arg=pickups]");
    await school.getByTestId("q-p-lama").getByRole("button", { name: "Approve" }).click();
    const pass = phone.getByTestId("pass");
    await expect(pass).toContainText("Pass issued to Sara");
    await expect(pass).toContainText("Not used yet");
    await expect(pass.locator("#qr")).toHaveCount(0);
  });

  test("PCK-REQUEST-01 AC-H5 · cancelling an approved pickup revokes the pass", async ({ page }) => {
    const { phone, school } = await open(page);
    await requestPickup(page);
    await page.click("[data-act=ctab][data-arg=pickups]");
    await school.getByTestId("q-p-lama").getByRole("button", { name: "Approve" }).click();
    await phone.getByRole("button", { name: "Cancel pickup" }).click();
    await expect(phone.getByTestId("pass")).toHaveCount(0);
    await expect(phone.getByRole("heading", { name: "Who are you picking up early?" })).toBeVisible();
  });
});
