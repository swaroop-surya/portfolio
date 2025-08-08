## Overview

This repository contains a static, single‑page portfolio site built with plain HTML and CSS. It uses global utility classes, section‑scoped component classes, and a small external helper script from TeleportHQ for mobile menu behavior.

- Entry points: `index.html` (main site), `404.html` (error page)
- Styles: `style.css` (design tokens, global utilities), `index.css` (page components), `404.css`
- Assets: `public/`
- Locales: `locales/` (placeholder)

## Quick start

- Open `index.html` directly in a browser, or serve the folder:
  - Python: `python3 -m http.server` (then open `http://localhost:8000`)
  - Node (any static server): `npx http-server` or `npx serve`

## External dependencies

- CSS reset + fonts are linked in `index.html`
- TeleportHQ helper: `@teleporthq/teleport-custom-scripts` is loaded via a script tag. It powers the mobile menu toggling via `data-role` attributes.

## Project structure

- `index.html`: Main page markup
- `index.css`: Styles for the `index.html` sections/components (prefixed with `home-`)
- `style.css`: Global design tokens and utility classes
- `404.html`, `404.css`: Not‑found page
- `public/`: Static assets (e.g., `default-img.svg`)
- `locales/`: i18n placeholder (`en.json`)

## Public API surface

Because this is a static site, the public API is the CSS class contract and the HTML structure. The following are considered stable:

- Global utility classes from `style.css`
- Section and component classes from `index.css` and `404.css`
- TeleportHQ `data-role` hooks for mobile menu:
  - `data-role="BurgerMenu"` – clickable toggle
  - `data-role="MobileMenu"` – container to show/hide
  - `data-role="CloseMobileMenu"` – close control

## Global utilities (from `style.css`)

- `.button`: Base button appearance
- `.input`: Text input style
- `.textarea`: Textarea style
- `.list`, `.list-item`: Unstyled list helpers
- Typography utility classes:
  - `.Section-Heading`, `.Section-Text`
  - `.Card-Heading`, `.Card-Text`
  - `.Content`, `.Anchor`, `.Navbar-Link`

### Design tokens (CSS variables)

Defined on `:root` in `style.css`:

```
--dl-color-gray-500: #595959;
--dl-color-gray-700: #999999;
--dl-color-gray-800: #cbcbcbff;
--dl-color-gray-900: #D9D9D9;
--dl-color-danger-300: #A22020;
--dl-color-danger-500: #BF2626;
--dl-color-danger-700: #E14747;
--dl-color-gray-black: #000000;
--dl-color-gray-white: #FFFFFF;
--dl-color-primary-100: #003EB3;
--dl-color-primary-300: #0074F0;
--dl-color-primary-500: #14A9FF;
--dl-color-primary-700: #85DCFF;
--dl-color-success-300: #199033;
--dl-color-success-500: #32A94C;
--dl-color-success-700: #4CC366;
--dl-layout-space-unit: 8px;
--dl-layout-radius-round: 50%;
--dl-layout-radius-radius2: 2px;
--dl-layout-radius-radius4: 4px;
--dl-layout-radius-radius8: 8px;
--dl-layout-space-halfunit: 4px;
--dl-layout-space-tenunits: 80px;
--dl-layout-size-maxcontent: 1414px;
--dl-layout-space-fiveunits: 40px;
--dl-layout-space-fourunits: 32px;
--dl-layout-space-doubleunit: 16px;
--dl-layout-space-tripleunit: 24px;
```

Use these variables to keep spacing, color, and radius consistent.

## Page components (`index.html` + `index.css`)

Below are the main sections and their key classes. Copy the patterns to extend the page.

### Navbar

- Container: `.home-navbar-container` → `.home-navbar`
- Links: `.home-links-container1` with `.Navbar-Link` items (`.home-link1`, `.home-link2`, ...)
- Mobile:
  - Burger: `<div data-role="BurgerMenu" class="home-burger-menu">…</div>`
  - Menu: `<div data-role="MobileMenu" class="home-mobile-menu">…</div>`
  - Close: `<div data-role="CloseMobileMenu" class="home-close-menu">…</div>`

Example: add a new navbar link

```html
<div class="home-links-container1">
  <span class="home-link1 Navbar-Link">Home</span>
  <span class="home-link2 Navbar-Link">About me</span>
  <span class="home-link3 Navbar-Link">Projects</span>
  <span class="Navbar-Link">Contact me</span>
  <span class="Navbar-Link">Blog</span>
</div>
```

### Hero

- Block: `.home-hero`
- Text: `.home-hero-text-container` with `.Section-Heading` and `.Section-Text`
- CTAs: `.home-cta-btn1.button`, `.home-cta-btn2.button`
- Image: `.home-image1`

Example: change CTA labels

```html
<div class="home-cta-btn-container">
  <button class="home-cta-btn1 Anchor button"><span>VIEW WORK</span></button>
  <button class="home-cta-btn2 Anchor button">ABOUT ME</button>
</div>
```

### Deliverables (Features)

- Section: `.home-features`
- Cards container: `.home-cards-container`
- Card pattern (30% width): `.home-card1|2|3`
  - Icon: `.home-icon-container1|2|3` with SVG `.home-icon14|16|18`
  - Content: `.home-content-container1|2|3`

