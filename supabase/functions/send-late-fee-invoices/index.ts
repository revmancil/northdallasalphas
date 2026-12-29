import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const gold = "#c9a84c";
const payBaseUrl = "https://revmancil.github.io/northdallasalphas/finance/late-fee.html";

const BROTHERS: Array<{ name: string; email: string; invNum: string; ref: string }> = [
  { name: "Albert Buckles",    email: "absportsref33@gmail.com",    invNum: "INV-2026-001", ref: "Late Fee — A. Buckles — FY 2027" },
  { name: "Frederick Nickens", email: "fredericknickens@gmail.com", invNum: "INV-2026-003", ref: "Late Fee — F. Nickens — FY 2027" },
  { name: "Antonio Allen",     email: "auallenone@gmail.com",       invNum: "INV-2026-002", ref: "Late Fee — A. Allen — FY 2027"   },
];

function esc(s: string) {
  return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

function payLink(name: string, email: string) {
  return `${payBaseUrl}?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}`;
}

function invoiceEmail(brother: typeof BROTHERS[number]): string {
  const link = payLink(brother.name, brother.email);
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#0d0d0d;font-family:Arial,Helvetica,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#0d0d0d;padding:40px 16px;">
  <tr><td align="center">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">

      <!-- Header -->
      <tr><td style="background:#111;border:1px solid #2a2a2a;border-radius:10px 10px 0 0;padding:24px 28px;border-bottom:none;text-align:center;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:${gold};margin-bottom:6px;">Xi Tau Lambda Chapter 607</div>
        <div style="font-size:20px;font-weight:800;color:#fff;">Chapter Dues — Late Fee Invoice</div>
        <div style="font-size:12px;color:#666;margin-top:6px;">${esc(brother.invNum)} &bull; Issued December 29, 2026</div>
      </td></tr>

      <!-- Body -->
      <tr><td style="background:#161616;border:1px solid #2a2a2a;border-top:none;border-radius:0 0 10px 10px;padding:28px;">

        <p style="margin:0 0 20px;font-size:14px;color:#d4d4d4;line-height:1.7;">
          Dear Brother ${esc(brother.name.split(" ")[0])},
        </p>
        <p style="margin:0 0 24px;font-size:14px;color:#d4d4d4;line-height:1.7;">
          Our records show that your FY 2027 chapter dues were received in December 2026,
          after the <strong style="color:#fff;">November 15, 2026</strong> deadline.
          Per chapter policy, a <strong style="color:#fff;">$10.00 late fee</strong> applies.
        </p>

        <!-- Invoice table -->
        <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #2a2a2a;border-radius:8px;overflow:hidden;margin-bottom:24px;">
          <tr style="background:#1a1a1a;">
            <td style="padding:10px 16px;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#666;">Description</td>
            <td style="padding:10px 16px;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#666;text-align:right;">Amount</td>
          </tr>
          <tr style="border-top:1px solid #2a2a2a;">
            <td style="padding:12px 16px;font-size:13px;color:#777;">Chapter Dues — FY 2027<br><span style="font-size:11px;color:#555;">Paid via Stripe, December 2026</span></td>
            <td style="padding:12px 16px;font-size:13px;color:#777;text-align:right;">$300.00 ✓</td>
          </tr>
          <tr style="border-top:1px solid #2a2a2a;">
            <td style="padding:12px 16px;font-size:13px;color:#d4d4d4;font-weight:600;">Late Fee<br><span style="font-size:11px;color:#777;font-weight:400;">Received after November 15 deadline</span></td>
            <td style="padding:12px 16px;font-size:13px;color:#fff;font-weight:700;text-align:right;">$10.00</td>
          </tr>
          <tr style="background:rgba(201,168,76,0.12);border-top:1px solid rgba(201,168,76,0.3);">
            <td style="padding:14px 16px;font-size:13px;font-weight:800;color:${gold};">BALANCE DUE</td>
            <td style="padding:14px 16px;font-size:20px;font-weight:800;color:${gold};text-align:right;">$10.00</td>
          </tr>
        </table>

        <!-- CTA -->
        <div style="text-align:center;margin-bottom:24px;">
          <a href="${esc(link)}" style="display:inline-block;background:${gold};color:#000;font-weight:800;font-size:14px;padding:13px 32px;border-radius:8px;text-decoration:none;">Pay $10.00 Online →</a>
        </div>

        <!-- Zelle fallback -->
        <div style="background:#111;border:1px solid #2a2a2a;border-radius:8px;padding:14px 16px;margin-bottom:24px;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:${gold};margin-bottom:8px;">Alternative Payment Methods</div>
          <p style="margin:0;font-size:13px;color:#999;line-height:1.6;">
            Zelle: <strong style="color:#d4d4d4;">treasurer@northdallasalphas.org</strong><br>
            Check payable to: <strong style="color:#d4d4d4;">Xi Tau Lambda Chapter</strong><br>
            Reference: <strong style="color:#d4d4d4;">${esc(brother.ref)}</strong>
          </p>
        </div>

        <p style="margin:0;font-size:12px;color:#555;text-align:center;line-height:1.6;">
          Payment due by <strong style="color:#777;">January 10, 2027</strong>.<br>
          Questions? Reply to this email or contact your chapter treasurer.
        </p>

        <p style="margin:24px 0 0;font-size:11px;color:#444;text-align:center;">
          Alpha Phi Alpha Fraternity, Inc. &mdash; Xi Tau Lambda Chapter 607 &mdash; North Dallas
        </p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

async function sendEmail(resendKey: string, from: string, to: string, subject: string, html: string): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": "Bearer " + resendKey, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, html }),
  });
  if (!res.ok) {
    const err = await res.text().catch(() => "unknown");
    return { ok: false, error: err };
  }
  return { ok: true };
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, content-type, apikey" } });
  }

  const resendKey  = Deno.env.get("RESEND_API_KEY") ?? "";
  const fromName   = Deno.env.get("FROM_NAME")      ?? "North Dallas Alphas";
  const fromEmail  = Deno.env.get("FROM_EMAIL")     ?? "noreply@northdallasalphas.com";
  const from       = `${fromName} <${fromEmail}>`;

  if (!resendKey) {
    return new Response(JSON.stringify({ error: "RESEND_API_KEY not set" }), { status: 500, headers: { "Content-Type": "application/json" } });
  }

  const results: Array<{ name: string; email: string; sent: boolean; error?: string }> = [];

  for (const brother of BROTHERS) {
    const subject = `Invoice ${brother.invNum} — Chapter Dues Late Fee — $10.00 Due`;
    const html    = invoiceEmail(brother);
    const result  = await sendEmail(resendKey, from, brother.email, subject, html);
    results.push({ name: brother.name, email: brother.email, sent: result.ok, error: result.error });
    console.log(`Sent to ${brother.name} <${brother.email}>: ${result.ok ? "OK" : result.error}`);
  }

  return new Response(JSON.stringify({ results }), {
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
  });
});
