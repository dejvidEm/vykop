# KREVO — Digital Haute Couture

A premium editorial creative studio portfolio theme built with Next.js 15. Sharp architecture, oversized typography, and a warm monochromatic palette inspired by luxury print journalism.

---

## Install

```bash
cd krevo
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Edit Content

All content is centralized in `/data`:

| File | Content |
|---|---|
| `data/site.ts` | Studio name, tagline, contact, stats |
| `data/navigation.ts` | Nav links |
| `data/works.ts` | Portfolio projects |
| `data/services.ts` | Services list |
| `data/team.ts` | Team members + philosophy + process |
| `data/testimonials.ts` | Client testimonials |
| `data/faq.ts` | Contact page FAQs |
| `data/privacy.ts` | Privacy policy sections |
| `data/info.ts` | Terms, Refund, Support policy pages |

---

## Branding

Edit fonts in `app/layout.tsx` — Epilogue and Inter are loaded via `next/font/google`.

Edit color tokens in `tailwind.config.ts` under `theme.extend.colors`. The palette uses a warm monochromatic system: Deep Black `#000000` as primary, warm off-white `#fdf8f8` as background.

---

## Deploy Vercel

```bash
npm install -g vercel
vercel
```

No extra configuration needed — the theme is fully static-compatible.

---

## Deploy Netlify

1. Connect your Git repository in the Netlify dashboard
2. Set build command: `npm run build`
3. Set publish directory: `.next`
4. Add environment variable: `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`

---

## Static Hosting

To export as a static site, add to `next.config.ts`:

```ts
const nextConfig = {
  output: "export",
}
```

Then run `npm run build`. Output goes to the `out/` directory.

Note: Dynamic routes (`/work/[slug]`) require `generateStaticParams` which is already implemented.

---

## Folder Structure

```
krevo/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Home
│   ├── works/              # Portfolio listing
│   ├── work/[slug]/        # Individual work detail
│   ├── about/              # Studio page
│   ├── services/           # Services listing
│   ├── contact/            # Contact + FAQ
│   ├── privacy/            # Privacy policy
│   └── info/               # Terms, Refund, Support
├── components/
│   ├── atoms/              # Tag
│   ├── commons/            # Navbar, Footer
│   ├── sections/           # Page sections
│   └── utils/              # FadeInUp animation wrapper
├── data/                   # All editable content
├── hooks/                  # useScrolled, useActiveLink
├── lib/
│   ├── animations/         # Animation constants
│   ├── forms/              # Contact form validation
│   ├── seo/                # Metadata helpers
│   └── utils/              # cn() helper
└── public/                 # Static assets
```

---

## Troubleshooting

**Images not loading** — External images from `lh3.googleusercontent.com` are configured in `next.config.ts`. Replace placeholder images with your own assets in `/public`.

**Font not displaying** — Ensure `--font-epilogue` and `--font-inter` CSS variables are applied. They are set in `app/layout.tsx` via `next/font/google`.

**Build errors** — Run `npx tsc --noEmit` to check TypeScript. Ensure all imports use `@/` aliases as configured in `tsconfig.json`.

---

## Support

For theme support, customization requests, or bug reports, contact the theme author via the platform where you purchased KREVO.
# vykop
