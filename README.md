# Vamshi Krishna Macha — Personal Brand & Engineering Portfolio

[Visit the website](https://vamshikrishnamacha.github.io/) · [Visual case studies](https://vamshikrishnamacha.github.io/case-studies/) · [GitHub](https://github.com/VamshiKrishnaMacha)

## Cinematic dark-first edition

The homepage combines the Signature, Authority and Intelligence Lab concepts: default black appearance with a persistent light switch; original professional photos; cinematic scanning animation; on-demand local road-inspection GIF and repository video; interactive agent diagram; animated source-linked metrics; Oracle credentials, WorldQuant fellowship and separately labeled SUNY GPA; and a hypothetical automation time-savings calculator. No client impact, rank, or live inference is asserted by the illustrations. The static and Next.js versions share content, CSS and script.

## Client-facing redesign

The homepage is an independent, minimalist, responsive brand experience with original portfolio photography, scoped AI services, project filters, expandable case studies, repository-reported metrics, career timeline, credentials, research, recognition, and prefilled email project inquiries. No server or tracking scripts are required. The same markup and CSS are provided for both the root static site and the Next.js export. Existing photo assets and the technical exhibition are retained.

- `index.html`, `brand.css`, `images/`: static homepage (branch deployment)
- `portfolio/app/page.tsx`, `portfolio/app/brand.css`, `portfolio/data/brand.ts`: Next.js homepage (Actions deployment)
- `portfolio/app/exhibition/page.tsx`: previous interactive technical exhibition
- `portfolio-archive.html`: previous root homepage, with its original CSS and JS retained
- `case-studies/`: existing visual gallery

## Deployment

If Pages uses main/root branch deployment, the new root homepage is ready. If Pages uses GitHub Actions, run **Actions → Portfolio Pages artifact → Run workflow → main → deploy = true**. The existing workflow builds, lints, typechecks and exports the Next.js version. A commit alone does not establish that Pages deployed successfully.

Project images are illustrative. Numerical claims without supporting artifacts were omitted; project and education descriptions follow existing portfolio records. Planned projects are marked in development. The contact link uses mailto, not a server-side form.

## Previous repository documentation

<p align="center"><img src="docs/portfolio-banner.svg" alt="Engineering Portfolio" width="100%"></p>
<p align="center">
  <img alt="HTML" src="https://img.shields.io/badge/HTML-0f3452?style=for-the-badge">
  <img alt="CSS" src="https://img.shields.io/badge/CSS-0f3452?style=for-the-badge">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-0f3452?style=for-the-badge">
  <img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub%20Pages-0f3452?style=for-the-badge">
</p>
<p align="center"><a href="#repository-navigation"><img alt="Browse" src="https://img.shields.io/badge/BROWSE-REPOSITORY-0f766e?style=for-the-badge"></a> <a href="https://github.com/VamshiKrishnaMacha/vamshikrishnamacha.github.io/issues"><img alt="Issues" src="https://img.shields.io/badge/OPEN-ISSUES-334155?style=for-the-badge"></a></p>

[![Visit live portfolio](https://img.shields.io/badge/VISIT-LIVE%20PORTFOLIO-0f766e?style=for-the-badge)](https://vamshikrishnamacha.github.io)

This is the source repository for the portfolio website. The redesign below affects repository documentation only; no deployed site source files were changed. Existing numerical claims in the site documentation have not been independently verified.

## Engineering cinema — interactive case-study gallery

<a href="case-studies/index.html"><img src="https://raw.githubusercontent.com/VamshiKrishnaMacha/VamshiKrishnaMacha/main/assets/cinematic-hero.svg" width="100%" alt="Cinematic engineering portfolio and case-study gallery"></a>

The new standalone gallery contains **13 source-linked visual case studies** with domain filters, responsive project cards, existing RAG screenshots, a verified road project video-file link, and a clear distinction between conceptual illustrations and real artifacts. It uses plain HTML, CSS and JavaScript; the original portfolio website remains unchanged.

- [Static gallery source](case-studies/index.html)
- [Next.js public asset copy](portfolio/public/case-studies/index.html)
- [Intended live gallery](https://vamshikrishnamacha.github.io/case-studies/)

The Pages workflow currently requires a manual deployment for the Next.js build. This documentation update commits the gallery source but does not claim a successful new live deployment.

---

## Technical case study

<p align="center"><img src="docs/technical-capabilities.svg" width="100%" alt="Engineering Portfolio Experience technical capabilities"></p>

A static personal engineering portfolio with semantic sections, a CSS visual system and native JavaScript interactions. The inspected script implements IntersectionObserver-driven reveal/navigation, requestAnimationFrame animations and mobile navigation.

### Implementation evidence

| Technical layer | Evidence |
|---|---|
| **Information architecture** | Hero, experience, flagship Wagon railway project, projects, skills, research, education and contact |
| **Frontend architecture** | HTML, CSS and vanilla JavaScript; no framework required for runtime |
| **Interaction** | IntersectionObserver, requestAnimationFrame, particle canvas, counters and tilt effects |
| **Deployment** | GitHub Pages static hosting; existing website source retained |

### Validation and engineering roadmap

No new site performance, accessibility or Lighthouse scores are asserted. Recommended validation: reduced-motion preferences, keyboard accessibility, responsive breakpoints, Core Web Vitals and contact-form delivery.

### Technical competencies and search keywords

Frontend Engineering, Semantic HTML5, CSS3, JavaScript, Responsive Web Design, IntersectionObserver, requestAnimationFrame, Canvas, UI Engineering, Progressive Enhancement, Accessibility, Static Site Deployment, GitHub Pages, SEO.

---

## Repository navigation

[index.html](index.html) · [style.css](style.css) · [script.js](script.js) · [portfolio/](portfolio/) · [CONTENT_REVIEW.md](CONTENT_REVIEW.md)

<details open><summary><b>Repository map — selected files</b></summary>

```text
├── index.html
├── style.css
├── script.js
├── portfolio/
└── CONTENT_REVIEW.md
```
</details>

**Keywords:** HTML · CSS · JavaScript · GitHub Pages · Explore skills · Review projects · Read research

## Project documentation

# Vamshi Krishna Macha — AI Engineer Portfolio

> Production-ready GitHub Pages portfolio — zero external runtime dependencies.

## 🚀 Live Site

**[vamshikrishnamacha.github.io](https://vamshikrishnamacha.github.io)**

## 📁 Structure

```
.
├── index.html      # Semantic, SEO-optimized portfolio
├── style.css       # Design system (glassmorphism, animations)
├── script.js       # IntersectionObserver, particle canvas, counters
└── README.md
```

## ✨ Features

- **Hero** — Particle canvas mesh background, animated typing cycle, staggered reveal
- **About** — Animated stat counters (63 certs, 100% RDR, 248 tests, 36/36)
- **Skills** — Apple-inspired Bento-grid (Agentic AI, RAG, CV, MLOps, Cloud, Data Eng.)
- **Experience** — Vertical timeline with IntersectionObserver stagger reveals
- **Projects** — Horizontal scroll dock with 3D perspective tilt effect
- **Certifications** — Animated marquee ticker + 8 featured credential cards
- **Research** — Publications section
- **Contact** — Form with Formspree integration + mailto fallback

## 🎨 Design System

- **Colors**: Deep Space Black `#000000`, Titanium `#1D1D1F`, Accent Silver `#F5F5F7`
- **Typography**: Inter (Google Fonts) with `clamp()` fluid sizing
- **Glassmorphism**: `backdrop-filter: blur(24px)` cards throughout
- **Animations**: GPU-composited (`transform` + `opacity` only) with Apple spring easing `cubic-bezier(0.32, 0.72, 0, 1)`

## 📦 Deploy to GitHub Pages

1. Push this repository to `vamshikrishnamacha/vamshikrishnamacha.github.io`
2. Go to **Settings → Pages → Source: Deploy from branch → main**
3. Your site will be live at `https://vamshikrishnamacha.github.io`

## ⚡ Contact Form Setup

Replace the form action in `index.html`:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" ...>
```
Sign up at [formspree.io](https://formspree.io) (free tier available).

