# Media Converter (Next.js)

Lightweight, SEO-focused media converter scaffold built with Next.js App Router, TypeScript, Tailwind, and Zod.

## Getting started

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

The app ships with a **mock media provider** (`lib/media/mockProvider.ts`) so the entire
UI/UX and API layer work out of the box with no external dependency.

## Going to production

Swap the mock provider for a real implementation of the `MediaProvider` interface
(`lib/media/provider.ts`) that talks to a **licensed** media-processing service you have
an actual agreement to use. Update `lib/media/metadata.ts` and `lib/media/convert.ts` to
return your real provider instead of `mockProvider`, and populate
`MEDIA_PROVIDER_API_KEY` / `MEDIA_PROVIDER_BASE_URL` in `.env.local`.

Also update `constants/formats.ts` → `APPROVED_SOURCE_HOSTS` with the hostnames of the
sources you're actually licensed/permitted to process — this allowlist is enforced
server-side in `lib/utils.ts` (`isApprovedMediaUrl`) as a basic SSRF guard, and doubles as
your compliance boundary: only add hosts you have the right to process.

## Structure

See the project layout under `app/`, `components/`, `hooks/`, `lib/`, `types/`, and
`constants/` — this mirrors the architecture in the original spec (Server Components by
default, `Converter` as the only major Client Component, Zod validation on both API
routes, and a provider abstraction for the conversion backend).
