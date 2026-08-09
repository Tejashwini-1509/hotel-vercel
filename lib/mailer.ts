import nodemailer from "nodemailer";

/**
 * Email sending via SMTP (works with Gmail app passwords, Zoho, Brevo, etc.)
 * If SMTP is not configured, emails are skipped gracefully — the booking /
 * feedback is still saved in MongoDB and visible in the admin panel.
 */

export function getAdminEmail(): string {
  return process.env.ADMIN_EMAIL || "test@gmail.com";
}

function isConfigured(): boolean {
  return !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

let transporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter | null {
  if (!isConfigured()) return null;
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return transporter;
}

export async function sendMail(opts: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<boolean> {
  const t = getTransporter();
  if (!t) {
    console.warn(`[mailer] SMTP not configured — skipped email "${opts.subject}"`);
    return false;
  }
  try {
    await t.sendMail({
      from: `"Malgudi's Naati Style Hotel" <${process.env.SMTP_USER}>`,
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      replyTo: opts.replyTo,
    });
    return true;
  } catch (err) {
    console.error("[mailer] send failed:", err);
    return false;
  }
}

/** Small shared email shell in the site's colors */
export function emailShell(title: string, bodyHtml: string): string {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#FBF7EA;padding:24px">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e5decb">
      <div style="background:#14301C;padding:20px 26px">
        <h2 style="margin:0;color:#FBF7EA;font-weight:600;font-size:18px">Malgudi's Naati Style Hotel</h2>
        <p style="margin:4px 0 0;color:#EFA829;font-size:12px;letter-spacing:1px;text-transform:uppercase">BTM 2nd Stage, Bengaluru</p>
      </div>
      <div style="padding:26px">
        <h3 style="margin:0 0 14px;color:#14301C;font-size:17px">${title}</h3>
        ${bodyHtml}
      </div>
      <div style="background:#F3ECDA;padding:14px 26px;color:#5A5442;font-size:12px">
        5, 7th Main Rd, New Extension, NS Palya, BTM 2nd Stage, Bengaluru 560076 · 09019147825
      </div>
    </div>
  </div>`;
}

export function detailRows(rows: [string, string][]): string {
  return `<table style="width:100%;border-collapse:collapse;font-size:14px">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:7px 10px;background:#FBF7EA;border:1px solid #eee4cd;font-weight:600;color:#14301C;width:38%">${k}</td><td style="padding:7px 10px;border:1px solid #eee4cd;color:#221F15">${v}</td></tr>`
    )
    .join("")}</table>`;
}
