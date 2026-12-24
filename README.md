# NFC Co. website

A one-page pre-launch site with a wishlist. Built with Next.js 16 (App Router, TypeScript) and Supabase.

## Run it locally

```
npm install
copy .env.example .env.local   # then fill in the two Supabase values
npm run dev
```

## Supabase (wishlist)

0. Already done: the project `nfc-co` (Mumbai) exists in the owner's Supabase account, with the table. Ask the owner for access.
1. For a new one, create a project in the **Mumbai (ap-south-1)** region.
2. SQL Editor → New query → paste `supabase-wishlist.sql` → Run.
3. Project Settings → API Keys: copy the project URL and the **publishable** key into `.env.local` and the hosting settings as
   `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`. Never give them a `NEXT_PUBLIC_` name.
4. To download the list: Table Editor → `wishlist` → Export → CSV.

## Deploy (e.g. Vercel)

Import the folder, add `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and `NEXT_PUBLIC_SITE_URL` (the final domain) in the
project's environment variables, and deploy. Vercel serves gzip/brotli by default.

## Things the owner still has to decide

All in `lib/site.ts`:

- `prices`: leave `null` to show "Price at launch"
- `contact`: email or WhatsApp; the footer and privacy page show it once it is filled in
- `story`: the "Our story" section stays hidden while this is `null`
- `faq`: questions and answers, edit freely
- the domain → `NEXT_PUBLIC_SITE_URL`

Pack size ("Pack of 3") is in `app/page.tsx`.

## Fonts

Clash Display (Medium) and Satoshi (Regular, Medium) from fontshare.com, loaded in `app/fonts.ts` with `next/font/local`
and served from our own site. `scripts/get-fonts.mjs` downloads them into `app/fonts/` before every `dev` and `build`
(also on Vercel). They are not committed: the ITF Free Font License allows self-hosting but not sharing the files
from a public repository.

## Where things are

| | |
|---|---|
| `app/page.tsx` | the page: opening, products |
| `components/Wishlist.tsx` | the wishlist window |
| `app/api/wishlist/route.ts` | server route: checks, rate limit, bot trap, saves to Supabase |
| `lib/validate.ts` | form checks, shared by the browser and the server |
| `app/privacy/page.tsx` | privacy policy |
| `3d/` | source of the 3D opening and the card-taps-phone scene (three.js). After a change run `npm run build:3d` |
| `public/intro.js` | built from `3d/`, do not edit by hand |
