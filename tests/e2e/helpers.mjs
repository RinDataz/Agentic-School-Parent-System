import { expect } from "@playwright/test";

/** Open the prototype on a clean state at the demo time (Sun 29 Nov 2026, 09:40). */
export async function open(page, { lang = "en", view = "both" } = {}) {
  await page.clock.install({ time: new Date("2026-11-29T09:40:00") });
  await page.goto("/index.html");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  if (lang === "en") await page.click("[data-act=lang]");
  await page.click(`[data-act=view][data-arg=${view}]`);
  return { phone: page.getByTestId("parent-app"), school: page.getByTestId("console") };
}

export async function sendExcuse(page, { reason = "medical", note = "Dentist appointment at 9 am", file = true } = {}) {
  await page.getByTestId("parent-app").getByRole("button", { name: "Submit excuse" }).click();
  await page.click(`[data-act=ex-reason][data-arg=${reason}]`);
  if (note) await page.fill("#ex-note", note);
  if (file) await page.setInputFiles("#ex-file", { name: "medical-report.jpg", mimeType: "image/jpeg", buffer: Buffer.alloc(300_000) });
  await page.click("#ex-send");
  await expect(page.getByRole("heading", { name: "Excuse sent" })).toBeVisible();
}

export async function requestPickup(page, { child = "lama", time = "11:00", collector = "me", reason = "medical" } = {}) {
  await page.click("[data-act=tab][data-arg=pickup]");
  await page.click(`[data-arg="child:${child}"]`);
  await page.click(`[data-arg="time:${time}"]`);
  await page.click(`[data-arg="collector:${collector}"]`);
  await page.click(`[data-arg="reason:${reason}"]`);
  await page.click("[data-act=pk-send]");
}