Example: add a fourth card

```html
<div class="home-cards-container">
  <!-- existing three cards -->
  <div class="home-card3">…</div>
  <div class="home-card4">
    <div class="home-icon-container3">
      <svg class="home-icon18" viewBox="0 0 24 24"><path d="" /></svg>
    </div>
    <div class="home-content-container3">
      <span class="Card-Heading">Consulting</span>
      <span class="Card-Text">Short description here.</span>
    </div>
  </div>
</div>
```

Ensure responsive rules (at 767px width) handle the new card; you may mirror styles from `.home-card3`.

### About / Experience

- Section: `.home-about`
- Content: `.home-max-content-width-container`
- Two columns: `.home-about11` and `.home-about12` with rows combining icon + `.Card-Text`

Example: add a bullet to the first column

```html
<div class="home-about11">
  <div class="home-container13">
    <svg class="home-icon20" viewBox="0 0 24 24"><path /></svg>
    <span class="home-text19 Card-Text">New highlight</span>
  </div>
</div>
```

### Clients

- Section: `.home-clients`
- Logos grid: `.home-logo-container` with `.home-logo1..5` images

Example: add a client logo

```html
<div class="home-logo-container">
  <img alt="Acme" src="public/acme.svg" class="home-logo1" />
  <!-- add more as needed -->
</div>
```

### Pricing

- Section: `.home-pricing`
- Cards container: `.home-pricing-card-container`
- Card pattern: `.home-card4|5|6` → heading `.home-card-headingX`, body `.home-card-contentX`
- Features rows: `.home-feature1..4` with right‑aligned limit classes `.home-limit1..4`
- Action buttons: `.home-choose`, `.home-button2`, `.home-button3`

Example: add a feature row

```html
<div class="home-card-content1">
  <div class="home-feature4">
    <span class="Card-Text">Support</span>
    <span class="home-limit4 Card-Text">Email</span>
  </div>
</div>
```

### FAQs

- Section: `.home-faqs`
- Items: `.home-faq1|2|3`
- Question header: `.home-question-containerX` with `.home-questionX`
- Answer body: `.home-answer-containerX` with `.home-answer1|3|5`

Example: add an FAQ item

```html
<div class="home-faqs">
  <div class="home-faq4">
    <div class="home-question-container4">
      <span class="home-question4">Your question?</span>
    </div>
    <div class="home-answer-container4">
      <span class="home-answer7 Card-Text">Your answer…</span>
    </div>
  </div>
</div>
```

Mirror styles from `.home-faq3` to style `.home-faq4` and related selectors in `index.css`.

### Subscribe

- Section: `.home-subscribe`
- Image: `.home-image2`
- Form: `.home-container27` with `.home-textinput` and `.home-button4`

Example: hook up the input to a service

```html
<form class="home-container27" action="https://example.com/subscribe" method="post">
  <input name="email" type="email" placeholder="E-mail" class="home-textinput Section-Text input" required />
  <button class="home-button4 Anchor button" type="submit">SEND</button>
</form>
```

### Footer

- Section: `.home-footer-container` → `.home-footer`
- Social icons: `.home-social-links` with `.home-icon32|34|36`
- Copyright: `.home-copyright-container` with `.home-icon38` and text

---

## Responsive behavior

- Breakpoints:
  - `@media (max-width: 991px)`: stacks hero, centers text, adjusts cards layout
  - `@media (max-width: 767px)`: hides desktop links, shows burger menu, stacks feature/pricing cards to 70% width, etc.
- When adding new blocks, verify layout at both widths; copy existing responsive adjustments for new class names.

## 404 page (`404.html` + `404.css`)

- Structure: `.not-found-container1` with a large "404" heading and a subtitle
- Purpose: used automatically by many static hosts (e.g., GitHub Pages, Netlify) for missing routes
- Customize by editing headings or adding a link back to `/`.

Example: link back home

```html
<div class="not-found-container3">
  <h2 class="not-found-text3">WE ARE SORRY…</h2>
  <a href="/" class="Anchor button">Go home</a>
</div>
```

## i18n (`locales/`)

- `locales/en.json` is currently empty and not wired into `index.html`. To introduce i18n, consider:
  - Hydrating text via a lightweight JS snippet that replaces elements by ID using values from `locales/{lang}.json`
  - Or server‑side generation if integrating with a framework later

Example: simple runtime replacement pattern

```html
<span id="hero.title">I help startups…</span>
<script>
fetch('/locales/en.json').then(r => r.json()).then(dict => {
  for (const [key, value] of Object.entries(dict)) {
    const el = document.getElementById(key);
    if (el) el.textContent = value;
  }
});
</script>
```

## Conventions and extension tips

- Class naming: section‑scoped classes start with `home-` and are grouped by section
- Keep typography using the global utilities for consistency
- Prefer CSS variables for spacing, color, and radii
- When adding new repeating blocks, duplicate an existing block and rename classes consistently; then add corresponding styles to `index.css`

## Deployment

- Any static host works. Upload the folder contents; ensure `index.html` is the entry and `404.html` is enabled for SPA‑like routing if needed.