# Malgudi's Naati Style Hotel — BTM 2nd Stage

Modern redesign of https://mysiteind.wixsite.com/malgudis2 as a Next.js
(App Router) site with admin gallery, catering booking + feedback via email.

## Stack
- Next.js 14 (App Router) + TypeScript + **Tailwind CSS**
- **MongoDB (Mongoose)** — used ONLY for gallery images (stored as binary
  directly in MongoDB, no Cloudinary)
- **Nodemailer (SMTP)** — catering bookings and feedback are **EMAIL-ONLY**,
  nothing is stored in the database

## Pages
- `/`          — single-page site: hero, digital menu, contactless booking,
                 **catering booking form**, contact, footer
- `/about`     — about the hotel + **feedback form**
- `/gallery`   — public gallery of admin-uploaded photos
- `/admin`     — password-protected panel: upload / delete gallery images

## How catering booking works (email-only)
1. User selects a category (Function, Party, Marriage, Birthday,
   Corporate Event, Other) and fills name / phone / email / date / guests /
   details.
2. On submit the details are emailed to **ADMIN_EMAIL** (test@gmail.com).
3. The user receives a confirmation email: "Your booking is successful.
   Hotel management will contact you shortly."
4. Nothing is saved to MongoDB.

## How feedback works (email-only)
On the About page the user gives a star rating + review -> emailed to
**ADMIN_EMAIL**. Nothing is saved to MongoDB.

## API routes
- `POST /api/catering`       — submit catering booking (sends 2 emails)
- `POST /api/feedback`       — submit feedback (sends 1 email)
- `POST /api/auth/login`     — admin sign in
- `POST /api/auth/logout`    — sign out
- `GET  /api/auth/me`        — session check
- `GET  /api/gallery`        — list image metadata
- `POST /api/gallery`        — upload image (admin, max 8MB)
- `GET  /api/gallery/[id]`   — serves image binary from MongoDB
- `DELETE /api/gallery/[id]` — delete image (admin)

## Setup
```bash
cp .env.example .env.local
npm install
npm run dev     # http://localhost:3000
```

Fill `.env.local`:
- `MONGODB_URI`    — MongoDB connection string (gallery only)
- `ADMIN_PASSWORD` — password for /admin
- `AUTH_SECRET`    — any long random string
- `ADMIN_EMAIL`    — where bookings/feedback are delivered (test@gmail.com)
- `SMTP_HOST/PORT/USER/PASS` — the account that SENDS the emails.
  Gmail: turn on 2-step verification, create an App Password at
  https://myaccount.google.com/apppasswords, use it as SMTP_PASS.

If SMTP is not configured, the booking form shows an error and asks the
user to call instead (since bookings are not stored anywhere, email must
work for the form to succeed).

## Production
```bash
npm run build && npm run start
```
Deploy to Vercel or any Node host with the env vars set.
