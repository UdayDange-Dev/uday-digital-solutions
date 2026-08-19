# Uday Dange — Freelance Developer Portfolio

A premium, animated, fully responsive one-page portfolio built with plain HTML, CSS and JavaScript (no build step, no framework required) plus GSAP/ScrollTrigger loaded from a CDN for smooth scroll interactions.

## File structure

```
portfolio/
├── index.html          → all page markup/sections
├── css/
│   └── styles.css      → design system + every style in the site
├── js/
│   ├── config.js        → ALL editable content lives here
│   └── main.js           → renders content + handles animations/interactions
├── assets/
│   └── favicon.svg
├── robots.txt
├── sitemap.xml
└── README.md
```

## 1. Running it locally

No build tools or installs are required. Any static file server works, for example:

```bash
cd portfolio
python3 -m http.server 8080
# then open http://localhost:8080
```

Or just double-click `index.html` to open it directly in a browser (a few CSS effects rely on layout that works fine either way, but a local server is recommended for accurate testing).

## 2. Editing your content

Everything you'll want to change lives in **`js/config.js`**:

- `personal` — name, role, location, email, phone, WhatsApp number, availability text
- `social` — set `github` / `linkedin` / `twitter` / `instagram` to a real URL once you have one; leave as `null` to hide it in the footer
- `nav` — the navigation links
- `stats` — the "About" numbers
- `services` — your 5 service cards (Website Dev, Web Apps, Backend/API, Business Software, ERPNext)
- `techStack` — every technology badge, grouped by category
- `heroBadges` — the floating tech pills around the hero device mockup
- `projects` — each project's name, category, short description, tech list, and full case-study content (problem / solution / technology / features / result). Set `url` or `github` to a real link and the corresponding button will appear automatically; leave them `null` and only "View Case Study" shows.
- `whyChooseMe`, `process`, `clientTypes`, `packages` — the remaining sections

You will not need to touch `index.html`, `styles.css`, or `main.js` for normal content updates — they read everything from `config.js` automatically.

## 3. Replacing project images

The project cards currently use a generated placeholder (a two-letter monogram on a subtle pattern) instead of invented screenshots, since no real project images were provided. To use real screenshots:

1. Add your image files to `assets/`, e.g. `assets/projects/kusumvatika.jpg`.
2. In `css/styles.css`, find `.project-thumb` and add a background image rule, or simplest: in `js/main.js`, inside `renderProjects()`, replace the `<div class="project-thumb">...</div>` markup with:
   ```html
   <div class="project-thumb" style="background-image:url('assets/projects/${p.id}.jpg'); background-size:cover; background-position:center;">
     <span class="project-category-tag">${p.category}</span>
   </div>
   ```
3. Recommended image size: 800×500px, JPG or WebP, compressed for the web (under ~150KB each) to keep load times fast.

The same pattern works for adding a real Open Graph image — replace `assets/og-image.png` referenced in the `<meta property="og:image">` tag in `index.html` with an actual 1200×630px image.

## 4. Contact form behavior

The form is fully wired up on the front end: it validates required fields and, on submit, opens the visitor's email client via a `mailto:` link pre-filled with their message (so no backend, API key, or third-party form service is required, and nothing sensitive is exposed in the frontend code).

If you'd prefer submissions to go straight to an inbox without opening the visitor's mail app, connect the form to a service like Formspree, Getform, or a small serverless function, and swap the `submit` handler in `js/main.js` (`setupContactForm`) for a `fetch()` call to that endpoint.

## 5. Dark / light mode

The toggle in the navbar switches a `data-theme` attribute on `<html>` between `dark` (default) and `light`, with all colors driven by CSS variables in `css/styles.css`. The choice is saved in `localStorage` so returning visitors keep their preference. It also respects the visitor's OS-level preference on first visit.

## 6. Accessibility & performance notes

- Respects `prefers-reduced-motion`: animations are disabled/shortened automatically for visitors who have that OS setting on.
- Semantic HTML, heading hierarchy, alt-ready image hooks, and keyboard-operable project cards/modal (Escape to close, focusable cards).
- No heavy animation library is required for scroll reveals (uses `IntersectionObserver`); GSAP/ScrollTrigger are loaded only from CDN and used sparingly.
- All images should be compressed and lazy-loaded (`loading="lazy"`) once you add real project screenshots.

## 7. Deploying

This is a static site, so any static host works. A few easy options:

**Vercel**
1. Push this folder to a GitHub repo.
2. Import the repo at vercel.com → "New Project".
3. Framework preset: "Other" (no build command needed). Deploy.

**Netlify**
1. Drag-and-drop the `portfolio` folder onto app.netlify.com/drop, or connect the GitHub repo.
2. Build command: none. Publish directory: `/` (the project root).

**GitHub Pages**
1. Push this folder to a repo (e.g. `username.github.io` for a root domain, or any repo + enable Pages).
2. Settings → Pages → Deploy from branch → `main` / root.

**Any traditional host (cPanel, etc.)**
Upload the contents of this folder to your `public_html` (or equivalent) directory as-is.

After deploying, update:
- `seo.url` in `js/config.js`
- the `<link rel="canonical">`, Open Graph `og:url`, and `Sitemap:` line in `robots.txt` / `sitemap.xml`

to your real domain.

## 8. What was intentionally left out

Per the brief, this build does **not** invent:
- Fake client numbers, testimonials, or awards (the testimonial section is a ready-to-fill placeholder)
- Fixed prices (the packages section is quote-based by design)
- Project URLs that don't exist yet (case studies are shown instead, with real links appearing automatically once you add them to `config.js`)

Everything else — every button, nav link, form field, filter, and modal — is fully functional out of the box.
