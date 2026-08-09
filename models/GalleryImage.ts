import mongoose, { Schema, models, model } from "mongoose";

/**
 * Gallery image stored DIRECTLY in MongoDB as binary (Buffer).
 * No Cloudinary / external storage.
 * MongoDB document limit is 16MB — uploads are capped at 8MB in the API.
 */
export interface IGalleryImage {
  _id: mongoose.Types.ObjectId;
  title: string;
  contentType: string;
  size: number;
  data: Buffer;
  createdAt: Date;
}

const GalleryImageSchema = new Schema<IGalleryImage>({
  title: { type: String, default: "" },
  contentType: { type: String, required: true },
  size: { type: Number, required: true },
  data: { type: Buffer, required: true },
  createdAt: { type: Date, default: Date.now },
});

export const GalleryImage =
  models.GalleryImage || model<IGalleryImage>("GalleryImage", GalleryImageSchema);
