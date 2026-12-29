# Flenzo Culture

Next.js (App Router) storefront and admin, with Supabase.

## Run locally
1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Add `.env.local` with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   (the old `VITE_` names also work).
4. Run `npm run dev` and open http://localhost:3000.

## Deploy
Vercel builds it as a Next.js app. Set `NEXT_PUBLIC_SITE_URL` to the real domain for the sitemap and link previews.

Database changes are in `supabase/migrations/` and are run by hand in Supabase.

Orders go through WhatsApp. M-Pesa at checkout is a demo only.
