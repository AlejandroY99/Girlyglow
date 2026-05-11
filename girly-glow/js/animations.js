/**
 * animations.js — Scroll-Reveal via IntersectionObserver
 * Girly Glow by Lizzy
 *
 * Adds `.visible` to elements with class `.reveal` (and variants)
 * as they enter the viewport, triggering CSS transitions defined
 * in animations.css.
 */

(function () {
  'use strict';

  /* ── Selectors to observe ── */
  const REVEAL_SELECTORS = '.reveal, .reveal-left, .reveal-right, .reveal-scale';

  /* ── Observer options ── */
  const observerOptions = {
    threshold:   0.10,            // trigger at 10% visible
    rootMargin: '0px 0px -60px 0px', // start slightly before bottom edge
  };

  /* ── Callback ── */
  function onIntersect(entries, observer) {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('visible');

      // Unobserve after reveal — each element animates once
      observer.unobserve(entry.target);
    });
  }

  /* ── Init ── */
  function initReveal() {
    // Respect user's motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Make everything visible immediately
      document.querySelectorAll(REVEAL_SELECTORS).forEach((el) => {
        el.classList.add('visible');
      });
      return;
    }

    const observer = new IntersectionObserver(onIntersect, observerOptions);

    document.querySelectorAll(REVEAL_SELECTORS).forEach((el) => {
      observer.observe(el);
    });
  }

  /* ── Run on DOM ready ── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }
})();
