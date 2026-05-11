/**
 * form.js — Booking Form Logic
 * Girly Glow by Lizzy
 *
 * Handles:
 *  - Min date set to tomorrow
 *  - Basic client-side validation
 *  - Submit feedback animation
 *  - (Ready for real backend / EmailJS / Formspree integration)
 */

(function () {
  'use strict';

  const form       = document.getElementById('bookingForm');
  const submitBtn  = document.getElementById('formSubmit');
  const dateInput  = document.getElementById('date');

  if (!form || !submitBtn) return;

  /* ── Set minimum date to tomorrow ── */
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.min = tomorrow.toISOString().split('T')[0];
  }

  /* ── Validation helpers ── */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFieldError(input, message) {
    input.style.borderColor = '#d85a5a';
    input.style.boxShadow   = '0 0 0 4px rgba(216, 90, 90, 0.12)';

    // Remove existing error if any
    const existing = input.parentElement.querySelector('.field-error');
    if (existing) existing.remove();

    const err = document.createElement('span');
    err.className   = 'field-error';
    err.textContent = message;
    err.style.cssText = `
      display: block;
      font-size: 11px;
      color: #c0392b;
      margin-top: 6px;
      letter-spacing: 0.04em;
      font-family: var(--font-sans);
    `;
    input.parentElement.appendChild(err);
  }

  function clearFieldError(input) {
    input.style.borderColor = '';
    input.style.boxShadow   = '';
    const err = input.parentElement.querySelector('.field-error');
    if (err) err.remove();
  }

  function validateForm() {
    let valid = true;

    const firstName = document.getElementById('firstName');
    const email     = document.getElementById('email');
    const service   = document.getElementById('service');
    const date      = document.getElementById('date');

    // First name
    clearFieldError(firstName);
    if (!firstName.value.trim()) {
      showFieldError(firstName, 'Por favor ingresa tu nombre.');
      valid = false;
    }

    // Email
    clearFieldError(email);
    if (!email.value.trim()) {
      showFieldError(email, 'Por favor ingresa tu correo.');
      valid = false;
    } else if (!isValidEmail(email.value.trim())) {
      showFieldError(email, 'Correo inválido.');
      valid = false;
    }

    // Service
    clearFieldError(service);
    if (!service.value) {
      showFieldError(service, 'Selecciona un servicio.');
      valid = false;
    }

    // Date
    clearFieldError(date);
    if (!date.value) {
      showFieldError(date, 'Selecciona una fecha.');
      valid = false;
    }

    return valid;
  }

  /* ── Live validation: clear errors on input ── */
  form.querySelectorAll('input, select, textarea').forEach((input) => {
    input.addEventListener('input', () => clearFieldError(input));
    input.addEventListener('change', () => clearFieldError(input));
  });

  /* ── Submit ── */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Disable button + loading state
    submitBtn.disabled    = true;
    submitBtn.textContent = 'Enviando…';

    try {
      /*
       * ── INTEGRATION POINT ──────────────────────────────────
       * Replace this block with your real form submission.
       *
       * Options:
       *   1. Formspree:  fetch('https://formspree.io/f/YOUR_ID', { method:'POST', body: new FormData(form) })
       *   2. EmailJS:    emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', form)
       *   3. Your API:   fetch('/api/booking', { method:'POST', body: JSON.stringify(data) })
       *
       * ───────────────────────────────────────────────────────
       */

      // Simulate network delay for demo
      await new Promise((resolve) => setTimeout(resolve, 1400));

      // Success
      submitBtn.textContent = '✦  ¡Solicitud enviada!';
      submitBtn.classList.add('success');
      submitBtn.style.cursor = 'default';

      form.reset();

      // Restore after 4 seconds
      setTimeout(() => {
        submitBtn.textContent = '✦  Solicitar cita';
        submitBtn.classList.remove('success');
        submitBtn.disabled = false;
      }, 4000);

    } catch (error) {
      console.error('Form submission error:', error);
      submitBtn.textContent = 'Error al enviar. Intenta de nuevo.';
      submitBtn.style.background = '#d85a5a';

      setTimeout(() => {
        submitBtn.textContent      = '✦  Solicitar cita';
        submitBtn.style.background = '';
        submitBtn.disabled         = false;
      }, 3000);
    }
  });
})();
