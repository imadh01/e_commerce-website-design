// ===== TERMS & CONDITIONS PAGE SCRIPT =====
// Scroll-reveal: headings, paragraphs, and lists fade/slide in as they enter the viewport.

document.addEventListener('DOMContentLoaded', function () {
  const revealEls = Array.from(
    document.querySelectorAll('.terms-content > *, .promo-text > *, .promo-image')
  );

  if (!revealEls.length) return;

  // Respect users who prefer reduced motion: show everything immediately, skip animation
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  revealEls.forEach(function (el) {
    el.classList.add('reveal-el');
  });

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
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealEls.forEach(function (el) {
    observer.observe(el);
  });
});
