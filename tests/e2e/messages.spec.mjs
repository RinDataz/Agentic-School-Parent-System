import { test, expect } from "@playwright/test";
import { open } from "./helpers.mjs";

test.describe("E5 Formal messaging · MSG-THREAD-01 / MSG-MEET-01", () => {
  test("MSG-THREAD-01 AC-H1 · a teacher thread is shared with both guardians", async ({ page }) => {
    const { phone } = await open(page);
    await page.click("[data-act=tab][data-arg=messages]");
    await phone.getByRole("button", { name: /Mathematics – recent quizzes/ }).click();
    await expect(phone.getByText("You and Khalid can see this")).toBeVisible();
  });

  test("MSG-THREAD-01 AC-H4 · a counseling message from the murshida is for one guardian only", async ({ page }) => {
    const { phone } = await open(page);
    await page.click("[data-act=tab][data-arg=messages]");
    await phone.getByRole("button", { name: /Checking in on Lama/ }).click();
    await expect(phone.getByText("Counseling message, only you can see it")).toBeVisible();
  });

  test("MSG-THREAD-01 AC-H3 · office hours are shown before replying, and a reply is delivered", async ({ page }) => {
    const { phone } = await open(page);
    await page.click("[data-act=tab][data-arg=messages]");
    await phone.getByRole("button", { name: /Mathematics/ }).click();
    await expect(phone).toContainText("Ms. Hessa is in office hours now");
    await page.fill("#composer", "Thank you, a phone call works for me.");
    await phone.getByRole("button", { name: "Send", exact: true }).click();
    await expect(phone.locator(".bubble.me")).toContainText("Thank you, a phone call works for me.");
    await expect(phone.locator(".bubble.me")).toContainText("Delivered");
  });

  test("MSG-MEET-01 AC-H1 · accepting Wed 9 Dec 1:00 pm by phone call confirms the meeting", async ({ page }) => {
    const { phone } = await open(page);
    await phone.getByRole("button", { name: "Pick a time" }).click();
    await expect(phone.getByRole("button", { name: "Pick a time" })).toBeDisabled();
    await phone.getByRole("radio", { name: /Wed 9 Dec · 1:00 pm/ }).click();
    await phone.getByRole("radio", { name: "Phone call" }).click();
    await phone.getByRole("button", { name: "Confirm time" }).click();
    await expect(phone.getByTestId("meeting-confirmed")).toContainText("Wed 9 Dec · 1:00 pm · Phone call · Ms. Hessa");
  });

  test("MSG-MEET-01 AC-U1 AC-H4 · declining needs a reason, which is then shown in the thread", async ({ page }) => {
    const { phone } = await open(page);
    await phone.getByRole("button", { name: "Pick a time" }).click();
    await phone.getByRole("button", { name: "None of these work" }).click();
    await phone.getByRole("button", { name: "Send reply" }).click();
    await expect(phone.getByRole("alert")).toHaveText("A reason is required");
    await page.fill("#decline", "I'm travelling until 15 Dec. Please call me instead.");
    await phone.getByRole("button", { name: "Send reply" }).click();
    await expect(phone).toContainText("You declined the times.");
    await expect(phone).toContainText("I'm travelling until 15 Dec. Please call me instead.");
  });
});
