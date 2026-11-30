import { test, expect } from "@playwright/test";
import { open } from "./helpers.mjs";

test.describe("E5 Formal messaging · MSG-THREAD-01 / MSG-MEET-01", () => {
  test("MSG-THREAD-01 AC-H1 · a teacher thread is shared with both guardians", async ({ page }) => {
    const { phone } = await open(page);
    await page.click("[data-act=tab][data-arg=messages]");
    await phone.getByRole("button", { name: /Mathematics/ }).click();
    await expect(phone.getByText("Shared with Khalid")).toBeVisible();
  });

  test("MSG-THREAD-01 AC-H4 · a counseling message from the murshida is for one guardian only", async ({ page }) => {
    const { phone } = await open(page);
    await page.click("[data-act=tab][data-arg=messages]");
    await phone.getByRole("button", { name: /Student counseling/ }).click();
    await expect(phone.getByText("Private", { exact: true })).toBeVisible();
  });

  test("MSG-THREAD-01 AC-H3 · office hours are shown before replying, and a reply is delivered", async ({ page }) => {
    const { phone } = await open(page);
    await page.click("[data-act=tab][data-arg=messages]");
    await phone.getByRole("button", { name: /Mathematics/ }).click();
    await expect(phone).toContainText("Replies Sun–Thu");
    await page.fill("#composer", "Thank you, a phone call works for me.");
    await phone.getByRole("button", { name: "Send", exact: true }).click();
    await expect(phone.locator(".bubble.me")).toContainText("Thank you, a phone call works for me.");
    await expect(phone.locator(".bubble.me")).toContainText("Delivered");
  });

  test("MSG-MEET-01 AC-H1 · accepting Wed 9 Dec 1:00 pm by phone call confirms the meeting", async ({ page }) => {
    const { phone } = await open(page);
    await phone.getByRole("button", { name: "Pick a time" }).click();
    await expect(phone.getByRole("button", { name: "Confirm" })).toBeDisabled();
    await phone.getByRole("radio", { name: /Wed 9 Dec · 1:00 pm/ }).click();
    await phone.getByRole("radio", { name: "Phone call" }).click();
    await phone.getByRole("button", { name: "Confirm" }).click();
    await expect(phone.getByTestId("meeting-confirmed")).toContainText("Wed 9 Dec · 1:00 pm · Phone call");
  });

  test("MSG-MEET-01 AC-U1 AC-H4 · declining needs a reason, which is then shown in the thread", async ({ page }) => {
    const { phone } = await open(page);
    await phone.getByRole("button", { name: "Pick a time" }).click();
    await phone.getByRole("button", { name: "Decline" }).click();
    await phone.getByRole("dialog").getByRole("button", { name: "Send" }).click();
    await expect(phone.getByRole("alert")).toHaveText("Reason is required");
    await page.fill("#decline", "I'm travelling until 15 Dec. Please call me instead.");
    await phone.getByRole("dialog").getByRole("button", { name: "Send" }).click();
    await expect(phone).toContainText("Meeting declined");
    await expect(phone).toContainText("I'm travelling until 15 Dec. Please call me instead.");
  });
});
