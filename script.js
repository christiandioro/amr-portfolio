/* ============================================================
   Amr Elnaggar — Architecture Portfolio
   script.js · v0.1.0

   1. Nav — transparent → opaque on scroll
   2. Scroll reveal — IntersectionObserver fade-in
   3. Smooth scroll — anchor link offset
   4. Image error fallback — styled placeholder
   ============================================================ */

'use strict';


/* ============================================================
   1. NAV — SCROLL STATE
   ============================================================ */

(function initNav() {
  const nav  = document.getElementById('nav');
  const hero = document.getElementById('hero');
  if (!nav || !hero) return;

  // Toggle .is-scrolled when hero is no longer fully in view
  const sentinel = new IntersectionObserver(
    ([entry]) => nav.classList.toggle('is-scrolled', !entry.isIntersecting),
    { threshold: 0.05 }
  );

  sentinel.observe(hero);
}());


/* ============================================================
   2. SCROLL REVEAL
   ============================================================ */

(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);    // fire once only
      });
    },
    {
      threshold:  0.1,
      rootMargin: '0px 0px -48px 0px'       // trigger slightly before full view
    }
  );

  els.forEach(el => observer.observe(el));
}());


/* ============================================================
   3. SMOOTH SCROLL — ANCHOR LINKS
   ============================================================ */

(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function handleClick(e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      // Read nav height from CSS custom property (stays in sync)
      const navH = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-h')
      ) * 16;  // rem → px (assumes root 16px)

      const offset = target.getBoundingClientRect().top + window.scrollY - navH;

      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });
}());


/* ============================================================
   4. IMAGE ERROR FALLBACK
   ============================================================ */

(function initImageFallback() {
  document.querySelectorAll('img').forEach(img => {
    // If the image is already broken on load
    if (img.complete && img.naturalWidth === 0) {
      markError(img);
      return;
    }
    img.addEventListener('error', function () { markError(this); });
  });

  function markError(img) {
    // Hide broken img icon
    img.style.display = 'none';

    // Mark the parent <figure> so CSS can show a placeholder treatment
    const fig = img.closest('figure');
    if (fig) fig.classList.add('fig--error');
  }
}());
