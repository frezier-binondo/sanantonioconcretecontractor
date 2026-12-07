/**
 * San Antonio Concrete Contractor - Main JS
 * Lightweight, no dependencies
 */
(function () {
  'use strict';

  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      const isOpen = nav.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // Mobile dropdown toggles
  document.querySelectorAll('.dropdown > button').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (window.innerWidth <= 992) {
        e.preventDefault();
        const parent = btn.closest('.dropdown');
        parent.classList.toggle('open');
      }
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      // Close others in same list
      const list = item.closest('.faq-list');
      if (list) {
        list.querySelectorAll('.faq-item.open').forEach(function (openItem) {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });
      }
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Smooth close mobile nav on link click
  document.querySelectorAll('.nav a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        document.body.style.overflow = '';
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Form validation + email notification to Fndpros@gmail.com
  const forms = document.querySelectorAll('form[data-validate]');
  const NOTIFY_EMAIL = 'Fndpros@gmail.com';
  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(function (field) {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = '#c2410c';
        } else {
          field.style.borderColor = '';
        }
      });
      if (!valid) return;

      // Build mailto body from form fields for notification
      var parts = [];
      var formData = new FormData(form);
      formData.forEach(function (value, key) {
        if (String(value).trim()) {
          parts.push(key + ': ' + String(value).trim());
        }
      });
      var subject = encodeURIComponent('Free Estimate Request — San Antonio Concrete');
      var body = encodeURIComponent(parts.join('\n') || 'New estimate request');
      var mailto = 'mailto:' + NOTIFY_EMAIL + '?subject=' + subject + '&body=' + body;

      // Open email client so notification is sent to Fndpros@gmail.com
      window.location.href = mailto;

      var success = form.querySelector('.form-success');
      if (success) {
        success.style.display = 'block';
      }
      form.reset();
    });
  });

  // Lazy load images that have data-src
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          if (img.dataset.srcset) img.srcset = img.dataset.srcset;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    }, { rootMargin: '100px' });
    lazyImages.forEach(function (img) {
      imageObserver.observe(img);
    });
  }
})();