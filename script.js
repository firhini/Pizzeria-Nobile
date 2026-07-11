/* ==========================================================================
   Pizzeria Nobile – Demo-Website
   Vanilla JS: mobiles Menü + dezente Scroll-Reveal-Animationen
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Mobiles Navigations-Menü ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
    });

    // Menü nach Klick auf einen Link automatisch schließen (mobil)
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Menü öffnen');
      });
    });
  }

  /* ---------- Scroll-Reveal-Animationen ---------- */
  var revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: falls IntersectionObserver nicht unterstützt wird, sofort anzeigen
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ---------- Sticky-Header-Schatten beim Scrollen (rein optisch) ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var updateHeaderShadow = function () {
      if (window.scrollY > 8) {
        header.style.boxShadow = '0 6px 20px -12px rgba(43, 39, 35, 0.35)';
      } else {
        header.style.boxShadow = 'none';
      }
    };
    updateHeaderShadow();
    window.addEventListener('scroll', updateHeaderShadow, { passive: true });
  }
})();
