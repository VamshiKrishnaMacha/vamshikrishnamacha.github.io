/**
 * VAMSHI KRISHNA MACHA — PORTFOLIO SCRIPT
 * ================================================================
 * Agent 1 (Visionary):  Particle canvas, typing animation, 3D tilt
 * Agent 2 (Architect):  IntersectionObserver, passive listeners,
 *                       requestAnimationFrame — zero jank
 * Agent 3 (Recruiter):  Stat counters on scroll for maximum impact
 * ================================================================
 *
 * Performance philosophy:
 *  - All animations use transform + opacity ONLY (GPU compositing)
 *  - No scroll event listeners (use IntersectionObserver instead)
 *  - Passive event listeners where applicable
 *  - requestAnimationFrame for canvas / counter animations
 */

'use strict';

/* ──────────────────────────────────────────────────────────────────
   1. INTERSECTION OBSERVER — Reveal on scroll
   Agent 2: Single observer for all reveal elements, threshold 0.15
────────────────────────────────────────────────────────────────── */
(function initRevealObserver() {
  const options = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.12,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve after reveal — saves memory
        observer.unobserve(entry.target);
      }
    });
  }, options);

  // Observe all reveal targets
  document.querySelectorAll('.reveal-item, .reveal-word').forEach((el, i) => {
    // Stagger bento tiles and timeline items
    const parent = el.closest('.bento-grid, .timeline, .stats-grid, .edu-grid, .certs-featured-grid, .research-grid');
    if (parent) {
      const siblings = parent.querySelectorAll('.reveal-item');
      const idx = Array.from(siblings).indexOf(el);
      el.style.transitionDelay = `${idx * 0.07}s`;
    }
    observer.observe(el);
  });
})();


/* ──────────────────────────────────────────────────────────────────
   2. NAVBAR — scroll state + mobile drawer
────────────────────────────────────────────────────────────────── */
(function initNavbar() {
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger-btn');
  const drawer      = document.getElementById('mobile-drawer');
  const drawerLinks = drawer.querySelectorAll('.drawer-link');

  // Scroll state — use IntersectionObserver on hero sentinel
  const heroSentinel = document.createElement('div');
  heroSentinel.style.cssText = 'position:absolute;top:80px;left:0;width:1px;height:1px;pointer-events:none;';
  document.getElementById('hero').appendChild(heroSentinel);

  const navObserver = new IntersectionObserver(
    ([entry]) => navbar.classList.toggle('scrolled', !entry.isIntersecting),
    { threshold: 0 }
  );
  navObserver.observe(heroSentinel);

  // Mobile drawer toggle
  function toggleDrawer(open) {
    hamburger.classList.toggle('open', open);
    drawer.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('open');
    toggleDrawer(!isOpen);
  });

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (drawer.classList.contains('open') && !drawer.contains(e.target) && !hamburger.contains(e.target)) {
      toggleDrawer(false);
    }
  });

  // Active nav link highlighting via IntersectionObserver
  const sections   = document.querySelectorAll('section[id]');
  const navLinks   = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });

  sections.forEach((s) => sectionObserver.observe(s));
})();


/* ──────────────────────────────────────────────────────────────────
   3. PARTICLE CANVAS
   Agent 1: Subtle, non-distracting particle mesh background
   Agent 2: Single rAF loop, no scroll listeners, Canvas 2D API
────────────────────────────────────────────────────────────────── */
(function initParticles() {
  const canvas  = document.getElementById('particle-canvas');
  const ctx     = canvas.getContext('2d');
  const PARTICLE_COUNT = 65;
  const MAX_DISTANCE   = 140;
  let   particles      = [];
  let   rafId;

  // Resize handler — update canvas dimensions
  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();

  // ResizeObserver — more reliable than window resize
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  // Particle factory
  function createParticle() {
    return {
      x:   Math.random() * canvas.width,
      y:   Math.random() * canvas.height,
      vx:  (Math.random() - 0.5) * 0.35,
      vy:  (Math.random() - 0.5) * 0.35,
      r:   Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.5 + 0.15,
    };
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(createParticle());
  }

  // Mouse parallax — subtle only
  let mouseX = canvas.width  / 2;
  let mouseY = canvas.height / 2;

  document.getElementById('hero').addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  }, { passive: true });

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update + draw particles
    particles.forEach((p, i) => {
      // Mouse repulsion — subtle drift
      const dx = mouseX - p.x;
      const dy = mouseY - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        p.vx -= (dx / dist) * 0.008;
        p.vy -= (dy / dist) * 0.008;
      }

      // Dampen velocity
      p.vx *= 0.99;
      p.vy *= 0.99;

      p.x += p.vx;
      p.y += p.vy;

      // Wrap edges
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      // Draw particle dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 245, 247, ${p.alpha})`;
      ctx.fill();

      // Draw connecting lines
      for (let j = i + 1; j < particles.length; j++) {
        const q  = particles[j];
        const ex = p.x - q.x;
        const ey = p.y - q.y;
        const d  = Math.sqrt(ex * ex + ey * ey);
        if (d < MAX_DISTANCE) {
          const lineAlpha = (1 - d / MAX_DISTANCE) * 0.12;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(41, 151, 255, ${lineAlpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    });

    rafId = requestAnimationFrame(draw);
  }

  draw();

  // Pause canvas when hero not visible (performance optimization)
  const heroEl = document.getElementById('hero');
  const heroVizObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (!rafId) rafId = requestAnimationFrame(draw);
    } else {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }, { threshold: 0 });
  heroVizObserver.observe(heroEl);
})();


