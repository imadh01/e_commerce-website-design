// ===== SITE HEADER SCRIPT =====
// Handles: mobile nav toggle, auto-highlighting the current page in the nav,
// and a simple cart-count API other page scripts can call.

document.addEventListener('DOMContentLoaded', function () {

  const mobileToggle = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');

  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', function () {
      mobileToggle.classList.toggle('open');
      mainNav.classList.toggle('open');
    });
  }

  // ---------- ACTIVE PAGE HIGHLIGHT ----------
  // Compares each nav link's filename against the current page's filename
  // so the matching link gets the "active-page" underline automatically.
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const currentFile = window.location.pathname.split('/').pop() || 'home.html';

  navLinks.forEach(function (link) {
    const linkFile = link.getAttribute('href');
    if (linkFile === currentFile) {
      link.classList.add('active-page');
    }
  });

  // Close mobile nav automatically if the window is resized back to desktop width
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) {
      mobileToggle.classList.remove('open');
      mainNav.classList.remove('open');
    }
  });

  // ---------- CART COUNT API ----------
  // Other pages can call window.BoroBazarHeader.setCartCount(n) after this
  // script loads to keep the header badge in sync with their own cart state.
  const cartCountEl = document.getElementById('cartCount');

  window.BoroBazarHeader = {
    setCartCount: function (count) {
      if (cartCountEl) {
        cartCountEl.textContent = count;
      }
    }
  };
});
