/* ==========================================================================
   ZORKA — ANIMATIONS (GSAP + ScrollTrigger)
   All motion in one place: preloader sequence, hero entrance, per-section
   scroll reveals, custom cursor, magnetic buttons, ripple clicks, and 3D
   card tilt. Everything degrades gracefully if GSAP fails to load, or if
   the user prefers reduced motion.
   ========================================================================== */

(function () {
  const { qsa, prefersReducedMotion, isTouchDevice } = window.ZorkaUtils;
  const reduced = prefersReducedMotion();

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  /* ---------------------------------------------------------------------
     PRELOADER
  --------------------------------------------------------------------- */
  function spawnPreloaderParticles(container) {
    if (reduced) return;
    const count = 14;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'preloader-particle';
      const startX = 40 + Math.random() * 20; // percent, roughly centered
      const startY = 55 + Math.random() * 15;
      const dx = (Math.random() - 0.5) * 60;
      p.style.left = `${startX}%`;
      p.style.top = `${startY}%`;
      p.style.setProperty('--dx', `${dx}px`);
      p.style.animation = `drift ${2.4 + Math.random() * 1.6}s ease-out ${Math.random() * 1.8}s infinite`;
      container.appendChild(p);
    }
  }

  function runPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return Promise.resolve();

    spawnPreloaderParticles(preloader);

    const fill = preloader.querySelector('.preloader-bar-fill');
    const percent = preloader.querySelector('.preloader-percent');

    return new Promise((resolve) => {
      if (reduced || !window.gsap) {
        preloader.remove();
        resolve();
        return;
      }

      const counter = { value: 0 };
      window.gsap.to(counter, {
        value: 100,
        duration: 1.8,
        ease: 'power2.inOut',
        onUpdate: () => {
          const v = Math.round(counter.value);
          if (fill) fill.style.width = `${v}%`;
          if (percent) percent.textContent = `${v}%`;
        },
        onComplete: () => {
          window.gsap.to(preloader, {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            delay: 0.15,
            onComplete: () => {
              preloader.remove();
              resolve();
            },
          });
        },
      });
    });
  }

  /* ---------------------------------------------------------------------
     HERO ENTRANCE
  --------------------------------------------------------------------- */
  function animateHeroEntrance() {
    if (!window.gsap) return;

    const tl = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
    const chars = qsa('.hero-title .char');

    if (chars.length && !reduced) {
      tl.from(chars, { y: 80, opacity: 0, duration: 0.9, stagger: 0.04 });
    } else {
      tl.from('.hero-title', { y: 40, opacity: 0, duration: 0.8 });
    }

    tl.from('.hero-label', { y: 20, opacity: 0, duration: 0.6 }, '-=0.5')
      .from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.6 }, '-=0.5')
      .from('.hero-ctas .btn', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')
      .from('.hero-social-proof', { y: 20, opacity: 0, duration: 0.6 }, '-=0.3')
      .from('.hero-scroll', { opacity: 0, duration: 0.6 }, '-=0.3');

    if (!reduced) {
      qsa('.hero-float').forEach((el, i) => {
        window.gsap.from(el, { opacity: 0, y: 40, duration: 1, delay: 0.3 + i * 0.1, ease: 'power2.out' });
      });
    }
  }

  /* Splits hero title text into individual .char elements for stagger
     reveal. Prefers the SplitType library; falls back to a manual split
     if it fails to load (e.g. offline/CDN blocked). */
  function splitHeroTitle() {
    const title = document.querySelector('.hero-title');
    if (!title) return;

    if (typeof window.SplitType !== 'undefined') {
      // eslint-disable-next-line no-new
      new window.SplitType(title, { types: 'chars', tagName: 'span' });
      return;
    }

    const text = title.textContent.trim();
    title.innerHTML = text.split('').map((ch) => {
      const safe = ch === ' ' ? '&nbsp;' : ch;
      return `<span class="char">${safe}</span>`;
    }).join('');
  }

  /* ---------------------------------------------------------------------
     SECTION REVEALS (reused across every section via .reveal-item)
  --------------------------------------------------------------------- */
  function initSectionReveals() {
    if (!window.gsap || !window.ScrollTrigger) {
      qsa('.reveal-item, .reveal-fade, .reveal-scale').forEach((el) => {
        el.style.opacity = 1;
        el.style.transform = 'none';
      });
      return;
    }

    qsa('.reveal-section').forEach((section) => {
      const items = qsa('.reveal-item', section);
      if (!items.length) return;
      window.gsap.to(items, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    qsa('.reveal-fade-el').forEach((el) => {
      window.gsap.to(el, {
        opacity: 1,
        duration: 1,
        scrollTrigger: { trigger: el, start: 'top 88%' },
      });
    });
  }

  /* ---------------------------------------------------------------------
     PARALLAX HERO FLOATS
  --------------------------------------------------------------------- */
  function initParallaxFloats() {
    if (!window.gsap || !window.ScrollTrigger || reduced || isTouchDevice()) return;
    qsa('.hero-float').forEach((el, i) => {
      window.gsap.to(el, {
        yPercent: 30 + i * 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  }

  /* ---------------------------------------------------------------------
     CUSTOM CURSOR
  --------------------------------------------------------------------- */
  function initCustomCursor() {
    if (isTouchDevice()) return;
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animate() {
      cursorX = window.ZorkaUtils.lerp(cursorX, mouseX, 0.18);
      cursorY = window.ZorkaUtils.lerp(cursorY, mouseY, 0.18);
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
      requestAnimationFrame(animate);
    }
    animate();

    const hoverTargets = 'a, button, .category-card, .combo-card, .dish-card, .gallery-item, .menu-item-card, input, textarea';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) cursor.classList.add('hover');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) cursor.classList.remove('hover');
    });
    document.addEventListener('mousedown', () => cursor.classList.add('click'));
    document.addEventListener('mouseup', () => cursor.classList.remove('click'));
  }

  /* ---------------------------------------------------------------------
     MAGNETIC BUTTONS
  --------------------------------------------------------------------- */
  function initMagneticButtons() {
    if (isTouchDevice() || reduced) return;
    qsa('.btn-primary, .btn-secondary, .btn-outline').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------------------------------------------------------------------
     RIPPLE CLICK EFFECT (delegated so it also covers dynamically
     rendered cards, not just static .btn elements)
  --------------------------------------------------------------------- */
  const RIPPLE_TARGETS = '.btn, .category-card, .combo-card, .dish-card, .gallery-item, .menu-item-card';

  function spawnRipple(el, clientX, clientY) {
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${clientX - rect.left - size / 2}px`;
    ripple.style.top = `${clientY - rect.top - size / 2}px`;
    const prevPosition = getComputedStyle(el).position;
    if (prevPosition === 'static') el.style.position = 'relative';
    if (getComputedStyle(el).overflow === 'visible') el.style.overflow = 'hidden';
    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  }

  function initRipple() {
    document.addEventListener('click', (e) => {
      const el = e.target.closest(RIPPLE_TARGETS);
      if (!el) return;
      spawnRipple(el, e.clientX, e.clientY);
    });
  }

  /* ---------------------------------------------------------------------
     3D TILT (delegated so it also applies to dynamically rendered cards)
  --------------------------------------------------------------------- */
  function initTiltDelegated() {
    if (isTouchDevice() || reduced) return;
    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.tilt-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = (y - rect.height / 2) / 14;
      const rotateY = (rect.width / 2 - x) / 14;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    document.addEventListener('mouseout', (e) => {
      const card = e.target.closest('.tilt-card');
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = '';
      }
    });
  }

  /* ---------------------------------------------------------------------
     HERO MOUSE PARALLAX (layered depth, desktop only)
  --------------------------------------------------------------------- */
  function initHeroMouseParallax() {
    if (isTouchDevice() || reduced) return;
    const hero = document.querySelector('.hero');
    const layer = document.querySelector('.hero-parallax-layer');
    if (!hero || !layer) return;

    let targetX = 0, targetY = 0, curX = 0, curY = 0;

    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    hero.addEventListener('mouseleave', () => { targetX = 0; targetY = 0; });

    function animate() {
      curX = window.ZorkaUtils.lerp(curX, targetX, 0.06);
      curY = window.ZorkaUtils.lerp(curY, targetY, 0.06);
      layer.style.transform = `translate3d(${curX * 18}px, ${curY * 14}px, 0)`;
      requestAnimationFrame(animate);
    }
    animate();
  }

  /* ---------------------------------------------------------------------
     CHEF SIGNATURE — "write-on" reveal via clip-path
  --------------------------------------------------------------------- */
  function initChefSignatureReveal() {
    const el = document.querySelector('.chef-signature');
    if (!el) return;

    if (!window.gsap || !window.ScrollTrigger) {
      el.style.clipPath = 'none';
      return;
    }

    window.gsap.to(el, {
      clipPath: 'inset(0 0% 0 0)',
      duration: 1.4,
      ease: 'power2.inOut',
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  }

  /* ---------------------------------------------------------------------
     BACK TO TOP
  --------------------------------------------------------------------- */
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    const onScroll = window.ZorkaUtils.throttle(() => {
      btn.classList.toggle('visible', window.scrollY > 600);
    }, 150);
    window.addEventListener('scroll', onScroll);

    btn.addEventListener('click', () => {
      if (window.ZorkaScroll && window.ZorkaScroll.lenis) {
        window.ZorkaScroll.lenis.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      }
    });
  }

  /* ---------------------------------------------------------------------
     SCROLL-SPY (IntersectionObserver) — highlights the active nav link
  --------------------------------------------------------------------- */
  function initScrollSpy() {
    const navLinks = qsa('.navbar-links a');
    if (!navLinks.length || !('IntersectionObserver' in window)) return;

    const idToLink = new Map();
    navLinks.forEach((link) => {
      const id = link.getAttribute('href');
      if (id && id.startsWith('#')) idToLink.set(id.slice(1), link);
    });

    const sections = [...idToLink.keys()]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((l) => l.classList.remove('active'));
        const link = idToLink.get(entry.target.id);
        if (link) link.classList.add('active');
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach((section) => observer.observe(section));
  }

  /* ---------------------------------------------------------------------
     BOOT SEQUENCE
  --------------------------------------------------------------------- */
  function boot() {
    splitHeroTitle();
    runPreloader().then(() => {
      animateHeroEntrance();
    });
    initSectionReveals();
    initParallaxFloats();
    initHeroMouseParallax();
    initChefSignatureReveal();
    initCustomCursor();
    initMagneticButtons();
    initRipple();
    initTiltDelegated();
    initBackToTop();
    initScrollSpy();
  }

  // Menu content is injected by menu.js on DOMContentLoaded; wait a tick so
  // reveal targets exist before ScrollTrigger scans the DOM.
  document.addEventListener('DOMContentLoaded', () => {
    requestAnimationFrame(boot);
  });

  window.ZorkaAnimation = { initSectionReveals, initRipple, initTiltDelegated };
})();
