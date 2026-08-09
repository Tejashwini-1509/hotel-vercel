import { NextResponse } from "next/server";
import { sendMail, getAdminEmail, emailShell, detailRows } from "@/lib/mailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Catering bookings are EMAIL-ONLY — nothing is stored in MongoDB.
 * Details are sent to the admin email; the user gets a confirmation email.
 */

const CATERING_CATEGORIES = [
  "Function",
  "Party",
  "Marriage",
  "Birthday",
  "Corporate Event",
  "Other",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** POST /api/catering — public: submit a catering booking */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const category = String(body.category ?? "").trim();
  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const email = String(body.email ?? "").trim();
  const eventDate = String(body.eventDate ?? "").trim();
  const guests = String(body.guests ?? "").trim();
  const message = String(body.message ?? "").trim().slice(0, 2000);

  if (!CATERING_CATEGORIES.includes(category)) {
    return NextResponse.json({ error: "Please select a category" }, { status: 400 });
  }
  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter your name" }, { status: 400 });
  }
  if (!/^[0-9+\-\s]{7,15}$/.test(phone)) {
    return NextResponse.json({ error: "Please enter a valid phone number" }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address" }, { status: 400 });
  }

  const rows = detailRows([
    ["Category", esc(category)],
    ["Name", esc(name)],
    ["Phone", esc(phone)],
    ["Email", esc(email)],
    ["Event date", esc(eventDate || "—")],
    ["No. of guests", esc(guests || "—")],
    ["Details", esc(message || "—")],
  ]);

  // 1) send booking details to the admin — this MUST succeed,
  //    since we don't store bookings anywhere else
  const adminSent = await sendMail({
    to: getAdminEmail(),
    subject: `New Catering Booking — ${category} (${name})`,
    html: emailShell("New catering booking received", rows),
    replyTo: email,
  });

  if (!adminSent) {
    return NextResponse.json(
      { error: "Could not submit your booking right now. Please try again or call us at 09019147825." },
      { status: 500 }
    );
  }

  // 2) confirmation email to the user (best-effort)
  await sendMail({
    to: email,
    subject: "Your booking is successful — Malgudi's Naati Style Hotel",
    html: emailShell(
      "Your booking is successful",
      `<p style="font-size:14px;color:#221F15;margin:0 0 16px">
        Dear ${esc(name)},<br/><br/>
        Your booking is successful. Hotel management will contact you shortly.
      </p>${rows}`
    ),
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
