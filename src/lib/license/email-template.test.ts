import { describe, expect, it } from "vitest";
import { DOWNLOAD_URL } from "@/lib/site";
import { renderLicenseEmail } from "./email-template";

const KEY = "SPY-ABCD-EFGH-JKLM";

describe("license email", () => {
  const email = renderLicenseEmail({ key: KEY });

  it("leads with the key, before any download link", () => {
    for (const body of [email.text, email.html]) {
      expect(body).toContain(KEY);
      expect(body.indexOf(KEY)).toBeLessThan(body.indexOf(DOWNLOAD_URL));
    }
  });

  it("offers the download once, as a secondary link inside the steps", () => {
    expect(email.html.split(DOWNLOAD_URL)).toHaveLength(2);
    expect(email.text.split(DOWNLOAD_URL)).toHaveLength(2);
    expect(email.html).toContain("Not on this Mac yet?");
  });

  it("matches the app: the key is filled in from the clipboard, ⌘V as fallback", () => {
    expect(email.text).toContain("1. Copy the key above.");
    expect(email.text).toContain("fills in the key you copied");
    expect(email.text).toContain("paste with Command-V");
    expect(email.text).not.toContain("Enter License");
  });

  it("tells phone readers to open the email on their Mac", () => {
    expect(email.text).toContain("Open this email on your Mac");
  });
});
