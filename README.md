# Twixy — Twist. Sip. Repeat.

> Pre-mix water beverage brand website. Flavor locked in the cap, released on twist.

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 16 | React framework (App Router) |
| **React** | 19 | UI library |
| **TypeScript** | 5 | Type safety |
| **Tailwind CSS** | 4 | Styling |
| **Framer Motion** | 12 | Animations |
| **Lucide React** | latest | Icons |

## Project Structure

```
twixy-website/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── FlavorSlider.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── BrandStory.tsx
│   │   └── ContactForm.tsx
│   ├── data/
│   │   └── products.ts      # Product data & flavor config
│   ├── products/            # Products pages
│   ├── how-it-works/        # How It Works page
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   ├── globals.css          # Global styles + Twixy theme
│   ├── layout.tsx           # Root layout + SEO metadata
│   └── page.tsx             # Home page
└── public/
    └── images/              # Product images
```

## Setup & Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm start
```

## Adding Real Product Images

Replace the SVG placeholders in `public/images/`:
- `black-currant-bottle.png` — Black Currant bottle
- `aam-panna-bottle.png` — Aam Panna bottle
- `how-it-works-poster.png` — 4-step poster
- `aam-panna-nutrition.png` — Nutrition label

Update paths in `app/data/products.ts`.

## Deploy on Vercel

1. Push repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import `twixy-website` repo
4. Click **Deploy**

Or: `npx vercel`

## Brand Colors

| Token | Hex |
|---|---|
| Twixy Blue | `#35BDF5` |
| Black Currant Purple | `#4B1D95` |
| Deep Berry | `#2D0A4E` |
| Aam Panna Mango | `#F5B84B` |
| Mango Orange | `#F28C28` |
| Cream | `#FFF4D8` |
| Dark Footer | `#120A1F` |

---

Made with ❤️ in India. Twist. Sip. Repeat.
