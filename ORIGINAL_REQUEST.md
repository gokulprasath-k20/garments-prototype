# Original User Request

## Initial Request — 2026-07-26T19:36:19Z

Build a premium, fully working localhost-only garments showroom prototype for a fictional South Indian fashion retail brand called **Aadhira Loom & Lifestyle** (tagline: "Tradition Tailored for Today", located in Salem, Tamil Nadu). This is a private sales demo prepared by "Zentrix Technology" to pitch a modern replacement website to a potential garments client. It must run only on localhost — no deployment, no real data collection, no payment processing.

Working directory: e:\All Projects\Garments

Integrity mode: development

## Requirements

### R1. Complete Vite + React + TypeScript Application with 6 Core Pages

Create a fully functional single-page application using Vite + React + TypeScript with these pages: Home, Collections (catalogue), Product Detail, Custom Tailoring, About, and Contact — plus a custom 404 page. Use React Router with code-split routes and semantic URLs. Every navigation link must resolve to a real page with real content — no blank pages, no dead links, no placeholder-only pages.

The Home page must include all of these sections: announcement bar, responsive header with logo/nav/language switcher/mobile menu, hero section with original imagery (use CSS-based artistic placeholders or ImageGen if available — never hotlink external images), primary CTA ("Explore Collections") and secondary CTA ("Plan Your Visit"), trust highlights (family fashion under one roof, inclusive sizes, curated fabrics, express tailoring), featured collection cards (Men, Women, Kids, Fabrics & Suiting), new arrivals carousel/grid, custom tailoring story, "From Fabric to Fit" three-step process, fabric categories (Cotton, Linen, Denim, Rayon, Stretch blends, Occasion fabrics), lookbook/editorial gallery, fictional customer review cards clearly labelled "Demo testimonials", store experience section, FAQ accordion, map-style location placeholder, final enquiry CTA, and a complete footer with the notice: "Private concept prototype by Zentrix Technology. Fictional brand and demo content. Not an operational store."

### R2. Product Catalogue with 16+ Products, Filtering, Search, and Enquiry Flow

Create at least 16 original fictional products distributed across Men, Women, Kids, and Fabrics & Suiting categories. Each product must have: original name, category, demo price (INR), short description, fabric type, available demo sizes, colour options, a product image or CSS-based visual placeholder, a "Demo product" label, and an "Enquire" button.

Implement working catalogue functionality: text search, category filtering, price range filtering, size filtering, sort by price and newest, responsive product cards, empty-state design for no results, product detail route with related products, and recently viewed products stored in localStorage only. No cart or checkout.

When "Enquire" is clicked: open an accessible modal showing the selected product info, collect name/phone/message as demo fields, validate all fields, do NOT transmit data anywhere, on submission display "Demo enquiry captured locally. No information was transmitted.", and clear fields after acknowledgement. The modal must trap focus and close on Escape.

### R3. Bilingual (English/Tamil) Language Switcher, Custom Tailoring Page, and Contact Page

Implement a simple English/Tamil language switcher that covers: navigation items, main headings, primary CTAs, form labels, and key service descriptions. Use natural Tamil translations (not machine-looking transliteration). Store the chosen language in localStorage.

The Custom Tailoring page must include: express shirt tailoring description, fabric selection info, measurement consultation, fit preferences, estimated delivery explanation, three-step booking experience, and a local-only appointment form. Use "subject to final showroom confirmation" disclaimers where appropriate — no false guarantees.

The Contact page must use only fictional information: Phone +91 90000 00000, Email hello@aadhiraloom.example, Address "Demo Showroom, Salem, Tamil Nadu", Hours 10:00 AM–9:00 PM. Include accessible labels, local-only contact form, visit-planning CTA, store-hours card, map placeholder, social-media placeholders, and a clear "Demo contact details" notice.

### R4. Premium Visual Design, Accessibility, and Responsive Layout

