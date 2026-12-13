import { DOWNLOAD_URL, MAX_ACTIVATIONS, PRODUCTION_SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export interface RenderedEmail {
  subject: string;
  text: string;
  html: string;
}

/**
 * License email content, shared by the mock outbox and the Resend sender, so
 * the mock shows the copy buyers get. Site palette (paper, ink) with web-safe
 * fonts: email clients don't load Newsreader or Hanken Grotesk. No images, so
 * nothing breaks when a client blocks them.
 *
 * The email's job is the key. Most buyers already downloaded SpineSpy from the
 * thanks page, so the download is a secondary link inside step 2, for buyers
 * who skipped it or are setting up another Mac.
 */
export function renderLicenseEmail({ key }: { key: string }): RenderedEmail {
  const restoreUrl = `${PRODUCTION_SITE_URL}/restore`;
  const muted = "color:#5e5852;";
  const link = "color:#1c1916;font-weight:600;";

  const text = [
    "Thanks for buying SpineSpy.",
    "",
    "Your license key:",
    "",
    `    ${key}`,
    "",
    "To activate SpineSpy on your Mac:",
    "1. Copy the key above.",
    `2. Open SpineSpy. Not on this Mac yet? Download it first: ${DOWNLOAD_URL}`,
    "3. SpineSpy fills in the key you copied. Click Activate. If the field is empty, paste with Command-V.",
    "",
    "Reading this on your phone? Open this email on your Mac so you can copy the key.",
    "",
    `Your key works on up to ${MAX_ACTIVATIONS} Macs. Keep this email; it is the only copy of your key.`,
    `Lost it? Get it resent at ${restoreUrl}`,
    "",
    `Questions: ${SUPPORT_EMAIL}`,
  ].join("\n");

  const html = `<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#f3f0ea;color:#1c1916;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;line-height:1.6;">
  <p style="max-width:560px;margin:0 auto 12px;font-family:Georgia,serif;font-size:18px;font-weight:600;letter-spacing:-0.02em;">SpineSpy</p>
  <div style="max-width:560px;margin:0 auto;background:#faf8f4;border:1px solid rgba(28,25,22,0.07);border-radius:12px;padding:32px;">
    <h1 style="margin:0 0 16px;font-family:Georgia,serif;font-size:26px;font-weight:600;">Thanks for buying SpineSpy</h1>
    <p style="margin:0 0 8px;">Your license key:</p>
    <p style="margin:0 0 28px;padding:16px;border:1px solid rgba(28,25,22,0.12);border-radius:8px;background:#fff;font-family:Menlo,Monaco,monospace;font-size:20px;font-weight:600;letter-spacing:1px;text-align:center;">${key}</p>
    <p style="margin:0 0 8px;font-weight:600;">To activate SpineSpy on your Mac</p>
    <ol style="margin:0 0 24px;padding-left:20px;">
      <li style="margin-bottom:6px;">Copy the key above.</li>
      <li style="margin-bottom:6px;">Open SpineSpy. <span style="${muted}">Not on this Mac yet? <a href="${DOWNLOAD_URL}" style="${link}">Download SpineSpy</a> first.</span></li>
      <li>SpineSpy fills in the key you copied. Click <strong>Activate</strong>. <span style="${muted}">If the field is empty, paste with &#8984;V.</span></li>
    </ol>
    <p style="margin:0 0 24px;padding:12px 16px;border-radius:8px;background:#f3f0ea;${muted}font-size:14px;">Reading this on your phone? Open this email on your Mac so you can copy the key.</p>
    <p style="margin:0 0 8px;${muted}font-size:14px;">Your key works on up to ${MAX_ACTIVATIONS} Macs. Keep this email; it is the only copy of your key. Lost it? <a href="${restoreUrl}" style="color:#1c1916;">Get it resent</a>.</p>
    <p style="margin:0;${muted}font-size:14px;">Questions: <a href="mailto:${SUPPORT_EMAIL}" style="color:#1c1916;">${SUPPORT_EMAIL}</a></p>
  </div>
</body>
</html>`;

  return { subject: "Your SpineSpy license key", text, html };
}
