# Aadhira Loom & Lifestyle — Garments Showroom Prototype

> **Disclaimer**: Private concept prototype by Zentrix Technology. Fictional brand and demo content. Not an operational store.

---

## 🌟 Brand Overview

**Aadhira Loom & Lifestyle** ("*Tradition Tailored for Today*") is a premier garments showroom and artisanal handloom concept based in **Salem, Tamil Nadu**. Celebrating Salem's rich weaving heritage, the showroom brings together authentic pure silk sarees, tailored men's heritage kurtas, traditional kids' pattu pavadas, premium unstitched raw fabrics, and express 24-to-48 hour bespoke tailoring.

---

## 🏗️ Architecture & Tech Stack Overview

- **Build System & Framework**: [Vite 5](https://vitejs.dev/) + [React 18](https://react.dev/) + [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/) with a custom luxury palette (Deep Emerald `#1a4d3e`, Muted Gold `#d4af37`, Warm Ivory `#fcfbf7`, Dark Charcoal `#222222`)
- **Routing**: [React Router DOM 6](https://reactrouter.com/) with client-side SPA routing and page lazy-loading (`React.lazy`)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**: [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/) + `@testing-library/jest-dom`
- **State & Context**:
  - `LanguageContext`: Seamless English ('en') and Tamil ('ta') bilingual switcher with `localStorage` state persistence.
  - `EnquiryContext`: Global pre-filled product enquiry modal with focus trapping and local submission handling.

---

## ✨ Comprehensive Feature Summary

1. **6 Core Pages + 404 Error Page**:
   - **Home (`/`)**: 15 distinct sections including Hero with bilingual tagline, Trust Highlights, Featured Categories, New Arrivals, Bespoke Craftsmanship, 3-Step Tailoring Process, Fabric Showcase, Lookbook Gallery, Customer Testimonials, Store Experience, FAQ Accordion, and Interactive Map Placeholder.
   - **Collections (`/collections`)**: Complete garment catalog with real-time text search, multi-category filtering (Men, Women, Kids, Fabrics), price range sliders, size filters, customer rating filters, and sorting options (Featured, Price Low-High, Price High-Low, Newest).
   - **Product Detail (`/product/:id`)**: Comprehensive garment specification view featuring dual-language descriptions, fabric weave metadata, care instructions, size/color selectors, Silk Mark certification badge, direct "Enquire Now" pre-filling CTA, and Recently Viewed items bar.
   - **Custom Tailoring (`/tailoring`)**: Express 24-to-48 hour booking engine with a 3-step interactive booking form (Garment Type & Fit Selection, Measurement Details, Schedule Consultation).
   - **About Us (`/about`)**: Salem heritage story, weaver community empowerment highlights, Silk Mark certification authenticity guarantee, and master atelier credentials.
   - **Contact Us (`/contact`)**: Showroom location map placeholder, store hours, direct phone/email contact links, and interactive private styling session booking form.
   - **404 Not Found (`*`)**: Accessible custom fallback page with brand styling and rapid navigation links back to active sections.

2. **Rich Demo Catalog**:
   - 16 curated products across 4 categories (Men's Heritage, Women's Handloom Silks, Kids' Festive Wear, Fabrics & Suiting).
   - Detailed product attributes: IDs, names, Tamil translations, prices, descriptions, fabric types, sizes, color swatches, badges, and rating metrics.

3. **Bilingual Localization (EN / TA)**:
   - Instant language switching between English and Tamil across all navigation elements, buttons, titles, descriptions, FAQs, and forms.

4. **Interactive Forms & Modal Engine**:
   - Pre-filled Product Enquiry Modal accessible from any product card or detail view.
   - 3-Step Custom Tailoring booking form with measurement input and fit preference selection.
   - Showroom Visit & Styling appointment request form on Contact page.

5. **Accessibility & Technical Standards (WCAG AA Compliance)**:
   - Single `<h1>` tag per page for strict document outline hierarchy.
   - High-contrast visual palette passing WCAG AA guidelines.
   - Keyboard navigation support with visible focus rings (`focus-visible:ring-2`).
   - Semantic HTML5 structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).

6. **SEO & Zero Hotlinking Policy**:
   - Universal `<meta name="robots" content="noindex, nofollow" />` tag.
   - JSON-LD structured data for `LocalBusiness` and `Product`.
   - SVG visual placeholders with CSS gradients and traditional motifs (temple, peacock, mango, lotus) — **Zero external image hotlinking**.

---

## 💻 Getting Started (Windows PowerShell Commands)

### 1. Prerequisites
Ensure [Node.js](https://nodejs.org/) (v18 or higher) and `npm` are installed.

### 2. Clone / Setup Workspace
Open **Windows PowerShell** and navigate to your workspace directory:
```powershell
cd "e:\All Projects\Garments"
```

### 3. Install Dependencies
```powershell
npm install
```

### 4. Development Server
Start the Vite development server locally:
```powershell
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 5. Typecheck (TypeScript Verification)
Run the TypeScript compiler in `noEmit` mode to verify type safety:
```powershell
npx tsc --noEmit
# OR
npm run typecheck
```

### 6. Automated Testing (Vitest)
Execute all 7 test suites (54 tests):
```powershell
npm test
# OR
npm run test
```

### 7. Production Build
Compile and bundle the project for production:
```powershell
npm run build
```

### 8. Preview Production Build
Locally preview the generated `dist/` production build:
```powershell
npm run preview
```

---

## 🔒 Mandatory Disclaimer Notice

```text
Private concept prototype by Zentrix Technology. Fictional brand and demo content. Not an operational store.
```
