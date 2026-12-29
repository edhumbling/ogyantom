# Fire Remnant Clan

Responsive Next.js website for Fire Remnant Clan (FRC), an online prayer ministry led by Watchman Opanin Thomas. Preserved by Grace \u2022 Ignited by Fire \u2022 United in Purpose.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Bun
- Phosphor Icons

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Use local `.env.local` files for anything environment-specific and keep production values in Vercel or Sanity-hosted deployment settings.

```bash
cp .env.example .env.local
cp studio-fire-remnant-clan/.env.example studio-fire-remnant-clan/.env.local
```

For Vercel-managed local env sync:

```bash
vercel env pull .env.local --yes
```

The Studio only exposes `SANITY_STUDIO_*` variables to the browser bundle. Keep deploy-only values such as hostnames, app ids, and tokens on non-`SANITY_STUDIO_*` names.

## Assets

Ministry brand assets live in `public/brand/`. App favicon assets are generated from the ministry logo in `src/app/icon.png` and `src/app/apple-icon.png`.
