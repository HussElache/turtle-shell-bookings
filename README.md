# Turtle Shell Bookings — Backend

Next.js API for The Turtle Shell function hire enquiries (Supabase + Resend).

**Location:** `C:\Users\User\Desktop\turtle-shell-bookings`

## Setup

1. **Install dependencies**

   ```bash
   cd C:\Users\User\Desktop\turtle-shell-bookings
   npm install
   ```

2. **Environment**

   Copy `.env.example` to `.env.local` and fill in:

   - Supabase project URL + anon key + **service role** key
   - Resend API key
   - `NOTIFICATION_EMAIL` (your inbox)
   - `FROM_EMAIL` (verified sender in Resend)

3. **Database**

   In [Supabase](https://supabase.com) → SQL Editor, run `supabase/schema.sql`.

4. **Run locally**

   ```bash
   npm run dev
   ```

   API: `http://localhost:3000/api/enquiry`  
   Health page: `http://localhost:3000`

## Connect your React form

If the booking UI lives in the same Next.js app, use the patch in `docs/frontend-submit-patch.js` for `BookingForm`’s `submit()`.

If the form is a separate Vite/CRA app, set `fetch` to your deployed URL, e.g. `https://your-app.vercel.app/api/enquiry`, and enable CORS if needed.

## Deploy (Vercel)

Push to GitHub → import on [vercel.com](https://vercel.com) → add the same env vars → deploy.
