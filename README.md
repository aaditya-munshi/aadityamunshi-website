# Aaditya Munshi — Portfolio Website

A polished, responsive, single-page portfolio built with plain HTML, CSS, and
JavaScript — no build tools. Smooth, motion-forward animations are powered by
GSAP + ScrollTrigger + Lenis, loaded from a CDN (three `<script>` tags at the
bottom of `index.html`). Just open it and it works; if the CDN or JavaScript is
unavailable, the page still shows all content and stays fully usable.

## Files

| File | What it is |
|------|-----------|
| `index.html` | All the page content (your text, projects, links) + CDN script tags |
| `styles.css` | All the styling, colors, and the dark/light themes |
| `script.js`  | Motion layer: smooth scroll, hero entrance, scroll reveals, magnetic buttons, card tilt, active-nav, theme toggle, mobile menu |
| `README.md`  | This file |

## The animations

- **Smooth scrolling** (Lenis) — momentum scroll for the whole page.
- **Hero entrance** — the name reveals character-by-character, then the rest
  staggers in on load.
- **Scroll reveals** — sections and cards fade + rise as they enter view.
- **Magnetic buttons** (`data-magnetic`) and **3D card tilt** (`data-tilt`) that
  follow the cursor on devices with a mouse.
- **Active-nav highlighting** and a nav bar that condenses once you scroll.
- All motion respects `prefers-reduced-motion` — reduced-motion users get an
  instant, static page.

Animation hooks live in the HTML as `data-reveal`, `data-magnetic`, `data-tilt`,
and `data-split` attributes — add them to any element to opt it in.

## Viewing it

Just **double-click `index.html`** to open it in your browser. That's it.

## Editing your content

1. Open `index.html` in any text editor (VS Code, Notepad, etc.).
2. Search for **`PLACEHOLDER`** — every spot you should personalize is marked
   with a comment. Replace the text between the tags.
3. Save and refresh the browser.

**Common edits:**
- **Your name / tagline** → top of `index.html` in the Hero section.
- **Change the accent color** → open `styles.css`, change `--accent` at the top.
  The whole site re-themes from that one line.
- **Add a project** → in `index.html`, copy a whole `<article class="card">…</article>`
  block and edit it.
- **Add a skill** → copy an `<li>…</li>` inside any `.tags` list.
- **Use a real photo** → drop `photo.jpg` in this folder, then in the Hero
  section replace the `<div class="avatar">…</div>` with
  `<img src="photo.jpg" alt="Your Name" />`.
- **Add your résumé** → drop `resume.pdf` here and point the "Download résumé"
  link's `href` at it.

## Deploying it for free

### Option A — GitHub Pages
1. Create a GitHub account and a new repository (e.g. `portfolio`).
2. Upload these files to the repo (or push with git).
3. In the repo: **Settings → Pages → Source: `main` branch → Save**.
4. Your site goes live at `https://<your-username>.github.io/portfolio/`.

### Option B — Netlify (drag & drop)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag this whole folder onto the page.
3. You get a live URL instantly. Done.

## Notes
- Dark/light mode follows your system setting and remembers your toggle choice.
- Fully responsive — resize the window or open it on your phone to see.
- Accessible: keyboard-navigable, semantic HTML, respects reduced-motion.
