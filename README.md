# Cyprian Andrew Garpida — Portfolio

A modern, animated, single-page portfolio for **Cyprian Andrew Garpida** — BS Computer Science · Data Science Specialization. Designed to **wow employers**, highlight projects, and surface Coursera credentials, with zero build step required.

> Open `index.html` in any browser. That's it.

---

## ✦ Highlights

- **Terminal-style hero** with animated typewriter cycling through roles
- **Animated particle / data-network background** (tsParticles)
- **Skill radar chart** (Chart.js) that animates on scroll
- **Project cards** with live GitHub star/fork badges (REST API), category filters, and a detail modal
- **Coursera certificate cards** with topic filters and grid ⇄ carousel toggle
- **Vertical timeline** for education / experience / orgs
- **Tabbed skills** with animated proficiency bars and tool logo strip (Devicon)
- **Dark / light mode** (remembers your choice in `localStorage`)
- **Sticky nav + smooth scroll + scroll-reveal** animations
- **Fixed social sidebar** on desktop
- **Pulsing “Open to Work” badge**
- **Functional contact form** (Formspree / EmailJS ready)
- **PDF resume download button**
- **Back-to-top button** + count-up stats

---

## ⚙ Stack

| Layer        | Tech                                |
| ------------ | ----------------------------------- |
| Markup       | HTML5                               |
| Styling      | Tailwind CSS (Play CDN) + custom CSS |
| Interactions | Vanilla JS (no framework needed)    |
| Charts       | Chart.js                            |
| Particles    | tsParticles                         |
| Icons        | Boxicons, Devicon                   |
| Fonts        | Space Grotesk, DM Sans, Fira Code   |

No `npm install`. No build step. Works on GitHub Pages out of the box.

---

## 📂 Project structure

```
portfolio/
├── index.html              # All 7 sections live here
├── README.md
└── assets/
    ├── css/styles.css      # Custom styles on top of Tailwind
    ├── js/script.js        # All interactivity
    ├── img/
    │   └── profile.jpg     # Put your headshot here (or it'll show "CG" fallback)
    └── resume.pdf          # Drop your real resume here for the Download button
```

---

## 🚀 Quick start

### 1. Open it
Double-click `index.html`. Done.

### 2. Live-reload while editing (optional)
If you have VS Code, install the **Live Server** extension → right-click `index.html` → *Open with Live Server*.

Or with Python:
```bash
python -m http.server 5500
```
Then visit http://localhost:5500.

---

## ✏ How to customize

Everything you need to edit lives in **`index.html`**. Search for these:

| What                              | Where to edit                                                  |
| --------------------------------- | -------------------------------------------------------------- |
| Your name / role / bio            | `#hero` and `#about` sections                                  |
| Profile photo                     | Replace `assets/img/profile.jpg`                               |
| Resume PDF                        | Replace `assets/resume.pdf`                                    |
| Roles in typewriter               | `roles` array in `assets/js/script.js`                         |
| Quick stats (projects, certs…)    | `data-count="…"` attributes in the About section               |
| Skills + percentages              | `.skill-row` blocks under `#skills`                            |
| Project cards (title, repo, tags) | `.project-card` blocks under `#projects` (set `data-repo`)     |
| GitHub live badges                | Set `data-repo="username/repo"` on each project card           |
| Certificates                      | `.cert-card` blocks under `#certificates`                      |
| Timeline                          | `.timeline-row` blocks under `#timeline`                       |
| Social links                      | `<aside>` (sidebar) and footer                                 |
| Contact form endpoint             | `action="…"` on `#contactForm` (see below)                     |
| Radar chart values                | `data` array in `script.js` → `drawRadar()`                    |

### Contact form (free, no backend)
Sign up at [Formspree](https://formspree.io/) or [EmailJS](https://www.emailjs.com/). Get your endpoint and replace this:
```html
<form id="contactForm" action="https://formspree.io/f/your-id-here" method="POST">
```

### Theme palette
Edit the CSS variables at the top of `assets/css/styles.css`:
```css
:root {
  --c-cyan:   #00d9ff;
  --c-violet: #a855f7;
  --c-pink:   #ec4899;
  --c-ink:    #0a0e1f;
}
```

---

## 🌐 Deploy to GitHub Pages (free)

1. Create a new GitHub repo, e.g. `portfolio`.
2. Push these files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<you>/portfolio.git
   git push -u origin main
   ```
3. On GitHub → **Settings → Pages → Source: `main` / root** → Save.
4. Your site goes live at `https://<you>.github.io/portfolio/`.

> Want a custom domain? Add it in **Settings → Pages → Custom domain**.

---

## 🧭 Page-by-page wireframe (built into the site)

1. **Hero** — Sticky nav · terminal typewriter · particle background · CTAs · skill chips
2. **About** — Photo with glow ring · bio · quick-stats count-up cards · "What I'm looking for" · radar chart
3. **Skills** — Tabbed categories (Languages / ML / Data / Web / Concepts) · animated proficiency bars · tool logo strip
4. **Projects** — Filter tabs · featured large card · grid · GitHub API live stars/forks · detail modal
5. **Certificates** — Topic filters · grid ⇄ carousel toggle · "View credential" deep links
6. **Education & Experience** — Vertical alternating timeline
7. **Contact** — Form (Formspree-ready) · direct links panel · location · social footer · back-to-top

---

## ✅ Final checklist before sharing the link with employers

- [ ] Replace `assets/img/profile.jpg` with your real photo
- [ ] Replace `assets/resume.pdf` with your real CV
- [ ] Update all `data-repo="…"` on project cards to your real GitHub repos
- [ ] Update certificate links to your real Coursera credential URLs
- [ ] Update email, LinkedIn, GitHub everywhere (search for `cyprian@example.com`)
- [ ] Connect the contact form to Formspree/EmailJS
- [ ] Update timeline with your real university, internships, orgs
- [ ] Push to GitHub Pages

Good luck, Cyprian — go ace it. 🚀
