(function () {
  'use strict';

  /* ── Navbar scroll shadow ── */
  var navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 8);
    }, { passive: true });
  }

  /* ── Hero Slider ── */
  var slides   = Array.from(document.querySelectorAll('.slide'));
  var dots     = Array.from(document.querySelectorAll('.dot'));
  var prevBtn  = document.getElementById('prevBtn');
  var nextBtn  = document.getElementById('nextBtn');
  var current  = 0;
  var timer    = null;
  var INTERVAL = 5000;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(next, INTERVAL);
  }

  if (slides.length > 1) {
    if (prevBtn) prevBtn.addEventListener('click', function () { prev(); startTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { next(); startTimer(); });

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        goTo(parseInt(dot.dataset.index, 10));
        startTimer();
      });
    });

    var sliderEl = document.getElementById('heroSlider');
    if (sliderEl) {
      var touchX = 0;
      sliderEl.addEventListener('touchstart', function (e) {
        touchX = e.touches[0].clientX;
      }, { passive: true });
      sliderEl.addEventListener('touchend', function (e) {
        var diff = touchX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 45) {
          if (diff > 0) next(); else prev();
          startTimer();
        }
      }, { passive: true });
    }

    startTimer();
  }

  /* ── Scroll-reveal ──
     Exposed as window.initReveal so category.js can call it
     after injecting dynamic content.                          */
  window.initReveal = function (scope) {
    var root = scope || document;
    var els  = Array.from(root.querySelectorAll('.reveal:not(.visible)'));
    if (!els.length) return;

    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      els.forEach(function (el) { obs.observe(el); });
    } else {
      els.forEach(function (el) { el.classList.add('visible'); });
    }
  };

  /* Run immediately for static elements (home page cards) */
  window.initReveal(document);

})();
