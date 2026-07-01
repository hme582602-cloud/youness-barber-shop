/* ============================================
   YOUNESS BARBER SHOP - Main Script
   ============================================ */
(function () {
  'use strict';

  /* ----- Cache DOM elements ----- */
  const body = document.body;
  const loadingScreen = document.getElementById('loadingScreen');
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  const scrollTopBtn = document.getElementById('scrollTop');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const bookingForm = document.getElementById('bookingForm');
  const revealElements = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('.stat-number');
  const faqItems = document.querySelectorAll('.faq-item');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const navAnchors = document.querySelectorAll('.nav-links a');

  /* ==========================================
     LOADING SCREEN
     ========================================== */
  window.addEventListener('load', function () {
    setTimeout(function () {
      loadingScreen.classList.add('hidden');
      body.style.overflow = '';
    }, 1800);
  });

  /* ==========================================
     NAVBAR
     ========================================== */

  /* Scroll effect */
  function handleNavScroll() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });

  /* Hamburger toggle */
  hamburger.addEventListener('click', function () {
    this.classList.toggle('active');
    navLinks.classList.toggle('active');
    const expanded = this.getAttribute('aria-expanded') === 'true' ? 'false' : 'true';
    this.setAttribute('aria-expanded', expanded);
  });

  /* Close mobile menu on link click */
  navAnchors.forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* Close mobile menu on outside click */
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target) && navLinks.classList.contains('active')) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  /* ==========================================
     ACTIVE NAV LINK HIGHLIGHT
     ========================================== */
  function updateActiveNav() {
    var scrollPos = window.scrollY + 150;
    var sections = document.querySelectorAll('section[id]');

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navAnchors.forEach(function (a) {
          a.classList.remove('active');
          if (a.getAttribute('href') === '#' + id) {
            a.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  /* ==========================================
     SCROLL REVEAL ANIMATIONS
     ========================================== */
  function handleReveal() {
    var windowHeight = window.innerHeight;
    var revealPoint = 120;

    revealElements.forEach(function (el) {
      var revealTop = el.getBoundingClientRect().top;
      if (revealTop < windowHeight - revealPoint) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', handleReveal, { passive: true });
  window.addEventListener('load', handleReveal);

  /* ==========================================
     ANIMATED COUNTERS
     ========================================== */
  var countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;

    var windowHeight = window.innerHeight;
    var countersSection = document.querySelector('.about-stats');
    if (!countersSection) return;

    var sectionTop = countersSection.getBoundingClientRect().top;

    if (sectionTop < windowHeight - 100) {
      countersAnimated = true;

      counters.forEach(function (counter) {
        var target = parseInt(counter.getAttribute('data-count'), 10);
        var current = 0;
        var increment = Math.ceil(target / 60);
        var duration = 2000;
        var stepTime = Math.floor(duration / 60);

        var timer = setInterval(function () {
          current += increment;
          if (current >= target) {
            counter.textContent = target + '+';
            clearInterval(timer);
          } else {
            counter.textContent = current;
          }
        }, stepTime);
      });
    }
  }

  window.addEventListener('scroll', animateCounters, { passive: true });
  window.addEventListener('load', animateCounters);

  /* ==========================================
     GALLERY LIGHTBOX
     ========================================== */
  galleryItems.forEach(function (item) {
    item.addEventListener('click', function () {
      var img = this.querySelector('img');
      var src = img.getAttribute('src');
      lightboxImg.setAttribute('src', src);
      lightbox.classList.add('active');
      body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', function (e) {
    if (e.target === this) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  /* ==========================================
     FAQ ACCORDION
     ========================================== */
  faqItems.forEach(function (item) {
    var question = item.querySelector('.faq-question');
    question.addEventListener('click', function () {
      var isActive = item.classList.contains('active');
      faqItems.forEach(function (i) { i.classList.remove('active'); });
      if (!isActive) {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
      } else {
        question.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ==========================================
     BOOKING FORM
     ========================================== */
  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var submitBtn = this.querySelector('.btn-submit');
    var originalText = submitBtn.textContent;

    submitBtn.textContent = 'Booking...';
    submitBtn.disabled = true;

    setTimeout(function () {
      submitBtn.textContent = '✓ Appointment Booked!';
      submitBtn.style.background = '#22c55e';

      setTimeout(function () {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
        bookingForm.reset();
      }, 3000);
    }, 1500);
  });

  /* Set min date for booking to today */
  var dateInput = document.getElementById('date');
  if (dateInput) {
    var today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  /* ==========================================
     SCROLL TO TOP
     ========================================== */
  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ==========================================
     SMOOTH SCROLL FOR ANCHOR LINKS
     ========================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var offset = 80;
        var targetPos = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

})();