/* ──────────────────────────────────────────────────────────────────
   4. TYPING CYCLE ANIMATION
   Agent 1: Crossfade text cycle for hero subtitle
────────────────────────────────────────────────────────────────── */
(function initTypingCycle() {
  const el = document.getElementById('type-cycle');
  if (!el) return;

  const phrases = [
    'Agentic AI Systems',
    'RAG Orchestration',
    'Computer Vision',
    'LLMOps & MLOps',
    'Multi-Agent Workflows',
    'LLM Evaluation',
    'Enterprise AI Architecture',
  ];

  let current = 0;
  let charIdx = 0;
  let deleting = false;
  let timeoutId;

  function type() {
    const phrase = phrases[current];

    if (!deleting) {
      // Typing forward
      el.textContent = phrase.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === phrase.length) {
        // Pause before deleting
        deleting = true;
        timeoutId = setTimeout(type, 2200);
        return;
      }
      timeoutId = setTimeout(type, 70);
    } else {
      // Deleting
      el.textContent = phrase.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        current = (current + 1) % phrases.length;
        timeoutId = setTimeout(type, 300);
        return;
      }
      timeoutId = setTimeout(type, 38);
    }
  }

  // Start after hero reveal
  setTimeout(type, 1200);
})();


/* ──────────────────────────────────────────────────────────────────
   5. ANIMATED STAT COUNTERS
   Agent 3: Counter animation on scroll — maximum impact on key metrics
   Agent 2: rAF-based easing, triggered by IntersectionObserver
────────────────────────────────────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;

  function animateCounter(el) {
    const target   = parseInt(el.getAttribute('data-target'), 10);
    const suffix   = el.getAttribute('data-suffix') || '';
    const duration = 1800; // ms
    let   startTime;

    // Custom easing — ease-out cubic
    function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed  = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value    = Math.round(easeOut(progress) * target);
      el.textContent = value + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((c) => counterObserver.observe(c));
})();


/* ──────────────────────────────────────────────────────────────────
   6. 3D TILT EFFECT ON PROJECT CARDS
   Agent 1: Subtle perspective tilt — Apple-style premium feel
   Agent 2: transform only, passive listeners, clamped rotation
────────────────────────────────────────────────────────────────── */
(function initTiltCards() {
  const cards = document.querySelectorAll('.tilt-card');
  const MAX_TILT = 8; // degrees — keep it subtle

  function handleMouseMove(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) / (rect.width  / 2);
    const dy   = (e.clientY - cy) / (rect.height / 2);
    const rotX = -dy * MAX_TILT;
    const rotY =  dx * MAX_TILT;

    card.style.transform    = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
    card.style.transition   = 'transform 0.1s ease';
  }

  function handleMouseLeave(e) {
    const card = e.currentTarget;
    card.style.transform  = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    card.style.transition = 'transform 0.5s cubic-bezier(0.32, 0.72, 0, 1)';
  }

  cards.forEach((card) => {
    card.addEventListener('mousemove',  handleMouseMove, { passive: true });
    card.addEventListener('mouseleave', handleMouseLeave);
  });
})();


/* ──────────────────────────────────────────────────────────────────
   7. CONTACT FORM — client-side UX
────────────────────────────────────────────────────────────────── */
(function initContactForm() {
  const form       = document.getElementById('contact-form');
  const submitBtn  = document.getElementById('form-submit-btn');
  if (!form || !submitBtn) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Simple validation
    const name    = form.querySelector('#contact-name').value.trim();
    const email   = form.querySelector('#contact-email').value.trim();
    const message = form.querySelector('#contact-message').value.trim();

    if (!name || !email || !message) {
      showFormState('error', 'Please fill in all fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showFormState('error', 'Please enter a valid email address.');
      return;
    }

    showFormState('loading', 'Sending…');

    try {
      const res = await fetch(form.action, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body:    JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        showFormState('success', '✓ Message sent! I\'ll be in touch soon.');
        form.reset();
      } else {
        throw new Error('Server error');
      }
    } catch {
      // Graceful fallback — mailto link
      const mailto = `mailto:vamshi@example.com?subject=${encodeURIComponent('Portfolio Inquiry from ' + name)}&body=${encodeURIComponent(message)}`;
      showFormState('info', 'Opening your mail client…');
      window.location.href = mailto;
    }
  });

  function showFormState(type, text) {
    submitBtn.textContent = text;
    submitBtn.disabled    = type === 'loading';
    submitBtn.style.opacity = type === 'loading' ? '0.6' : '1';

    if (type === 'success' || type === 'error' || type === 'info') {
      setTimeout(() => {
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled    = false;
        submitBtn.style.opacity = '1';
      }, 4000);
    }
  }
})();


/* ──────────────────────────────────────────────────────────────────
   8. SMOOTH SCROLL for anchor links
   Agent 2: Native scrollIntoView with behavior:'smooth'
────────────────────────────────────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id  = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const navHeight = document.getElementById('navbar').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ──────────────────────────────────────────────────────────────────
   9. HERO REVEAL — stagger on page load
────────────────────────────────────────────────────────────────── */
(function initHeroReveal() {
  const heroRevealItems = document.querySelectorAll('#hero .reveal-item, #hero .reveal-word');

  // Give the browser a frame to paint, then stagger reveal
  requestAnimationFrame(() => {
    setTimeout(() => {
      heroRevealItems.forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 100);
      });
    }, 100);
  });
})();


/* ──────────────────────────────────────────────────────────────────
   10. KEYBOARD ACCESSIBILITY — focus trap for mobile drawer
────────────────────────────────────────────────────────────────── */
(function initFocusTrap() {
  const drawer    = document.getElementById('mobile-drawer');
  const hamburger = document.getElementById('hamburger-btn');

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      drawer.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      hamburger.focus();
    }
  });
})();
