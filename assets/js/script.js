/**
 * VKM Portfolio — Vanilla JS
 * No frameworks, no dependencies.
 */

(function () {
  'use strict';

  /* ─── CONFIG ─── */
  const CONFIG = {
    loaderDuration: 1200,
    roleCycleInterval: 4000,
    roles: [
      'AI Engineer',
      'Computer Vision Engineer',
      'Generative AI Engineer',
      'RAG & LLMOps Engineer',
    ],
    meshBlobCount: 4,
    meshSpeed: 0.0003,
    scrollOffset: 80,
  };

  /* ─── STATE ─── */
  let lastScrollTop = 0;
  let navHidden = false;
  let roleIndex = 0;
  let roleTimer = null;

  /* ─── DOM REFERENCES ─── */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const els = {
    loader: $('#loader'),
    navbar: $('#navbar'),
    navToggle: $('#nav-toggle'),
    navMenu: $('#nav-menu'),
    roleText: $('#role-text'),
    canvas: $('#mesh-canvas'),
    navLinks: $$('.nav-link'),
    sections: $$('section[id]'),
    reveals: $$('.reveal, .section, .glass'),
    counters: $$('[data-target]'),
  };

  /* ═══════════════════════════════════════
     1. LOADER
     ═══════════════════════════════════════ */
  function initLoader() {
    if (!els.loader) return;
    setTimeout(() => {
      els.loader.classList.add('hidden');
    }, CONFIG.loaderDuration);
  }

  /* ═══════════════════════════════════════
     2. ROLE CAROUSEL
     ═══════════════════════════════════════ */
  function initRoleCarousel() {
    if (!els.roleText) return;

    function cycleRole() {
      els.roleText.classList.add('fade-out');
      setTimeout(() => {
        roleIndex = (roleIndex + 1) % CONFIG.roles.length;
        els.roleText.textContent = CONFIG.roles[roleIndex];
        els.roleText.classList.remove('fade-out');
        els.roleText.classList.add('fade-in');
        setTimeout(() => els.roleText.classList.remove('fade-in'), 400);
      }, 400);
    }

    roleTimer = setInterval(cycleRole, CONFIG.roleCycleInterval);
  }

  /* ═══════════════════════════════════════
     3. GRADIENT MESH CANVAS
     ═══════════════════════════════════════ */
  function initMeshCanvas() {
    const canvas = els.canvas;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width, height;
    let rafId = null;
    let startTime = performance.now();

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createBlob(idx, total) {
      const colors = [
        { r: 0, g: 240, b: 255 },   // cyan
        { r: 168, g: 85, b: 247 },  // purple
        { r: 0, g: 100, b: 255 },   // blue
        { r: 0, g: 240, b: 255 },   // cyan
      ];
      const color = colors[idx % colors.length];
      const angleOffset = (idx / total) * Math.PI * 2;
      const radiusBase = Math.min(width, height) * (0.25 + idx * 0.05);
      const speed = CONFIG.meshSpeed * (0.8 + idx * 0.3);

      return {
        color,
        radiusBase,
        angleOffset,
        speed,
        size: Math.min(width, height) * (0.3 + idx * 0.06),
      };
    }

    const blobs = [];
    function rebuildBlobs() {
      blobs.length = 0;
      for (let i = 0; i < CONFIG.meshBlobCount; i++) {
        blobs.push(createBlob(i, CONFIG.meshBlobCount));
      }
    }

    function draw() {
      const now = performance.now();
      const elapsed = now - startTime;

      ctx.clearRect(0, 0, width, height);

      blobs.forEach((blob) => {
        const cx = width * 0.5 + Math.cos(elapsed * blob.speed + blob.angleOffset) * blob.radiusBase;
        const cy = height * 0.5 + Math.sin(elapsed * blob.speed * 0.7 + blob.angleOffset) * blob.radiusBase * 0.6;

        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, blob.size);
        g.addColorStop(0, `rgba(${blob.color.r},${blob.color.g},${blob.color.b},0.35)`);
        g.addColorStop(0.5, `rgba(${blob.color.r},${blob.color.g},${blob.color.b},0.08)`);
        g.addColorStop(1, `rgba(${blob.color.r},${blob.color.g},${blob.color.b},0)`);

        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      });

      rafId = requestAnimationFrame(draw);
    }

    resize();
    rebuildBlobs();
    draw();

    window.addEventListener('resize', () => {
      resize();
      rebuildBlobs();
    });

    // Pause when tab hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
      } else {
        startTime = performance.now();
        draw();
      }
    });
  }

  /* ═══════════════════════════════════════
     4. SCROLL REVEAL (IntersectionObserver)
     ═══════════════════════════════════════ */
  function initScrollReveal() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Trigger counters inside this section
            triggerCounters(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    // Add reveal class to all major elements if not already present
    els.reveals.forEach((el) => {
      if (prefersReducedMotion) {
        el.classList.add('visible');
      } else {
        el.classList.add('reveal');
        observer.observe(el);
      }
    });
  }

  /* ═══════════════════════════════════════
     5. ANIMATED COUNTERS
     ═══════════════════════════════════════ */
  const countedEls = new WeakSet();

  function triggerCounters(container) {
    const counters = container.querySelectorAll('[data-target]');
    counters.forEach((el) => {
      if (countedEls.has(el)) return;
      countedEls.add(el);
      animateCounter(el);
    });
  }

  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const isDecimal = el.dataset.decimal === 'true';
    const duration = isDecimal ? 2000 : 2000;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;

      if (isDecimal) {
        el.textContent = current.toFixed(2);
      } else {
        el.textContent = Math.round(current);
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        // Final exact value
        if (isDecimal) {
          el.textContent = target.toFixed(2);
        } else {
          el.textContent = target;
        }
      }
    }

    requestAnimationFrame(update);
  }

  /* ═══════════════════════════════════════
     6. NAV SHOW/HIDE ON SCROLL
     ═══════════════════════════════════════ */
  function initNavScroll() {
    window.addEventListener('scroll', () => {
      const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;

      if (currentScrollTop < CONFIG.scrollOffset) {
        // Near top — always show
        els.navbar.classList.remove('nav-hidden');
      } else if (currentScrollTop > lastScrollTop && currentScrollTop > CONFIG.scrollOffset * 2) {
        // Scrolling down — hide
        els.navbar.classList.add('nav-hidden');
      } else {
        // Scrolling up — show
        els.navbar.classList.remove('nav-hidden');
      }

      lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop;
    });
  }

  /* ═══════════════════════════════════════
     7. MOBILE HAMBURGER
     ═══════════════════════════════════════ */
  function initNavToggle() {
    if (!els.navToggle || !els.navMenu) return;

    els.navToggle.addEventListener('click', () => {
      const isOpen = els.navMenu.classList.toggle('open');
      els.navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close on link click (mobile)
    els.navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        els.navMenu.classList.remove('open');
        els.navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (
        els.navMenu.classList.contains('open') &&
        !els.navMenu.contains(e.target) &&
        !els.navToggle.contains(e.target)
      ) {
        els.navMenu.classList.remove('open');
        els.navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ═══════════════════════════════════════
     8. ACTIVE NAV LINK BASED ON SCROLL
     ═══════════════════════════════════════ */
  function initActiveNavLink() {
    const sectionMap = els.sections.map((sec) => ({
      id: sec.id,
      el: sec,
    }));

    function updateActive() {
      const scrollPos = window.pageYOffset + CONFIG.scrollOffset + 20;
      let current = '';

      for (let i = sectionMap.length - 1; i >= 0; i--) {
        const sec = sectionMap[i].el;
        if (sec.offsetTop <= scrollPos) {
          current = sectionMap[i].id;
          break;
        }
      }

      els.navLinks.forEach((link) => {
        link.classList.remove('active');
        if (current && link.getAttribute('href') === '#' + current) {
          link.classList.add('active');
        }
      });
    }

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  /* ═══════════════════════════════════════
     9. SMOOTH SCROLL FOR ANCHOR LINKS
     ═══════════════════════════════════════ */
  function initSmoothScroll() {
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - CONFIG.scrollOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  }

  /* ═══════════════════════════════════════
     BOOTSTRAP
     ═══════════════════════════════════════ */
  function init() {
    initLoader();
    initRoleCarousel();
    initMeshCanvas();
    initScrollReveal();
    initNavScroll();
    initNavToggle();
    initActiveNavLink();
    initSmoothScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
