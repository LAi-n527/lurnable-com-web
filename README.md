# lurnable.com (public pages)

The new public pages of lurnable.com, built to the approved v2 design (21 Dec 2026).

- Next.js 16, static export (`out/`), deployed on Vercel.
- Only the public paths listed in `docs/front-end/go-live-plan.md` (lurnable-2027) come here. The edge router sends everything else (the UCP system, Proposal & Invoice, instruments, LADI) to the Replit app, unchanged.
- Design tokens are copied from lurnable.ai (`src/app/tokens.css`). `npm run check:tokens <path to lurnable-2027 globals.css>` fails if they drift.
- Titles go through `title()` (`src/lib/text.ts`), the shared `formatTitle` rule plus lower-case domain names.
- No secrets in this repo. Nothing goes live on a public domain without the founder's approval.

```
npm install
npm run dev      # http://localhost:3100
npm run build    # static site in out/
```
