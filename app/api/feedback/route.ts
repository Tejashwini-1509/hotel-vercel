import { NextResponse } from "next/server";
import { sendMail, getAdminEmail, emailShell, detailRows } from "@/lib/mailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Feedback is EMAIL-ONLY — nothing is stored in MongoDB.
 * The review is sent straight to the admin email.
 */

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** POST /api/feedback — public: submit a review */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const rating = Number(body.rating);
  const review = String(body.review ?? "").trim().slice(0, 2000);

  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter your name" }, { status: 400 });
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Please select a rating" }, { status: 400 });
  }
  if (review.length < 5) {
    return NextResponse.json({ error: "Please write your review" }, { status: 400 });
  }

  const stars = "★".repeat(rating) + "☆".repeat(5 - rating);

  const sent = await sendMail({
    to: getAdminEmail(),
    subject: `New Feedback — ${stars} from ${name}`,
    html: emailShell(
      "New feedback received",
      detailRows([
        ["Name", esc(name)],
        ["Email", esc(email || "—")],
        ["Rating", `${stars} (${rating}/5)`],
        ["Review", esc(review)],
      ])
    ),
    replyTo: email || undefined,
  });

  if (!sent) {
    return NextResponse.json(
      { error: "Could not send your feedback right now. Please try again later." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
