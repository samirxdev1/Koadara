# Kodeara — AI product studio

Marketing site for **Kodeara**, built with Next.js 14 (App Router), Tailwind CSS and a
bento-grid design system. The site leads with the studio's flagship product: a custom
**AI calling agent** (`/ai-calling-agent`).

## Routes

| Route              | What it is                                                                 |
| ------------------ | -------------------------------------------------------------------------- |
| `/`                | Studio homepage — hero, capabilities bento, product spotlight, work, studio, testimonials, contact |
| `/ai-calling-agent`| Product landing page — live call simulation, features, deployment, integrations, pricing, FAQ |
| `/team`            | The people behind the studio                                               |
| `/api/contact`     | Contact-form endpoint (Supabase, with a dev-mode fallback)                 |
| `/api/voice/leads` | Lead capture endpoint used by deployed voice agents                        |

## Design system

The visual language is intentionally quiet: warm paper, ink, hairline rules and one
restrained accent. Everything sits on a 12-column bento grid built from one surface
primitive (`.bento`), so density can change without the site losing its rhythm.

| Token        | Value     | Use                                  |
| ------------ | --------- | ------------------------------------ |
| `paper`      | `#f1f0ea` | Page background                      |
| `surface`    | `#fbfaf7` | Bento cards                          |
| `surface-2`  | `#e9e7de` | Secondary tiles, previews            |
| `ink`        | `#0d0e0f` | Text, primary buttons, dark tiles    |
| `muted`      | `#6d6d66` | Body copy, metadata                  |
| `line`       | `#dfddd3` | Hairlines                            |
| `accent`     | `#5b3fe4` | Live states and the smallest accents |

Type: **Geist** (UI + display) and **Geist Mono** (indices, labels, data), self-hosted
from `src/app/fonts` via `next/font/local`. Headlines are medium weight with tight
tracking; no decorative gradients.

Motion is CSS-first — scroll reveals via `IntersectionObserver`, a marquee, an audio
equalizer, hover lifts and an interactive call simulation. All of it respects
`prefers-reduced-motion`, and nothing hides content without JavaScript.

## Structure

```
src/
├─ app/                 # routes, metadata, global styles
├─ components/
│  ├─ layout/           # navbar + footer
│  ├─ ui/               # Reveal, Counter, Waveform, SectionHeading, Logo
│  ├─ home/             # homepage sections
│  ├─ agent/            # AI calling agent landing page sections
│  └─ team/             # team bento grid
├─ constants/           # team data, brand tokens
└─ lib/                 # utilities
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

### Environment

Copy `.env.example` to `.env.local` and fill in what you need:

```bash
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_URL=
VOICE_AGENT_API_KEY=
```

Without Supabase credentials the contact form still works locally — the API route
acknowledges submissions in dev mode instead of failing.

## Notes

- The call transcripts on `/ai-calling-agent` are simulated (no audio is bundled) and
  labelled as such in the UI.
- Copy, pricing shape and testimonials are editable data inside each section file;
  no CMS is wired up.
