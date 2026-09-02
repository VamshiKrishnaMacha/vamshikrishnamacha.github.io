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
