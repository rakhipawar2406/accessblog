# AccessBlog — Accessibility-Focused Editorial Blog

**AccessBlog** is a responsive, standards-compliant editorial blog and information portal built with **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks). It focuses on practical web accessibility engineering, WCAG 2.2 AA compliance, resilient older-browser fallbacks, and inclusive user experience.

## Project Structure

```text
AccessBlog/
├── index.html                 # Semantic HTML5 document structure & landmarks
├── style.css                  # Light/Dark WCAG 2.2 AA+ styles & legacy browser fallbacks
├── script.js                  # Vanilla JS interactivity, live announcements & modal focus trap
├── README.md                  # Project overview, setup, and GitHub-ready guide
├── accessibility-report.md    # Detailed accessibility engineering & verification report
└── assets/                    # Local, offline-ready SVG illustrations and brand mark
    ├── favicon.svg
    ├── hero-inclusive-design.svg
    ├── article-semantics.svg
    ├── article-keyboard.svg
    ├── article-contrast.svg
    ├── article-screenreaders.svg
    ├── article-forms.svg
    └── article-motion.svg
```

## Key Features

- **Editorial Layout**: Clean sticky navigation bar, hero introduction, featured stories band, searchable article archive, topic directory, testing readiness guide, newsletter signup, and structured footer.
- **Accessible Article Reader Modal**: Clicking *Read full article* / *Read more* opens a keyboard-accessible dialog (`role="dialog"`, `aria-modal="true"`) with full article content, `Tab` focus containment, `Escape` dismissal, and focus restoration to the triggering button.
- **Live Article Search & Category Filtering**: Real-time filtering by keyword and category (`aria-pressed` state, checkmark icon + label, and polite `aria-live` result announcements).
- **Dark / Light Theme Toggle**: Persistent theme preference via `localStorage` (with `prefers-color-scheme` fallback) and screen-reader status announcement.
- **Responsive Mobile Navigation**: Collapsible menu (`aria-expanded`, `aria-controls`, `Escape` dismissal, outside-click handling) and fluid reflow down to 375px and up to 200% zoom.
- **Accessible Newsletter Validation**: Visible persistent labels, `aria-describedby` hints and inline errors, `aria-invalid="true"` states, focus movement to the first invalid field, and live confirmation feedback.
- **Older Browser Fallbacks**: Static colour/font declarations before CSS custom properties, stacked block layout fallbacks before `@supports (display: grid)`, solid header fallback before `backdrop-filter`, `:focus` fallback before `:focus-visible`, ES5-compatible vanilla JavaScript, and full `<noscript>` article readability.

## Running Locally in VS Code

1. Open the `AccessBlog/` folder in **VS Code**.
2. Launch with the **Live Server** extension (`index.html`), or serve via any static HTTP server:
   - PowerShell / Python / Node static server, or open `index.html` directly in Chrome, Edge, or Firefox.
   - Note: Lighthouse and WAVE browser extensions work best when served over `http://localhost` (e.g., VS Code Live Server) rather than `file://`.

## Accessibility Testing

See [accessibility-report.md](accessibility-report.md) for:
- Concrete automated & Chromium browser verification results.
- Full WCAG 2.2 AA contrast ratio table across Light and Dark themes.
- Step-by-step manual checklist for **Google Lighthouse**, **WAVE**, **Keyboard-only navigation**, **200% zoom**, and **Screen Reader** checks.
