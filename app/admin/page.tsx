"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

type GalleryItem = {
  id: string;
  title: string;
  contentType: string;
  size: number;
  createdAt: string;
};

type Booking = {
  id: string;
  name: string;
  phone: string;
  email: string;
  category: string;
  eventDate: string;
  guests: string;
  message: string;
  createdAt: string;
};

function formatSize(bytes: number) {
  if (bytes > 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

export default function AdminPage() {
  const [checked, setChecked] = useState(false);
  const [authed, setAuthed] = useState(false);

  // login state
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // gallery state
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loadingItems, setLoadingItems] = useState(false);

  // bookings state
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [tab, setTab] = useState<"gallery" | "bookings">("gallery");

  // upload state
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [title, setTitle] = useState("");
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const loadItems = useCallback(async () => {
    setLoadingItems(true);
    try {
      const res = await fetch("/api/gallery", { cache: "no-store" });
      if (res.ok) setItems(await res.json());
    } finally {
      setLoadingItems(false);
    }
  }, []);

  const loadBookings = useCallback(async () => {
    setLoadingBookings(true);
    try {
      const res = await fetch("/api/catering", { cache: "no-store" });
      if (res.ok) setBookings(await res.json());
    } finally {
      setLoadingBookings(false);
    }
  }, []);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        setAuthed(!!d.authed);
        setChecked(true);
        if (d.authed) {
          loadItems();
          loadBookings();
        }
      })
      .catch(() => setChecked(true));
  }, [loadItems, loadBookings]);

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoggingIn(false);
    if (res.ok) {
      setAuthed(true);
      setPassword("");
      loadItems();
      loadBookings();
    } else {
      setLoginError("Wrong password. Try again.");
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthed(false);
    setItems([]);
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setMessage({ kind: "err", text: "Choose an image first." });
      return;
    }
    setUploading(true);
    setMessage(null);
    const form = new FormData();
    form.append("file", file);
    form.append("title", title);
    const res = await fetch("/api/gallery", { method: "POST", body: form });
    setUploading(false);
    if (res.ok) {
      setMessage({ kind: "ok", text: "Image uploaded to the gallery." });
      setFile(null);
      setTitle("");
      if (fileInput.current) fileInput.current.value = "";
      loadItems();
    } else {
      const data = await res.json().catch(() => ({}));
      setMessage({ kind: "err", text: data.error || "Upload failed." });
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this image from the gallery?")) return;
    const res = await fetch(`/api/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      setMessage({ kind: "ok", text: "Image deleted." });
    } else {
      setMessage({ kind: "err", text: "Delete failed." });
    }
  }

  async function handleDeleteBooking(id: string) {
    if (!confirm("Delete this catering booking?")) return;
    const res = await fetch(`/api/catering/${id}`, { method: "DELETE" });
    if (res.ok) {
      setBookings((prev) => prev.filter((b) => b.id !== id));
      setMessage({ kind: "ok", text: "Booking deleted." });
    } else {
      setMessage({ kind: "err", text: "Delete failed." });
    }
  }

  /* ---------------- render ---------------- */

  if (!checked) {
    return (
      <div className="grid min-h-screen place-items-center bg-leaf-deep text-rice">
        <p className="font-display">Loading…</p>
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="leaf-texture grid min-h-screen place-items-center bg-leaf-deep px-6">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-leaf border border-turmeric/30 bg-leaf p-8 shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
        >
          <p className="section-eyebrow !text-turmeric">Admin panel</p>
          <h1 className="mb-1 font-display text-2xl text-rice">
            Malgudi&apos;s Gallery
          </h1>
          <p className="mb-6 text-sm text-rice/70">
            Sign in to upload and manage gallery photos.
          </p>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-rice/70">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            className="mb-3 w-full rounded-xl border border-rice/20 bg-leaf-deep/60 px-4 py-3 text-rice outline-none transition focus:border-turmeric"
            placeholder="Enter admin password"
          />
          {loginError && (
            <p className="mb-3 text-sm font-medium text-[#f2b1a4]">{loginError}</p>
          )}
          <button
            type="submit"
            disabled={loggingIn || !password}
            className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loggingIn ? "Signing in…" : "Sign in"}
          </button>
          <Link
            href="/"
            className="mt-4 block text-center text-sm text-rice/60 hover:text-turmeric"
          >
            ← Back to website
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rice">
      {/* admin header */}
      <header className="sticky top-0 z-40 border-b border-turmeric/25 bg-leaf-deep">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-turmeric">
              Admin panel
            </p>
            <h1 className="font-display text-lg leading-tight text-rice">
              Gallery manager
            </h1>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href="/gallery"
              className="rounded-full border border-rice/30 px-4 py-2 text-sm font-medium text-rice transition hover:border-turmeric hover:text-turmeric"
            >
              View gallery
            </Link>
            <button
              onClick={handleLogout}
              className="rounded-full bg-turmeric px-4 py-2 text-sm font-semibold text-leaf-deep transition hover:bg-rice"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {message && (
          <div
            role="status"
            className={`mb-6 rounded-2xl border px-5 py-3.5 text-sm font-medium ${
              message.kind === "ok"
                ? "border-leaf/30 bg-leaf/10 text-leaf-deep"
                : "border-kumkum/40 bg-kumkum/10 text-kumkum"
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-[0.9fr_1.1fr] items-start gap-8 max-md:grid-cols-1">
          {/* -------- upload card -------- */}
          <form
            onSubmit={handleUpload}
            className="rounded-3xl border border-leaf-deep/10 border-t-[6px] border-t-turmeric bg-white p-7 shadow-card"
          >
            <h2 className="mb-1 font-display text-xl">Upload a photo</h2>
            <p className="mb-5 text-sm text-ink-soft">
              JPG, PNG, WEBP, GIF or AVIF — up to 8MB. Stored directly in
              MongoDB and shown instantly on the Gallery page.
            </p>

            <label
              htmlFor="file"
              className="mb-4 grid cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-leaf-deep/25 bg-rice px-4 py-8 text-center transition hover:border-turmeric"
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Selected preview"
                  className="max-h-56 rounded-xl object-contain"
                />
              ) : (
                <span className="text-sm text-ink-soft">
                  <span className="mb-1 block font-display text-base text-leaf-deep">
                    Click to choose an image
                  </span>
                  or drag &amp; drop onto this box
                </span>
              )}
              <input
                id="file"
                ref={fileInput}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                className="sr-only"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
            </label>

            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
              Title (optional)
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Naati style thali"
              className="mb-5 w-full rounded-xl border border-leaf-deep/20 bg-rice px-4 py-3 outline-none transition focus:border-turmeric"
            />

            <button
              type="submit"
              disabled={uploading || !file}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {uploading ? "Uploading…" : "Upload to gallery"}
            </button>
          </form>

          {/* -------- image list -------- */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl">
                Gallery photos{" "}
                <span className="text-sm font-body text-ink-soft">
                  ({items.length})
                </span>
              </h2>
              <button
                onClick={loadItems}
                className="rounded-full border border-leaf-deep/20 px-4 py-1.5 text-sm font-medium transition hover:border-turmeric hover:text-kumkum"
              >
                Refresh
              </button>
            </div>

            {loadingItems ? (
              <p className="rounded-2xl bg-white p-6 text-sm text-ink-soft shadow-card">
                Loading photos…
              </p>
            ) : items.length === 0 ? (
              <p className="rounded-2xl bg-white p-6 text-sm text-ink-soft shadow-card">
                No photos yet. Upload the first one on the left — it will appear
                on the public Gallery page immediately.
              </p>
            ) : (
              <ul className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                {items.map((img) => (
                  <li
                    key={img.id}
                    className="overflow-hidden rounded-2xl border border-leaf-deep/10 bg-white shadow-card"
                  >
                    <img
                      src={`/api/gallery/${img.id}`}
                      alt={img.title || "Gallery image"}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="flex items-center justify-between gap-2 px-3.5 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {img.title || "Untitled"}
                        </p>
                        <p className="text-xs text-ink-soft">
                          {formatSize(img.size)} ·{" "}
                          {new Date(img.createdAt).toLocaleDateString("en-IN")}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDelete(img.id)}
                        className="flex-shrink-0 rounded-full border border-kumkum/40 px-3 py-1.5 text-xs font-semibold text-kumkum transition hover:bg-kumkum hover:text-rice"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
