// ===== SITE FOOTER SCRIPT =====
// Handles: auto-updating the copyright year, and validating/submitting
// the newsletter subscribe form.

document.addEventListener('DOMContentLoaded', function () {

  // ---------- COPYRIGHT YEAR ----------
  const yearEl = document.getElementById('footerYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---------- SUBSCRIBE FORM ----------
  const subscribeForm = document.getElementById('subscribeForm');
  const subscribeEmail = document.getElementById('subscribeEmail');
  const subscribeMsg = document.getElementById('subscribeMsg');

  if (subscribeForm) {
    subscribeForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const value = subscribeEmail.value.trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

      subscribeMsg.hidden = false;

      if (!isValid) {
        subscribeMsg.textContent = 'Please enter a valid email address.';
        subscribeMsg.classList.add('error');
        return;
      }

      subscribeMsg.textContent = "Thanks for subscribing! Check your inbox soon.";
      subscribeMsg.classList.remove('error');
      subscribeForm.reset();

      setTimeout(function () {
        subscribeMsg.hidden = true;
      }, 5000);
    });
  }
});
