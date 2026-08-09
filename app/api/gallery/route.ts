import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { GalleryImage } from "@/models/GalleryImage";
import { isAdmin } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_SIZE = 8 * 1024 * 1024; // 8MB (MongoDB doc limit is 16MB)
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];

/** GET /api/gallery — list image metadata (no binary data) */
export async function GET() {
  await connectDB();
  const images = await GalleryImage.find({}, { data: 0 })
    .sort({ createdAt: -1 })
    .lean();
  return NextResponse.json(
    images.map((img: any) => ({
      id: String(img._id),
      title: img.title,
      contentType: img.contentType,
      size: img.size,
      createdAt: img.createdAt,
    }))
  );
}

/** POST /api/gallery — admin upload (multipart form: file, title) */
export async function POST(req: Request) {
  if (!isAdmin()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");
  const title = String(form.get("title") ?? "");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }
  if (!ALLOWED.includes(file.type)) {
    return NextResponse.json(
      { error: "Only JPG, PNG, WEBP, GIF or AVIF images are allowed" },
      { status: 400 }
    );
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json(
      { error: "Image too large — maximum size is 8MB" },
      { status: 400 }
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  await connectDB();
  const doc = await GalleryImage.create({
    title: title || file.name,
    contentType: file.type,
    size: file.size,
    data: buffer,
  });

  return NextResponse.json({ ok: true, id: String(doc._id) }, { status: 201 });
}
