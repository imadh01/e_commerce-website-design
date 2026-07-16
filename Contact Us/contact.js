// ===== CONTACT US PAGE SCRIPT =====

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  const fields = {
    fullName: {
      el: document.getElementById('fullName'),
      required: true,
      validate: function (v) {
        return v.trim().length >= 2 ? '' : 'Please enter your full name.';
      }
    },
    email: {
      el: document.getElementById('email'),
      required: true,
      validate: function (v) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(v.trim()) ? '' : 'Please enter a valid email address.';
      }
    },
    phone: {
      el: document.getElementById('phone'),
      required: false,
      validate: function (v) {
        if (v.trim() === '') return ''; // optional field
        const re = /^[0-9+\-\s()]{6,}$/;
        return re.test(v.trim()) ? '' : 'Please enter a valid phone number.';
      }
    },
    message: {
      el: document.getElementById('message'),
      required: true,
      validate: function (v) {
        return v.trim().length >= 10 ? '' : 'Message should be at least 10 characters.';
      }
    }
  };

  function showError(name, msg) {
    const field = fields[name];
    const wrapper = field.el.closest('.field');
    const errorEl = document.querySelector('.error-msg[data-for="' + name + '"]');

    if (msg) {
      wrapper.classList.add('has-error');
      errorEl.textContent = msg;
      errorEl.classList.add('visible');
    } else {
      wrapper.classList.remove('has-error');
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
  }

  function validateField(name) {
    const field = fields[name];
    const msg = field.validate(field.el.value);
    showError(name, msg);
    return msg === '';
  }

  // Live validation on blur, re-validate on input once touched
  Object.keys(fields).forEach(function (name) {
    fields[name].el.addEventListener('blur', function () {
      validateField(name);
    });
    fields[name].el.addEventListener('input', function () {
      const wrapper = fields[name].el.closest('.field');
      if (wrapper.classList.contains('has-error')) {
        validateField(name);
      }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    let allValid = true;
    Object.keys(fields).forEach(function (name) {
      const valid = validateField(name);
      if (!valid) allValid = false;
    });

    if (!allValid) return;

    // Simulate submission
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    setTimeout(function () {
      formSuccess.hidden = false;
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';

      setTimeout(function () {
        formSuccess.hidden = true;
      }, 6000);
    }, 900);
  });
});
