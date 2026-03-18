/* ============================================================
   Benefizlauf Bad Abbach – main.js
   Smooth Scroll, Sticky Navbar, Mobile Menu, Counter Animation
   ============================================================ */

(function () {
  'use strict';

  // ── NAVBAR SCROLL ──────────────────────────────────────
  const navbar = document.getElementById('navbar');

  function onScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // ── MOBILE BURGER MENU ─────────────────────────────────
  const burgerBtn = document.getElementById('burgerBtn');
  const navMenu   = document.getElementById('navMenu');

  burgerBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    burgerBtn.classList.toggle('is-open', isOpen);
    burgerBtn.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a nav-link is clicked
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      burgerBtn.classList.remove('is-open');
      burgerBtn.setAttribute('aria-label', 'Menü öffnen');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('is-open') &&
        !navMenu.contains(e.target) &&
        !burgerBtn.contains(e.target)) {
      navMenu.classList.remove('is-open');
      burgerBtn.classList.remove('is-open');
      burgerBtn.setAttribute('aria-label', 'Menü öffnen');
      document.body.style.overflow = '';
    }
  });

  // ── ACTIVE NAV LINK ON SCROLL ─────────────────────────
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  const navHeight = parseInt(getComputedStyle(document.documentElement)
                      .getPropertyValue('--navbar-h')) || 72;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle(
            'nav-link--active',
            link.getAttribute('href') === `#${id}`
          );
        });
      }
    });
  }, {
    rootMargin: `-${navHeight}px 0px -50% 0px`,
    threshold: 0
  });

  sections.forEach(s => observer.observe(s));

  // ── COUNTER ANIMATION ─────────────────────────────────
  // Animates numbers up when they scroll into view
  function animateCounter(el) {
    const text = el.textContent.trim();
    // Extract numeric part (handles "~€16.500", "50+", "28.09.")
    const match = text.match(/[\d.,]+/);
    if (!match) return;

    const rawNum = match[0].replace(/\./g, '').replace(',', '.');
    const numVal = parseFloat(rawNum);
    if (isNaN(numVal)) return;

    const prefix = text.slice(0, text.indexOf(match[0]));
    const suffix = text.slice(text.indexOf(match[0]) + match[0].length);
    const duration = 1500;
    const start = performance.now();

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      const current  = Math.round(eased * numVal);

      // Re-format with dots as thousands separator if original had them
      let formatted = current.toString();
      if (match[0].includes('.') && numVal >= 1000) {
        formatted = current.toLocaleString('de-DE');
      }

      el.textContent = prefix + formatted + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.card__stat-number, .zweck-stat__number').forEach(el => {
    statObserver.observe(el);
  });

  // ── FADE-IN ON SCROLL ─────────────────────────────────
  const fadeEls = document.querySelectorAll('.card, .info-block, .success-banner, .zweck-stat, .gallery-item, .kontakt-item, .partner-badge');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in--visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeEls.forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    fadeObserver.observe(el);
  });

})();
