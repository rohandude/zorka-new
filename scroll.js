/* ==========================================================================
   ZORKA — SMOOTH SCROLL (Lenis)
   Initializes Lenis for buttery smooth scrolling and syncs it with GSAP's
   ScrollTrigger so scroll-based animations stay perfectly in step.
   Respects prefers-reduced-motion by skipping Lenis entirely.
   ========================================================================== */

(function () {
  let lenis = null;

  function initLenis() {
    if (window.ZorkaUtils.prefersReducedMotion()) return null;
    if (typeof Lenis === 'undefined') return null;

    const instance = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    });

    function raf(time) {
      instance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Keep GSAP ScrollTrigger in sync with Lenis' virtual scroll position
    if (window.gsap && window.ScrollTrigger) {
      instance.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => { instance.raf(time * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    }

    return instance;
  }

  /** Smoothly scroll to an in-page anchor, accounting for the sticky header. */
  function scrollToTarget(target) {
    const headerOffset = 84;
    if (lenis) {
      lenis.scrollTo(target, { offset: -headerOffset });
    } else {
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  function initAnchorLinks() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      scrollToTarget(el);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    lenis = initLenis();
    initAnchorLinks();
    window.ZorkaScroll = { lenis, scrollToTarget };
  });
})();
