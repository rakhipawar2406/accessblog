# AccessBlog Accessibility Report

**Project:** AccessBlog — Journal of Web Accessibility & Inclusive UX  
**Standards Target:** WCAG 2.2 Level AA  
**Technology Stack:** Semantic HTML5, CSS3 (with progressive enhancement fallbacks), Vanilla JavaScript  
**Document Date:** 13 December 2026  

---

## 1. Project Introduction

**AccessBlog** is an editorial blog and accessibility information portal designed to demonstrate how inclusive engineering can be built directly into modern web interfaces using plain HTML5, CSS3, and Vanilla JavaScript—without relying on frontend frameworks.

The portal provides a navigation header, hero overview, featured stories, a searchable and filterable 6-article archive, an interactive article reader modal, a category directory, a testing readiness reference panel, an accessible newsletter subscription form, and a structured footer. Accessibility was treated as an architectural foundation across markup, styling, browser fallbacks, and interactive scripting rather than an afterthought.

---

## 2. Initial Accessibility Issues Identified

During design review and live browser verification of the portal, the following common accessibility pitfalls and layout defects were identified and addressed:

1. **Generic Container Layouts ("Div Soup")**: Blog grids and sidebars built solely from `<div>` elements prevent screen-reader users from navigating by landmark regions (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`).
2. **Skipped Heading Levels & Decorative Headings**: Sizing headings visually instead of structurally breaks the document outline used by assistive technology.
3. **Click-Only Interactive Controls & Dead Links**: Using `<a>` tags with `href="#"` for in-page actions (opening articles, filtering categories) or `<div>` elements with click handlers breaks `Space` key activation and creates dead navigation targets.
4. **Sticky Header Anchor Overlap (Caught During Live Browser Testing)**: Initial browser verification at `1280×800` showed that activating the `#main-content` Skip link scrolled the top of `<main>` under the `73.125px` sticky `.site-header`, partially overlapping the `.eyebrow-badge` pill. This was fixed by adding `scroll-margin-top: 5.5rem` to `main`, `section[id]`, and `aside[id]`, verified afterward with `48px` of clean vertical clearance.
5. **Silent Dynamic Updates**: Search filtering, category selection, theme toggles, and form submissions often fail to notify blind or low-vision users when updates happen silently in the DOM.
6. **Colour-Only Status Indicators & Low Control Borders**: Relying solely on border colour for form errors or active tabs excludes users with colour-vision deficiency, while pale grey input borders frequently fail the WCAG 1.4.11 3:1 non-text contrast threshold.
7. **Legacy Browser Fragility**: Using CSS Custom Properties, CSS Grid, `:focus-visible`, or modern ES2020+ JavaScript without fallbacks can leave older browsers with invisible text, collapsed grids, or broken interactivity.

---

## 3. Semantic HTML Improvements

AccessBlog uses native HTML5 structure throughout `index.html`:

- **Document Landmarks**:
  - `<header class="site-header">` for masthead, theme toggle, mobile menu trigger, and navigation.
  - `<nav id="primary-nav" aria-label="Primary navigation">` for site section links.
  - `<main id="main-content" tabindex="-1">` as the single primary content landmark and Skip link destination.
  - `<section>` elements for Hero, Featured Articles, Search & Archive, Categories, and Newsletter, each paired with an `<h2>` via `aria-labelledby`.
  - `<article>` elements for each featured story, blog card, and category card.
  - `<aside id="testing-guide">` for the complementary Accessibility Testing Readiness reference.
  - `<footer class="site-footer">` with `<address>` contact details and external standard links.
- **Logical Heading Hierarchy**:
  - Exactly one `<h1>` (`#hero-heading`), followed strictly by `<h2>` section headings and `<h3>` card/subsection headings (26 headings total, zero skipped levels).
- **Button vs. Anchor Separation**:
  - Anchors (`<a href="...">`) are reserved exclusively for navigation (`#featured`, `#articles`, external W3C/MDN docs, `mailto:` links).
  - Native `<button type="button">` and `<button type="submit">` elements handle all in-page actions (theme switching, mobile menu toggle, category filtering, article reader modal, search clearing, and form submission).
- **Meaningful Media Descriptions**:
  - All 8 SVG editorial illustrations include descriptive `alt` text and explicit `width`/`height` attributes to prevent layout shift. Decorative brand icons (`assets/favicon.svg`) use `alt=""` and `aria-hidden="true"`.

---

## 4. ARIA Implementation

ARIA attributes are applied purposefully where native HTML semantics alone cannot convey dynamic state or relationships:

| Pattern / Element | ARIA Attributes Used | Purpose |
| :--- | :--- | :--- |
| Primary navigation active link | `aria-current="page"` | Identifies the active section link in `#primary-nav` and updates dynamically on click. |
| Mobile menu button (`#menu-toggle`) | `aria-expanded`, `aria-controls="primary-nav"`, `aria-label` | Communicates collapsed/expanded state of the responsive drawer and updates label (`Open` / `Close navigation menu`). |
| Theme toggle (`#theme-toggle`) | `aria-pressed="false\|true"`, `aria-label` | Exposes toggle state (`Switch to dark theme` / `Switch to light theme`) to assistive technology. |
| Category filter buttons (`.filter-btn`) | `aria-pressed="true\|false"` | Marks the currently active category filter alongside a visible checkmark icon. |
| Search & filter status (`#results-status`) | `role="status"`, `aria-live="polite"`, `aria-atomic="true"` | Announces exact visible article counts and active query/category changes without interrupting reading. |
| Global announcer (`#global-announcer`) | `aria-live="polite"`, `aria-atomic="true"` | Announces theme switches, menu expansion, modal open/close, and newsletter confirmation. |
| Newsletter inputs & errors | `aria-required="true"`, `aria-invalid="true"`, `aria-describedby`, `role="alert"` | Associates visible hints and validation error messages (`#name-error`, `#email-error`, `#consent-error`) directly with their inputs. |
| Article reader modal (`#article-modal`) | `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby` | Identifies the article reader dialog and links its title and metadata to screen readers. |

Redundant ARIA (such as `role="button"` on `<button>` or `role="navigation"` on `<nav>`) was intentionally avoided.

---

## 5. Keyboard Navigation Improvements

Every interactive workflow is operable without a mouse:

- **Skip to Main Content Link**: First focusable item in the DOM (`.skip-link`), visually off-screen until focused via `Tab`, revealing a high-contrast button that moves focus directly to `#main-content` (`tabindex="-1"`).
- **Standard Key Support**:
  - `Tab` / `Shift + Tab` move sequentially through header controls, navigation links, hero CTAs, featured cards, search input, category filters, article cards, category jump buttons, newsletter fields, and footer links.
  - `Enter` activates links, submits forms, and triggers buttons; `Space` activates all native `<button>` controls and toggles checkboxes.
  - `Escape` dismisses both the expanded mobile navigation menu (returning focus to `#menu-toggle`) and the open Article Reader Modal (returning focus to the exact `.read-article-btn` that opened it).
- **High-Contrast Focus Indicator**:
  - Uses a `3px solid` outline (`#9E3B18` in light mode, `#FFD166` in dark mode) with `3px` offset and inner contrast halo (`box-shadow: 0 0 0 2px var(--color-focus-inner)`).
- **No Keyboard Traps**:
  - When `#article-modal` is open, `Tab` and `Shift + Tab` cycle cleanly between interactive controls inside the dialog, while `Escape` and two visible Close buttons (`#modal-close` at top, `#modal-close-bottom` at bottom) remain accessible at all times.

---

## 6. Colour Contrast Improvements & Verified Palette Ratios

All colour tokens in `style.css` were verified programmatically using the WCAG 2.2 relative luminance formula:

$$L = 0.2126 R + 0.7152 G + 0.0722 B, \quad \text{Contrast Ratio} = \frac{L_1 + 0.05}{L_2 + 0.05}$$

### Verified Light & Dark Theme Contrast Table

| UI Element & State | Foreground | Background | Measured Ratio | WCAG 2.2 Target | Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Light: Body text on page background | `#181A1F` | `#FAF9F6` | **16.53:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Light: Body text on card surface | `#181A1F` | `#FFFFFF` | **17.41:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Light: Muted text on page background | `#4A505C` | `#FAF9F6` | **7.69:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Light: Muted text on alt surface | `#4A505C` | `#F1EFE9` | **7.04:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Light: Primary link on card surface | `#0B5E6F` | `#FFFFFF` | **7.38:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Light: Category badge on alt surface | `#0B5E6F` | `#F1EFE9` | **6.42:1** | ≥ 4.5:1 (AA) | PASS (AA) |
| Light: Primary button text on fill | `#FFFFFF` | `#0B5E6F` | **7.38:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Light: Accent kicker on alt surface | `#9E3B18` | `#F1EFE9` | **5.91:1** | ≥ 4.5:1 (AA) | PASS (AA) |
| Light: Error text on error surface | `#A61B1B` | `#FDF2F2` | **6.86:1** | ≥ 4.5:1 (AA) | PASS (AA) |
| Light: Success text on success surface | `#0E5A36` | `#EEF8F2` | **7.63:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Light: Form/button border on surface | `#666D7A` | `#FFFFFF` | **5.21:1** | ≥ 3.0:1 (UI) | PASS |
| Light: Focus ring on page background | `#9E3B18` | `#FAF9F6` | **6.45:1** | ≥ 3.0:1 (UI) | PASS |
| Dark: Body text on page background | `#F2F4F8` | `#111418` | **16.77:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Dark: Body text on card surface | `#F2F4F8` | `#1B2028` | **14.85:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Dark: Muted text on page background | `#C0C8D4` | `#111418` | **10.95:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Dark: Muted text on alt surface | `#C0C8D4` | `#242B35` | **8.46:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Dark: Primary link on card surface | `#5FD0E6` | `#1B2028` | **9.08:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Dark: Category badge on alt surface | `#5FD0E6` | `#242B35` | **7.92:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Dark: Primary button text on fill | `#111418` | `#5FD0E6` | **10.25:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Dark: Accent kicker on alt surface | `#F4A261` | `#242B35` | **6.92:1** | ≥ 4.5:1 (AA) | PASS (AA) |
| Dark: Error text on error surface | `#FF8A80` | `#36191B` | **7.01:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Dark: Success text on success surface | `#6EE7B7` | `#122E24` | **9.55:1** | ≥ 4.5:1 (AA) | PASS (AAA) |
| Dark: Form/button border on surface | `#8B95A5` | `#1B2028` | **5.41:1** | ≥ 3.0:1 (UI) | PASS |
| Dark: Focus ring on page background | `#FFD166` | `#111418` | **12.81:1** | ≥ 3.0:1 (UI) | PASS |

**Non-Colour Visual Cues**:
- Active category buttons display a `✓` checkmark icon + solid fill + bold weight.
- Active navigation links display a `3px` bottom border + surface highlight + bold text.
- Form errors display `"Error: ..."` text + high-contrast alert box alongside border highlighting.

---

## 7. Form Accessibility Improvements

Both the Search form (`#search-form`) and Newsletter form (`#newsletter-form`) implement full accessible form semantics:

- **Visible Labels**: Every `<input>`, `<select>`, and checkbox has a persistent `<label for="...">`—placeholders never replace labels.
- **Helpful Formatting Hints**: `#name-hint` and `#email-hint` are linked via `aria-describedby` alongside error containers.
- **Accessible Error Validation (`novalidate` + custom script)**:
  - On invalid submission, `#subscriber-name`, `#subscriber-email`, and `#subscriber-consent` receive `aria-invalid="true"`.
  - Dedicated inline error elements (`#name-error`, `#email-error`, `#consent-error` with `role="alert"`) display specific remediation instructions.
  - `#newsletter-status` announces the total error count and affected fields, and programmatic `.focus()` moves directly to the first invalid control.
  - Errors re-validate live as the user corrects invalid fields.
- **Accessible Confirmation**: Valid submission displays a high-contrast success banner (`#newsletter-status.is-success`) confirming the subscriber's name, chosen topic, and email address, and announces confirmation via `#global-announcer`.

---

## 8. Fallback Designs for Older Browsers & Progressive Enhancement

To ensure reliable rendering and readability across legacy browsers (such as IE11 or pre-Grid browsers) and restricted environments:

1. **CSS Custom Property Static Fallbacks**: Every `var(--token)` declaration in `style.css` is preceded by a static colour or font fallback (e.g., `background-color: #FAF9F6; background-color: var(--color-bg);`, `color: #181A1F; color: var(--color-text);`, `font-family: "Segoe UI", Arial, sans-serif; font-family: var(--font-sans);`).
2. **Progressive Layout Enhancement (`@supports (display: grid)`)**: `.hero-grid`, `.featured-layout`, `.articles-grid`, `.directory-grid`, `.newsletter-shell`, and `.footer-grid` default to clean stacked block layouts with explicit bottom margins, upgrading to CSS Grid columns only inside `@supports (display: grid)`.
3. **Header Backdrop Fallback**: `.site-header` sets a solid `background-color: #FAF9F6` fallback before upgrading to translucent blur inside `@supports (backdrop-filter: blur(10px))`.
4. **Focus Ring Fallback (`:focus` + `:focus-visible`)**: A global `:focus` outline is declared first for older browsers, then refined inside `@supports selector(:focus-visible)` so modern browsers distinguish keyboard focus from mouse clicks.
5. **Reduced Motion Respect**: `@media (prefers-reduced-motion: reduce)` resets `scroll-behavior: auto` and minimizes animation/transition durations.
6. **ES5-Compatible JavaScript & No-JS Fallback**:
   - `script.js` avoids newer syntax such as optional chaining (`?.`), nullish coalescing (`??`), `const`/`let`, and arrow functions, uses `try/catch` around `localStorage`, and guards `matchMedia` and `scrollIntoView` calls.
   - All 6 blog articles are authored directly in `index.html` rather than injected solely by JavaScript; if JavaScript is disabled, a `<noscript>` notice informs the reader while all articles, links, and resources remain fully visible.

---

## 9. WCAG 2.2 AA Guidelines Addressed

| WCAG 2.2 Criterion | Level | How AccessBlog Satisfies It |
| :--- | :--- | :--- |
| **1.1.1 Non-text Content** | A | Descriptive `alt` attributes on all content SVGs; `aria-hidden="true"` + empty `alt=""` on decorative icons. |
| **1.3.1 Info and Relationships** | A | Semantic landmarks, ordered headings (`h1`–`h3`), explicit `<label for>`, `<dl>` spec list, `aria-describedby`. |
| **1.4.1 Use of Color** | A | Checkmarks, borders, weights, and explicit `"Error:"` text accompany all colour changes. |
| **1.4.3 Contrast (Minimum)** | AA | All text/link/button pairs achieve ≥ 5.91:1 (well above 4.5:1) in both Light and Dark themes. |
| **1.4.4 Resize Text / 1.4.10 Reflow** | AA | Relative `rem` sizing and `minmax(min(100%, 19.5rem), 1fr)` grid reflow cleanly at 200% zoom and 375px mobile width. |
| **1.4.11 Non-text Contrast** | AA | Input borders (`5.21:1` light / `5.41:1` dark) and focus rings (`6.45:1` light / `12.81:1` dark) exceed 3:1. |
| **2.1.1 Keyboard & 2.1.2 No Keyboard Trap** | A | Full Tab/Enter/Space/Escape support; modal focus loop exits cleanly via Escape or Close buttons. |
| **2.4.1 Bypass Blocks** | A | Working `.skip-link` jumps past header navigation directly to `#main-content` with `48px` sticky clearance. |
| **2.4.7 Focus Visible / 2.4.11 Focus Not Obscured** | AA | High-contrast double focus ring + `scroll-margin-top: 5.5rem` prevents sticky header overlap. |
| **3.3.1 Error Identification & 3.3.2 Labels** | A | Visible labels, formatting hints, `aria-invalid="true"`, and clear inline + live-region error descriptions. |
| **4.1.2 Name, Role, Value & 4.1.3 Status Messages** | A/AA | Native buttons/anchors paired with `aria-pressed`, `aria-expanded`, `aria-current`, and `aria-live="polite"`. |

---

## 10. Testing Tools, Procedure & Verified Results

### A. Concrete Automated & Live Browser Verification Results (Executed 13 Dec 2026)

Every check below was actually executed against the final files in `AccessBlog/` (static audit via PowerShell + live interactive verification in a Chromium browser via `http://127.0.0.1:8765/index.html`):

| Verification Area | Method Used | Observed Result |
| :--- | :--- | :--- |
| **Files & Local Assets** | PowerShell file & XML parser | `index.html` (36,831 B), `style.css` (26,240 B), `script.js` (29,362 B), and all 8 `.svg` files in `assets/` present, non-empty, and valid XML (`root=<svg>`). |
| **HTTP & JS Console Integrity** | Live Chromium browser | `index.html`, `style.css`, `script.js`, and all 8 `.svg` assets returned HTTP `200 OK`; **0 JavaScript console errors or page errors** across all steps. |
| **Links & Anchors** | PowerShell regex + DOM check | 25 `href` values checked; **0 broken internal anchors** and 0 `href="#"` placeholders. |
| **Headings & Landmarks** | PowerShell HTML audit | 26 headings (`h1`–`h3`), **0 skipped heading levels**; `<header>` (1), `<nav>` (1), `<main>` (1), `<section>` (6), `<article>` (14), `<aside>` (1), `<footer>` (1). |
| **CSS Fallbacks** | PowerShell stylesheet audit | Confirmed `@supports (display: grid)`, `@supports (backdrop-filter:)`, `@supports selector(:focus-visible)`, `@media (prefers-reduced-motion: reduce)`, and static colour/font fallbacks before `var(--...)`. |
| **WCAG 2.2 Contrast Math** | PowerShell luminance script | All **24 Light & Dark theme colour pairs** passed (minimum `5.21:1` for UI borders, `5.91:1`–`17.41:1` for text). |
| **Skip Link & Sticky Clearance** | Live Chromium (`1280×800`) | `Tab` revealed `.skip-link` (`201.74×55.20px`); `Enter` focused `#main-content`. Post-fix `scroll-margin-top: 5.5rem` verified `.site-header` bottom at `73.125px` and `.eyebrow-badge` top at `121.125px` (**48px clean clearance**). |
| **Dark / Light Theme Toggle** | Live Chromium | Clicking `#theme-toggle` toggled `html[data-theme]` (`dark` ↔ `light`), `aria-pressed` (`true` ↔ `false`), and button label (`Light theme` ↔ `Dark theme`), persisting across page reload. |
| **Search & Category Filtering** | Live Chromium | Clicking `Keyboard & Focus` set `aria-pressed="true"` and filtered `#articles-grid` to `2` articles (`"Showing 2 articles in Keyboard & Focus."`). Typing `"aria"` showed `0` articles + `#no-results`. Clicking `#reset-filters-btn` restored all `6` articles. |
| **Article Reader Modal** | Live Chromium | Clicking `.read-article-btn` opened `#article-modal`, populated `#modal-title`, and focused `#modal-close`. Pressing `Escape` closed `#article-modal` and returned focus to the trigger button. |
| **Newsletter Form Validation** | Live Chromium | Empty submit set `aria-invalid="true"` on all 3 required controls, displayed 3 inline errors + `#newsletter-status.is-error`, and focused `#subscriber-name`. Valid submit cleared `aria-invalid` and displayed `#newsletter-status.is-success` with subscriber details. |
| **Responsive & 200% Zoom Reflow** | Live Chromium (`1280×800`, `640×800`, `375×812`) | Zero horizontal overflow across `html`, `body`, `header`, `main`, `footer`, and sections at `1280px` (`1264.8px` content width), `640px` (`624.8px` simulating 200% zoom), and `375px` (`360px` mobile width). Mobile `#menu-toggle` opened (`aria-expanded="true"`) and closed on `Escape` (`aria-expanded="false"`, focus restored). |

> **Note on Scope**: Direct `page.evaluate` checks for `img.naturalWidth` and `scrollWidth` were unavailable in the headless browser runner; image rendering was verified via HTTP `200 OK` responses, valid XML checks, and positive rendered bounding boxes (`661.6×397.6px` modal image, visible hero/card SVGs), and overflow was verified via container `boundingBox()` widths against each viewport width. Google Lighthouse, WAVE, and native desktop screen-reader runs were **not** executed in this environment and must be recorded manually below before final submission.

### B. Manual Audit & External Tool Verification Checklist

Run these steps after opening `AccessBlog/` via VS Code Live Server (`http://localhost:...`) and record your observed scores:

- [ ] **Google Lighthouse (Chrome DevTools -> Lighthouse -> Accessibility, Desktop & Mobile)**
  - Procedure: Open DevTools (`F12`), select *Accessibility*, run audit in both Light and Dark themes.
  - Recorded Desktop Score: `_____ / 100` | Mobile Score: `_____ / 100` | Notes: `____________________`
- [ ] **WAVE Accessibility Evaluation Tool (Browser Extension)**
  - Procedure: Run WAVE on the live local URL; inspect *Errors*, *Contrast Errors*, *Alerts*, and *Structure* tabs; also re-run with `#article-modal` open and after submitting invalid newsletter fields.
  - Recorded Errors: `_____` | Contrast Errors: `_____` | Notes: `____________________`
- [ ] **Full Keyboard-Only Walkthrough**
  - Procedure: Unplug or avoid using mouse/trackpad; test `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape` across Skip link, theme toggle, mobile menu, search, category filters, modal, and newsletter form.
  - Observed Pass/Fail: `_____` | Notes: `____________________`
- [ ] **Browser Zoom up to 200%**
  - Procedure: Press `Ctrl +` in Chrome/Edge/Firefox until zoom reaches `200%`; confirm no horizontal scrollbar, clipped text, or overlapping controls.
  - Observed Pass/Fail: `_____` | Notes: `____________________`
- [ ] **Screen-Reader Compatibility Check (NVDA on Windows / VoiceOver on macOS)**
  - Procedure: Navigate by Landmarks (`D` in NVDA) and Headings (`H` in NVDA); verify `aria-live` announcements for search results, theme switches, modal open/close, and newsletter errors.
  - Screen Reader & Version: `____________________` | Observed Pass/Fail: `_____`

---

## 11. Before-and-After Comparison

| Area | Typical Inaccessible Pattern ("Before") | AccessBlog Implementation ("After") | Accessibility Benefit |
| :--- | :--- | :--- | :--- |
| **Document Structure** | Nested `<div>` wrappers and skipped heading levels (`h1` -> `h4`). | Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` and strict `h1`–`h3` outline. | Screen-reader users can jump directly between landmarks and skim headings reliably. |
| **Interactive Controls** | Clickable `<div>` cards and `<a href="#">` buttons. | Native `<button type="button">` for actions, `<a href="#...">` for navigation, plus working Article Reader modal. | Guarantees `Enter` and `Space` activation, correct role announcements, and zero dead links. |
| **Skip Link & Sticky Header** | No skip link, or skip target scrolled under sticky header (`0px` clearance). | Visible-on-focus `.skip-link` + `scroll-margin-top: 5.5rem` giving `48px` clearance below `.site-header`. | Keyboard users bypass header links cleanly without losing visual sight of focused content. |
| **Dynamic Feedback** | Silent DOM filtering and silent theme/menu changes. | Polite `aria-live` regions (`#results-status`, `#global-announcer`) and `aria-pressed` / `aria-expanded` states. | Blind and low-vision users immediately hear search counts, filter states, and theme changes. |
| **Colour & Visual Cues** | Low-contrast greys, missing dark theme contrast, colour-only error states. | 24 verified colour pairs (`5.21:1`–`17.41:1`), dark/light toggle, checkmarks, underlines, and `"Error:"` labels. | Improves readability for low-vision users and removes reliance on colour perception. |
| **Forms & Validation** | Placeholder-only inputs and vague red borders on submit. | Explicit `<label for>`, `aria-describedby` hints & errors, `aria-invalid`, error summary, and focus recovery. | Users with cognitive, visual, or motor disabilities identify and correct errors quickly. |
| **Older Browser Support** | CSS Grid & `var(--...)` with zero fallbacks; modern-only JS syntax. | Static hex/font fallbacks, `@supports` layout/focus layering, `prefers-reduced-motion`, ES5-safe JS, `<noscript>` support. | Preserves readable typography, layout, and content across legacy browsers and restricted modes. |

---

## 12. Conclusion

By embedding accessibility into the architecture of **AccessBlog**—from semantic HTML5 landmarks and WCAG 2.2 AA+ colour tokens to keyboard focus management, ARIA live announcements, and resilient browser fallbacks—the site supports people across a wide spectrum of needs:

- **Blind and low-vision readers** gain structured landmark navigation, descriptive SVG alternatives, high-contrast Light/Dark palettes, clean 200% zoom reflow, and real-time audio announcements when searching, filtering, or submitting forms.
- **Keyboard-only and motor-impaired users** can skip repetitive navigation, operate every menu, filter, modal, and form field with `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape`, and never encounter keyboard traps or missing focus rings.
- **Users with colour-vision deficiency or vestibular sensitivities** receive non-colour icons/borders/labels for every state change and automatic motion reduction via `prefers-reduced-motion`.
- **Readers on older browsers or assistive setups without JavaScript** still receive crisp fallback typography, stacked single-column readability, and full access to every article.