Visual direction: deep emerald (#1a4d3e or similar), warm ivory, muted gold, and charcoal palette. Refined serif display font paired with readable sans-serif (use system fonts or optimized local fonts — no render-blocking third-party font loads). Generous whitespace, subtle textile-inspired patterns, elegant micro-interactions (respect prefers-reduced-motion), soft shadows, tasteful rounded corners. No excessive gradients, glassmorphism, or generic template appearance. Mobile-first responsive design with no horizontal overflow at any viewport.

Accessibility: proper semantic HTML, one meaningful H1 per page, logical heading order, keyboard-accessible menus/filters/modals/forms, visible focus states, accessible names for icon-only controls, proper form labels and error messages, sufficient colour contrast (WCAG AA minimum), meaningful image alt text, ARIA only where native HTML is insufficient.

### R5. SEO Structure, Performance, and Legal Safeguards

Add noindex/nofollow meta tags on every page. Include unique title and meta description per page, canonical helpers with placeholder URLs, Open Graph metadata with fictional info, LocalBusiness JSON-LD marked as fictional/demo, Product JSON-LD for demo products, favicon, and an original text-based logo.

Performance targets: Lighthouse Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+. LCP below 2.5s, initial payload below 2MB. Use responsive images, lazy-load below-the-fold images, explicit image width/height, code-split routes, minimize JavaScript, avoid unnecessary libraries.

Originality rules: Do NOT copy content, images, or design from balajigarmentssalem.com or any other real business website. All branding, layout, copy, products, testimonials, and contact info must be completely original and fictional. Mark fictional information as demo content where appropriate.

## Acceptance Criteria

### Build and Runtime
- [ ] `npm install` completes without errors
- [ ] `npm run dev` starts the dev server and the site loads at localhost
- [ ] `npm run build` produces a successful production build with zero errors
- [ ] TypeScript type-checking (`npx tsc --noEmit`) passes with zero errors
- [ ] No console errors or warnings in the browser during normal navigation through all pages

### Navigation and Pages
- [ ] All 6 main pages (Home, Collections, Product Detail, Custom Tailoring, About, Contact) render with real content — no blank or placeholder-only pages
- [ ] Custom 404 page renders for invalid routes
- [ ] Every link in the header, footer, and page content navigates to the correct page
- [ ] Mobile hamburger menu opens, shows all nav items, and closes correctly
- [ ] Language switcher toggles between English and Tamil, persists in localStorage, and updates visible headings/nav/CTAs

### Product Catalogue
- [ ] At least 16 fictional products exist, distributed across Men, Women, Kids, and Fabrics & Suiting
- [ ] Text search filters products by name/description
- [ ] Category filter, price range filter, and size filter all work correctly
- [ ] Sort by price (low-high, high-low) and newest works
- [ ] Empty state displays when no products match filters
- [ ] Clicking a product navigates to its detail page with full information
- [ ] Related products section appears on product detail pages
- [ ] Recently viewed products are stored in localStorage and displayed

### Enquiry Flow
- [ ] "Enquire" button on any product opens an accessible modal with product info pre-filled
- [ ] Modal traps focus and closes on Escape key
- [ ] Form validates name, phone, and message fields
- [ ] Submission does NOT make any network request (verify via Network tab or test)
- [ ] Success message reads "Demo enquiry captured locally. No information was transmitted."

### Forms (Contact and Tailoring)
- [ ] Contact form validates fields and shows local-only success message
- [ ] Tailoring appointment form validates and shows local-only success message
- [ ] No form on the site makes any external network request

### Responsive Design
- [ ] No horizontal scrollbar at viewports: 360×800, 390×844, 768×1024, 1366×768, 1920×1080
- [ ] Product cards, testimonials, and navigation adapt correctly at all viewports
- [ ] All modals and forms fit within the viewport and can be dismissed at mobile sizes

### Accessibility
- [ ] Every page has exactly one H1 element
- [ ] All form inputs have associated labels
- [ ] All interactive elements are keyboard-reachable and have visible focus indicators
- [ ] Colour contrast meets WCAG AA (4.5:1 for normal text, 3:1 for large text)

### Legal and Originality
- [ ] Every page includes noindex,nofollow meta tag
- [ ] Footer notice "Private concept prototype by Zentrix Technology. Fictional brand and demo content. Not an operational store." appears on every page
- [ ] No images are hotlinked from external websites
- [ ] All products, testimonials, contact info are clearly fictional

### Automated Tests
- [ ] At least 10 component/unit tests pass covering: navigation, mobile menu, language switcher, product search, filters, product detail navigation, enquiry modal, form validation, local-only submission, and 404 page
- [ ] Production build + preview runs successfully

### Deliverables
- [ ] README.md with exact Windows PowerShell commands for install, run, test, build
- [ ] Content inventory identifying all fictional/demo content
- [ ] Verification report with: build result, test results, routes tested, viewports verified, known limitations
