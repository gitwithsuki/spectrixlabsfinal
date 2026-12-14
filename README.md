# SPECTRIX Engineering Labs

**Beyond Circuits. Beyond Limits.**

An interactive electronics learning platform: a React + Vite + Tailwind home page with two
static virtual-laboratory tracks — Analog and Digital Electronics — each with seven
browser-based circuit simulation labs.

## Structure

```
├── index.html                  # Vite entry (React home page)
├── src/                        # Home page (React + TypeScript + Tailwind)
│   ├── App.tsx
│   ├── components/             # Navbar, Hero, Labs, About, Highlights, Developers, Contact, Footer
│   ├── data/site.ts            # Editable site data: team, institution, event, contact email, socials
│   └── index.css               # Tailwind layers + self-hosted font-face rules
├── public/
│   ├── fonts/                  # Self-hosted woff2 (Inter, Space Grotesk, JetBrains Mono)
│   ├── spectrix-registry.js    # Shared registry of all 14 lab levels (window.SPECTRIX_LEVELS)
│   ├── spectrix-tokens.css     # Single source of truth for design tokens
│   ├── spectrix-shell.css      # Shared lab chrome styles (.sx- prefixed)
│   ├── spectrix-shell.js       # Shared lab chrome behaviour (header, breadcrumb, prev/next, completion)
│   ├── analog/                 # Analog hub (index.html) + 7 lab pages (Analog_1A … Analog_2C)
│   └── digital/                # Digital hub (index.html) + 7 lab pages (Digital_1A … Digital_2C)
└── scripts/
    └── inject-shell.mjs        # Build-time helper that injects the shell into lab pages
```

## Tracks & levels

| Track  | Levels                                              |
| ------ | --------------------------------------------------- |
| Analog | 1A · 1B · 1C · 1D · 2A · 2B · 2C (amber accent)     |
| Digital| 1A · 1B · 1C · 1D · 2A · 2B · 2C (cyan accent)      |

Each lab is a self-contained static HTML page. The shared shell (`spectrix-shell.css` +
`spectrix-shell.js`) adds consistent header, breadcrumb, level switching, prev/next
navigation, a completion tracker (localStorage) and one shared theme toggle.

## Filling in real data

Open `src/data/site.ts` and add:

- `TEAM` — name, role, department, GitHub and LinkedIn URLs (a photo can replace initials).
- `INSTITUTION`, `EVENT`, `CONTACT_EMAIL` — shown in the contact card once set.
- `SOCIAL_LINKS` — footer social icons.

Sections with no data (Developers, Contact, social icons) are hidden automatically.

## Development

```bash
npm install
npm run dev        # local dev server
npm run build      # production build into dist/
npm run preview    # preview the production build
npm run typecheck  # TypeScript check
```

## Deployment

Fully static — deploy the `dist/` folder to Vercel, Cloudflare Pages or any static host.
Links are case-sensitive in production: lab file names must match exactly
(e.g. `Analog_1B.html`).
