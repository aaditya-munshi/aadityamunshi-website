/* =============================================================
   AADITYA MUNSHI — PORTFOLIO · script.js
   Motion layer built on GSAP + ScrollTrigger + Lenis (all via CDN).
   Handles: smooth scroll, hero entrance, scroll reveals, magnetic
   buttons, card tilt, nav active-state + condense, theme, menu, year.
   Everything degrades gracefully with no JS and respects
   prefers-reduced-motion.
   ============================================================= */

(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme (light/dark) ---------- */
  var toggle = document.getElementById('theme-toggle');
  var stored = null;
  try { stored = localStorage.getItem('theme'); } catch (e) {}
  var prefersDark = !window.matchMedia ||
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.setAttribute('data-theme', stored || (prefersDark ? 'dark' : 'light'));

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById('menu-toggle');
  var links = document.querySelector('.nav__links');
  if (menuBtn && links) {
    menuBtn.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---------- Nav condense on scroll ---------- */
  var nav = document.querySelector('.nav');
  function onScrollNav() {
    if (nav) { nav.classList.toggle('is-scrolled', window.scrollY > 24); }
  }
  onScrollNav();

  var hasGSAP = typeof window.gsap !== 'undefined';
  var hasLenis = typeof window.Lenis !== 'undefined';

  /* ---------- Split the hero name into animatable characters ---------- */
  var splitEl = document.querySelector('[data-split]');
  var splitChars = [];
  if (splitEl && hasGSAP && !reduceMotion) {
    var text = splitEl.textContent;
    splitEl.textContent = '';
    text.split('').forEach(function (ch) {
      var span = document.createElement('span');
      span.className = 'char';
      span.textContent = ch === ' ' ? ' ' : ch;
      splitEl.appendChild(span);
      splitChars.push(span);
    });
  }

  /* =========================================================
     If GSAP is unavailable OR reduced motion is requested,
     make sure everything is simply visible and stop here.
     ========================================================= */
  if (!hasGSAP || reduceMotion) {
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    window.addEventListener('scroll', onScrollNav, { passive: true });
    // Still wire basic nav active-state without animation.
    initNavSpy();
    return;
  }

  var gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);

  /* ---------- Lenis smooth scroll, synced to ScrollTrigger ---------- */
  if (hasLenis) {
    var lenis = new window.Lenis({
      duration: 1.1,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true
    });
    lenis.on('scroll', window.ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // Make in-page anchor links use Lenis for a smooth glide.
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length > 1) {
          var target = document.querySelector(id);
          if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -80 }); }
        } else if (id === '#top') {
          e.preventDefault(); lenis.scrollTo(0);
        }
      });
    });
  }

  window.addEventListener('scroll', onScrollNav, { passive: true });

  /* ---------- Hero entrance timeline ---------- */
  var heroReveals = gsap.utils.toArray('.hero [data-reveal]');
  var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  if (splitChars.length) {
    // Reveal the name container up-front (y:0 overrides the CSS reveal offset);
    // the individual characters then cascade up from below.
    gsap.set('.hero__name', { opacity: 1, y: 0 });
    // Eyebrow first, then the name characters cascade in.
    tl.to('.hero__eyebrow', { opacity: 1, y: 0, duration: 0.6 }, 0.1)
      .from(splitChars, {
        yPercent: 120, opacity: 0, duration: 0.8, stagger: 0.03, ease: 'power4.out'
      }, 0.2);
    // The remaining hero blocks (skip eyebrow + name we already handled).
    var rest = heroReveals.filter(function (el) {
      return !el.classList.contains('hero__eyebrow') && !el.classList.contains('hero__name');
    });
    tl.to(rest, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 }, 0.5);
  } else {
    tl.to(heroReveals, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 0.1);
  }

  /* ---------- Scroll-triggered reveals (batched, staggered) ---------- */
  var sectionReveals = gsap.utils.toArray('[data-reveal]').filter(function (el) {
    return !el.closest('.hero');
  });

  window.ScrollTrigger.batch(sectionReveals, {
    start: 'top 88%',
    onEnter: function (batch) {
      gsap.to(batch, {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', overwrite: true
      });
    },
    once: true
  });

  /* ---------- Hero parallax (subtle) ---------- */
  var portrait = document.querySelector('.portrait');
  if (portrait) {
    gsap.to(portrait, {
      yPercent: -8, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
  }

  /* ---------- Magnetic buttons ---------- */
  var isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (isFinePointer) {
    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      var strength = 0.35;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - (r.left + r.width / 2)) * strength;
        var y = (e.clientY - (r.top + r.height / 2)) * strength;
        gsap.to(el, { x: x, y: y, duration: 0.4, ease: 'power3.out' });
      });
      el.addEventListener('mouseleave', function () {
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      });
    });
  }

  /* ---------- Nav active-section spy ---------- */
  initNavSpy();

  function initNavSpy() {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
    if (!navLinks.length || !('IntersectionObserver' in window)) { return; }

    var map = {};
    navLinks.forEach(function (a) {
      var id = a.getAttribute('href');
      if (id && id.charAt(0) === '#' && id.length > 1) {
        var sec = document.querySelector(id);
        if (sec) { map[id] = a; }
      }
    });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.remove('is-active'); });
          var active = map['#' + entry.target.id];
          if (active) { active.classList.add('is-active'); }
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    Object.keys(map).forEach(function (id) {
      var sec = document.querySelector(id);
      if (sec) { spy.observe(sec); }
    });
  }
})();
