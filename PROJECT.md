# Project: Aadhira Loom & Lifestyle — Garments Showroom Prototype

## Architecture
- **Tech Stack**: Vite + React + TypeScript + Tailwind CSS + React Router + Lucide-react (or SVG icons).
- **Localization**: React Context (`LanguageContext`) managing English ('en') and Tamil ('ta') with persistence in `localStorage`.
- **State Management**:
  - `ProductContext` / custom hooks for product catalog, filters, search, sorting.
  - `RecentlyViewed` stored in `localStorage`.
  - `EnquiryModalContext` / state for pre-filling product info, focus trapping, validation, local success handling.
- **Routing**: React Router DOM (`createBrowserRouter` / `BrowserRouter`) with lazy loading (`React.lazy`) for Home, Collections, Product Detail, Custom Tailoring, About, Contact, and 404 (`*`).
- **Styling**: Tailwind CSS with custom palette:
  - Primary: Deep Emerald (`#1a4d3e`)
  - Accent: Muted Gold (`#d4af37` / `#c59b27`)
  - Background: Warm Ivory (`#fcfbf7` / `#f7f5f0`)
  - Neutral: Dark Charcoal (`#222222` / `#1a1a1a`)
  - Typography: Serif display font (Playfair / Cormorant / Georgia system stack) + Sans-serif body (Inter / system-ui stack).
- **SEO & Legal**:
  - `<meta name="robots" content="noindex, nofollow" />` on all pages.
  - JSON-LD structured data (LocalBusiness & Product marked as fictional/demo).
  - Universal Footer disclaimer: "Private concept prototype by Zentrix Technology. Fictional brand and demo content. Not an operational store."

## Code Layout
```
e:\All Projects\Garments\
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── public/
│   ├── favicon.ico
│   └── og-image.jpg (or SVG placeholder)
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── types/
│   │   ├── product.ts
│   │   ├── i18n.ts
│   │   └── form.ts
│   ├── data/
│   │   ├── products.ts (16+ items across Men, Women, Kids, Fabrics)
│   │   ├── translations.ts (EN / TA)
│   │   ├── FAQs.ts
│   │   └── testimonials.ts
│   ├── context/
│   │   ├── LanguageContext.tsx
│   │   └── EnquiryContext.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── AnnouncementBar.tsx
│   │   ├── common/
│   │   │   ├── SEO.tsx
│   │   │   ├── VisualPlaceholder.tsx
│   │   │   ├── LanguageSwitcher.tsx
│   │   │   └── Modal.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── TrustHighlights.tsx
│   │   │   ├── FeaturedCollections.tsx
│   │   │   ├── NewArrivals.tsx
│   │   │   ├── ProcessSteps.tsx
│   │   │   ├── FabricCategories.tsx
│   │   │   ├── LookbookGallery.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── StoreExperience.tsx
│   │   │   ├── FAQAccordion.tsx
│   │   │   └── MapPlaceholder.tsx
│   │   ├── product/
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductGrid.tsx
│   │   │   ├── ProductFilter.tsx
│   │   │   ├── ProductSort.tsx
│   │   │   ├── RecentlyViewed.tsx
│   │   │   └── EnquiryModal.tsx
│   │   └── forms/
│   │       ├── ContactForm.tsx
│   │       └── TailoringForm.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── CollectionsPage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── CustomTailoringPage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ContactPage.tsx
│   │   └── NotFoundPage.tsx
│   └── test/
│       └── setup.ts
├── tests/
│   ├── navigation.test.tsx
│   ├── language.test.tsx
│   ├── catalogue.test.tsx
│   ├── enquiry.test.tsx
│   └── forms.test.tsx
├── README.md
├── CONTENT_INVENTORY.md
└── VERIFICATION_REPORT.md
```

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| 1 | Infrastructure & Core App Shell | Vite, React, TS, Tailwind, React Router, Layout, Header, Footer, LanguageContext (EN/TA), SEO helper | None | DONE |
| 2 | Product Catalogue & Data Layer | 16+ Products, Search, Category/Price/Size Filter, Sorting, Product Detail, Recently Viewed | M1 | DONE |
| 3 | Interactive Enquiry & Forms | Pre-filled Enquiry Modal with Focus Trap & Local Submission, Tailoring Form, Contact Form | M1, M2 | DONE |
| 4 | Page Content Hardening & Visual Polish | Home (all 15 sections), About, Tailoring, Contact, 404, Accessibility (WCAG AA, focus, semantic HTML) | M1, M2, M3 | DONE |
| 5 | Automated Testing & Build Verification | 54 Vitest unit/component tests, TypeScript strict checks, Vite production build verification | M1-M4 | DONE |
| 6 | Deliverables, Content Inventory & Audit | README.md, CONTENT_INVENTORY.md, VERIFICATION_REPORT.md, Forensic Integrity Verification | M1-M5 | DONE |

## Interface Contracts
### LanguageContext
- `language`: 'en' | 'ta'
- `setLanguage`: (lang: 'en' | 'ta') => void
- `t`: (key: string) => string

### EnquiryContext
- `isOpen`: boolean
- `selectedProduct`: Product | null
- `openEnquiry`: (product?: Product) => void
- `closeEnquiry`: () => void
