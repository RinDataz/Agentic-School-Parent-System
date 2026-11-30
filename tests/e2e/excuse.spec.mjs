import { test, expect } from "@playwright/test";
import { open, sendExcuse } from "./helpers.mjs";

test.describe("E3 Absences & excuses · ABS-EXCUSE-01 / ABS-REVIEW-01", () => {
  test("ABS-EXCUSE-01 AC-H1 AC-H2 · a sent excuse is 'Excuse sent' for the guardian and lands in the deputy's queue with reason, note and attachment", async ({ page }) => {
    const { phone, school } = await open(page);
    await sendExcuse(page);
    await phone.getByRole("button", { name: "Back to home" }).click();
    await expect(phone.getByTestId("child-lama")).toContainText("Excuse sent");
    const item = school.getByTestId("q-x-lama");
    await expect(item).toContainText("Lama Khalid · 5/2");
    await expect(item).toContainText("Medical appointment");
    await expect(item).toContainText("Dentist appointment at 9 am");
    await expect(item).toContainText("medical-report.jpg");
    await expect(item).toContainText("Sent by Noura (mother)");
  });

  test("ABS-EXCUSE-01 AC-U1 · sending without a reason shows 'Choose a reason' and moves focus; 'Other' needs 20 characters", async ({ page }) => {
    const { phone } = await open(page);
    await phone.getByRole("button", { name: "Send excuse" }).click();
    await page.click("#ex-send");
    await expect(phone.getByRole("alert")).toHaveText("Choose a reason");
    await expect(page.locator("#reason-group")).toBeFocused();
    await page.click("[data-act=ex-reason][data-arg=other]");
    await expect(page.locator("#ex-send")).toBeDisabled();
    await page.fill("#ex-note", "Short note");
    await expect(page.locator("#ex-send")).toBeDisabled();
    await expect(page.locator("#ex-min")).toHaveText("10 more characters needed");
    await page.fill("#ex-note", "We had a family emergency in Jeddah");
    await expect(page.locator("#ex-send")).toBeEnabled();
  });

  test("ABS-EXCUSE-01 AC-U2 · a 9 MB video is refused and the reason and note are kept", async ({ page }) => {
    const { phone } = await open(page);
    await phone.getByRole("button", { name: "Send excuse" }).click();
    await page.click("[data-act=ex-reason][data-arg=sick]");
    await page.fill("#ex-note", "Fever since last night");
    await page.setInputFiles("#ex-file", { name: "clip.mp4", mimeType: "video/mp4", buffer: Buffer.alloc(9 * 1024 * 1024) });
    await expect(phone.getByRole("alert")).toHaveText("Attach a PDF, JPG or PNG up to 5 MB");
    await expect(phone.getByRole("radio", { name: "Unwell" })).toHaveAttribute("aria-checked", "true");
    await expect(page.locator("#ex-note")).toHaveValue("Fever since last night");
    await expect(phone.getByText("clip.mp4")).toHaveCount(0);
  });

  test("ABS-EXCUSE-01 AC-H4 · withdrawing returns the absence to unexcused and removes it from the queue", async ({ page }) => {
    const { phone, school } = await open(page);
    await sendExcuse(page);
    await expect(school.getByTestId("q-x-lama")).toBeVisible();
    await phone.getByRole("button", { name: "Withdraw excuse" }).click();
    await expect(school.getByTestId("q-x-lama")).toHaveCount(0);
    await expect(phone.getByTestId("child-lama")).toContainText("Absent today");
    await expect(phone.getByRole("button", { name: "Send excuse" })).toBeVisible();
  });

  test("ABS-REVIEW-01 AC-H2 · accepting sets the absence to Excused and tells the guardian", async ({ page }) => {
    const { phone, school } = await open(page);
    await sendExcuse(page);
    await school.getByTestId("q-x-lama").getByRole("button", { name: "Accept" }).click();
    await expect(phone.getByRole("status")).toHaveText("Lama's absence today has been excused");
    await phone.getByRole("button", { name: "Back to home" }).click();
    await expect(phone.getByTestId("child-lama")).toContainText("Excused");
    await expect(school.getByTestId("q-x-lama")).toHaveCount(0);
  });

  test("ABS-REVIEW-01 AC-U1 AC-H3 · rejecting needs a reason, and the guardian sees it in full with 'Message the school'", async ({ page }) => {
    const { phone, school } = await open(page);
    await sendExcuse(page);
    const item = school.getByTestId("q-x-lama");
    await item.getByRole("button", { name: "Reject" }).click();
    await item.getByRole("button", { name: "Confirm rejection" }).click();
    await expect(item.getByRole("alert")).toHaveText("A reason is required");
    const reason = "The report is dated 20 Nov and does not cover 29 Nov.";
    await item.getByRole("textbox").fill(reason);
    await item.getByRole("button", { name: "Confirm rejection" }).click();
    await phone.getByRole("button", { name: "Back to home" }).click();
    const inbox = phone.locator(".inbox-item", { hasText: "not accepted" });
    await expect(inbox).toContainText(reason);
    await expect(inbox.getByRole("button", { name: "Message the school" })).toBeVisible();
  });

  test("ABS-REVIEW-01 AC-H5 · an excuse pending over one school day is flagged for the deputy", async ({ page }) => {
    const { school } = await open(page);
    await expect(school.getByTestId("q-x-reem")).toContainText("Over 1 school day");
    await expect(school.locator(".kpi.hot")).toContainText("1");
  });

  test("Privacy · medical attachments are marked as visible to the deputy and principal only", async ({ page }) => {
    const { phone, school } = await open(page);
    await phone.getByRole("button", { name: "Send excuse" }).click();
    await expect(phone.getByText("Only the student affairs deputy and the principal can see the report.")).toBeVisible();
    await expect(school.getByTestId("q-x-jood")).toContainText("visible to you and the principal");
  });
});
