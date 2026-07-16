// ===== ABOUT US PAGE SCRIPT =====
// Handles two things:
// 1. Image fade-in as each photo finishes loading
// 2. Scroll-reveal: headings, paragraphs, and image rows fade/slide in as they enter the viewport

document.addEventListener('DOMContentLoaded', function () {

  // ---------- 1. IMAGE FADE-IN ON LOAD ----------
  const revealImages = Array.from(document.querySelectorAll('.reveal-img'));

  revealImages.forEach(function (img) {
    function markLoaded() {
      img.classList.add('is-loaded');
    }

    if (img.complete && img.naturalWidth !== 0) {
      // Already loaded from cache before JS ran
      markLoaded();
    } else {
      img.addEventListener('load', markLoaded);
      img.addEventListener('error', markLoaded); // don't leave broken images stuck at opacity 0
    }
  });

  // ---------- 2. SCROLL-REVEAL ----------
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));

  if (!revealEls.length) return;

  // Respect users who prefer reduced motion: show everything immediately, skip animation
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Small stagger so multi-image rows don't all pop at once
          const delay = entry.target.dataset.revealDelay || 0;
          setTimeout(function () {
            entry.target.classList.add('is-visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealEls.forEach(function (el, index) {
    // Stagger images within the same row slightly
    if (el.classList.contains('image-row')) {
      const children = Array.from(el.querySelectorAll('.row-image'));
      children.forEach(function (child, childIndex) {
        child.style.transitionDelay = (childIndex * 90) + 'ms';
      });
    }
    observer.observe(el);
  });
});
