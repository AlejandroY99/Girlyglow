/**
 * cursor.js — Custom Cursor Logic
 * Girly Glow by Lizzy
 *
 * Tracks mouse position, animates the follower dot with
 * lerp (linear interpolation), and applies hover state
 * when the mouse enters interactive elements.
 */

(function () {
  'use strict';

  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  if (!cursor || !follower) return;

  // Only run on devices with a real pointer (not touch-only)
  if (!window.matchMedia('(hover: hover)').matches) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;
  let isHovering = false;

  /* ── Mouse tracking ── */
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Move main dot immediately
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  /* ── Follower animation (lerp) ── */
  function animateFollower() {
    const lerpFactor = 0.12;
    followerX += (mouseX - followerX) * lerpFactor;
    followerY += (mouseY - followerY) * lerpFactor;

    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';

    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  /* ── Hover states ── */
  const interactiveSelectors = [
    'a',
    'button',
    '.service-card',
    '.testimonial-card',
    '.insta-item',
    '.gallery-item',
    '.value-item',
    'input',
    'select',
    'textarea',
    '.social-link',
  ].join(', ');

  document.querySelectorAll(interactiveSelectors).forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('cursor--hover');
      follower.classList.add('cursor--hover');
      isHovering = true;
    });

    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('cursor--hover');
      follower.classList.remove('cursor--hover');
      isHovering = false;
    });
  });

  /* ── Hide when leaving window ── */
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity   = '0';
    follower.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    cursor.style.opacity   = '1';
    follower.style.opacity = isHovering ? '0.25' : '0.6';
  });
})();
