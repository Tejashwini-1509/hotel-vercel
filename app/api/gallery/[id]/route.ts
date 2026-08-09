import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { GalleryImage } from "@/models/GalleryImage";
import { isAdmin } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/gallery/[id] — serve the image binary straight from MongoDB */
export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  if (!mongoose.isValidObjectId(params.id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  await connectDB();
  const img = await GalleryImage.findById(params.id).lean<any>();
  if (!img) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const raw = Buffer.isBuffer(img.data) ? img.data : Buffer.from(img.data.buffer);
  const buffer = new Uint8Array(raw);
  return new NextResponse(buffer, {
    headers: {
      "Content-Type": img.contentType,
      "Content-Length": String(buffer.length),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}

/** DELETE /api/gallery/[id] — admin only */
export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  if (!isAdmin()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!mongoose.isValidObjectId(params.id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  await connectDB();
  await GalleryImage.findByIdAndDelete(params.id);
  return NextResponse.json({ ok: true });
}
