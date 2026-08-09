import { NextResponse } from "next/server";
import { verifyPassword, setAdminSession } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const { password } = await req.json().catch(() => ({ password: "" }));
  if (typeof password !== "string" || !verifyPassword(password)) {
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }
  setAdminSession();
  return NextResponse.json({ ok: true });
}
