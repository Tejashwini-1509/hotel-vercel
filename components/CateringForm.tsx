"use client";

import { useState } from "react";

const CATEGORIES = ["Function", "Party", "Marriage", "Birthday", "Corporate Event", "Other"];

const inputCls =
  "w-full rounded-xl border border-leaf-deep/20 bg-rice px-4 py-3 outline-none transition focus:border-turmeric";
const labelCls =
  "mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft";

export default function CateringForm() {
  const [form, setForm] = useState({
    category: "",
    name: "",
    phone: "",
    email: "",
    eventDate: "",
    guests: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch("/api/catering", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus({
          kind: "ok",
          text: "Your booking is successful. Hotel management will contact you shortly. A confirmation email has been sent to you.",
        });
        setForm({ category: "", name: "", phone: "", email: "", eventDate: "", guests: "", message: "" });
      } else {
        setStatus({ kind: "err", text: data.error || "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ kind: "err", text: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-leaf-deep/10 border-t-[6px] border-t-turmeric bg-white p-8 shadow-card max-sm:p-6"
    >
      {status && (
        <div
          role="status"
          className={`mb-5 rounded-2xl border px-5 py-3.5 text-sm font-medium ${
            status.kind === "ok"
              ? "border-leaf/30 bg-leaf/10 text-leaf-deep"
              : "border-kumkum/40 bg-kumkum/10 text-kumkum"
          }`}
        >
          {status.text}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
        <div className="col-span-2 max-sm:col-span-1">
          <label htmlFor="cat-category" className={labelCls}>
            Booking category *
          </label>
          <select
            id="cat-category"
            required
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
            className={inputCls}
          >
            <option value="" disabled>
              Select category — Function, Party…
            </option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cat-name" className={labelCls}>
            Your name *
          </label>
          <input
            id="cat-name"
            required
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className={inputCls}
            placeholder="Full name"
          />
        </div>

        <div>
          <label htmlFor="cat-phone" className={labelCls}>
            Phone number *
          </label>
          <input
            id="cat-phone"
            required
            type="tel"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={inputCls}
            placeholder="e.g. 9019147825"
          />
        </div>

        <div>
          <label htmlFor="cat-email" className={labelCls}>
            Email *
          </label>
          <input
            id="cat-email"
            required
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className={inputCls}
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="cat-date" className={labelCls}>
            Event date
          </label>
          <input
            id="cat-date"
            type="date"
            value={form.eventDate}
            onChange={(e) => set("eventDate", e.target.value)}
            className={inputCls}
          />
        </div>

        <div className="col-span-2 max-sm:col-span-1">
          <label htmlFor="cat-guests" className={labelCls}>
            Number of guests
          </label>
          <input
            id="cat-guests"
            type="number"
            min="1"
            value={form.guests}
            onChange={(e) => set("guests", e.target.value)}
            className={inputCls}
            placeholder="e.g. 100"
          />
        </div>

        <div className="col-span-2 max-sm:col-span-1">
          <label htmlFor="cat-message" className={labelCls}>
            Event details
          </label>
          <textarea
            id="cat-message"
            rows={4}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            className={inputCls}
            placeholder="Venue, food preferences, timing — anything we should know"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Submitting…" : "Submit catering booking"}
      </button>
    </form>
  );
}
