# Mayank Manan — website

Music production business website built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4 and Supabase.

## Pages
Home, About, Services, Music (Spotify embed), Pricing, Contact / booking form, Journal (blog).

## Run locally
```bash
npm install
cp .env.example .env.local   # add Supabase URL and anon key
npm run dev
```

## Content
All editable text, songs, services, pricing and blog posts live in `src/lib/site.ts`.
Items marked `SAMPLE` are placeholders to be replaced with real details.

## Database
`supabase/migrations/` creates the `booking_requests` table. Row Level Security lets
visitors insert booking requests but never read them. Apply with:
```bash
npx supabase link --project-ref <ref>
npx supabase db push
```
View submissions in the Supabase dashboard → Table Editor → `booking_requests`.
