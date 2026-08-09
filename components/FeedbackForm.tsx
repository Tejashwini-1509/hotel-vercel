"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-xl border border-leaf-deep/20 bg-rice px-4 py-3 outline-none transition focus:border-turmeric";
const labelCls =
  "mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft";

export default function FeedbackForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [review, setReview] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!rating) {
      setStatus({ kind: "err", text: "Please select a star rating." });
      return;
    }
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, rating, review }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus({ kind: "ok", text: "Thank you! Your feedback has been sent to us." });
        setName("");
        setEmail("");
        setRating(0);
        setReview("");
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
        <div>
          <label htmlFor="fb-name" className={labelCls}>
            Your name *
          </label>
          <input
            id="fb-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputCls}
            placeholder="Full name"
          />
        </div>
        <div>
          <label htmlFor="fb-email" className={labelCls}>
            Email (optional)
          </label>
          <input
            id="fb-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="mt-4">
        <span className={labelCls}>Your rating *</span>
        <div className="flex gap-1.5" role="radiogroup" aria-label="Rating out of 5 stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={rating === star}
              aria-label={`${star} star${star > 1 ? "s" : ""}`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              className={`text-3xl leading-none transition ${
                star <= (hover || rating) ? "text-turmeric" : "text-leaf-deep/20"
              }`}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="fb-review" className={labelCls}>
          Your review *
        </label>
        <textarea
          id="fb-review"
          required
          rows={4}
          value={review}
          onChange={(e) => setReview(e.target.value)}
          className={inputCls}
          placeholder="How was the food and service?"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Submit feedback"}
      </button>
    </form>
  );
}
