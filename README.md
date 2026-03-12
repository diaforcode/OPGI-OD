# OPGI Ouled Djellal – Website

Official website of the **Office de Promotion et de Gestion Immobilière d'Ouled Djellal** (Wilaya de Ouled djellal, Algeria).

Built with **Next.js 15 · TypeScript · Tailwind CSS · Shadcn UI · next-intl (i18n)**

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Install Shadcn UI (optional – for enhanced components)

```bash
npx shadcn@latest init
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) – it redirects to `/fr` by default.

---

## 🌐 Supported Languages

| Locale | Language | URL |
|--------|----------|-----|
| `fr`   | Français (default) | `/fr` |
| `en`   | English  | `/en` |
| `ar`   | العربية (RTL) | `/ar` |

Language switching is done via the navbar language selector. The Arabic locale automatically enables RTL layout direction.

---

## 📁 Project Structure

```
opgi-ouled-djellal/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Redirect → /fr
│   ├── globals.css             # Global styles
│   └── [locale]/
│       ├── layout.tsx          # Locale layout (font, RTL, i18n provider)
│       ├── page.tsx            # Homepage
│       ├── about/page.tsx      # About page
│       ├── projects/page.tsx   # Projects page (with filters)
│       ├── news/page.tsx       # News & Announcements (with filters)
│       └── contact/page.tsx    # Contact page (with form)
├── components/
│   └── layout/
│       ├── Navbar.tsx          # Responsive navbar + lang switcher
│       └── Footer.tsx          # Full footer
├── messages/
│   ├── fr.json                 # French translations
│   ├── en.json                 # English translations
│   └── ar.json                 # Arabic translations
├── i18n.ts                     # next-intl config
├── middleware.ts               # Locale routing middleware
├── next.config.ts              # Next.js + next-intl config
├── tailwind.config.ts          # Tailwind with custom tokens
└── package.json
```

---

## 🎨 Design System

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `brand-700` | `#3b41c8` | Primary actions, links |
| `brand-900` | `#1a2163` | Hero backgrounds, nav top bar |
| `gold-400`  | `#e4b74a` | Accent, highlights |
| `neutral-*` | Gray scale | Text, backgrounds |

### Typography

- **Display** – Playfair Display (headings, titles)
- **Body** – Inter (all body text, UI)
- **Arabic** – Noto Sans Arabic (RTL locale)

### Components (globals.css)

- `.btn-primary` – filled brand button
- `.btn-secondary` – ghost white button (for dark backgrounds)
- `.btn-outline` – outlined brand button
- `.card` – white rounded card with shadow
- `.badge`, `.badge-blue`, `.badge-green`, `.badge-amber` – status badges
- `.hero-gradient` – dark blue gradient background
- `.page-hero` – standard page hero section
- `.gold-divider` – gold accent line for section headers
- `.page-container` – max-width centered container
- `.section-padding` – vertical section spacing

---

## 🔧 Customization

### Adding real data

Replace the static arrays in `app/[locale]/projects/page.tsx` and `app/[locale]/news/page.tsx` with API calls or CMS data.

### Adding pages

Create `app/[locale]/your-page/page.tsx` and add the route to the nav links in `components/layout/Navbar.tsx`.

### Updating translations

Edit `messages/fr.json`, `messages/en.json`, and `messages/ar.json`.

---

## 📦 Key Dependencies

```json
{
  "next": "15.x",
  "next-intl": "^3.x",
  "lucide-react": "^0.475.x",
  "tailwindcss": "^3.x"
}
```

---

## 📝 Notes

- The **contact form** is a frontend-only form. Connect it to an API route or email service (e.g., Nodemailer, Resend) for production.
- The **map** on the contact page is a placeholder. Replace it with a Google Maps or Leaflet embed.
- The **project images** are placeholder gradients. Replace `.h-48 bg-gradient-to-br` blocks with `<Image>` components pointing to real photos.
- Font loading uses `next/font/google` for optimal performance.

---

*OPGI Ouled Djellal © 2025 – Sous tutelle du Ministère de l'Habitat, de l'Urbanisme et de la Ville*
