/* ==========================================================================
   ZORKA — UTILS
   Small, dependency-free helper functions shared across modules.
   ========================================================================== */

/**
 * Debounce: delays invoking fn until `wait` ms have elapsed since the
 * last call. Used to throttle expensive scroll/resize handlers.
 */
function debounce(fn, wait = 150) {
  let timeout;
  return function debounced(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn.apply(this, args), wait);
  };
}

/**
 * Throttle: ensures fn runs at most once per `limit` ms.
 */
function throttle(fn, limit = 100) {
  let inThrottle = false;
  return function throttled(...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/** Clamp a number between min and max. */
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/** Linear interpolation, used for smooth cursor/parallax following. */
function lerp(start, end, amount) {
  return start + (end - start) * amount;
}

/** Returns true if the user's OS/browser prefers reduced motion. */
function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Returns true on touch/coarse-pointer devices (phones, tablets). */
function isTouchDevice() {
  return window.matchMedia('(hover: none), (pointer: coarse)').matches;
}

/** Formats a number as INR-style currency, e.g. 349 -> "₹349". */
function formatPrice(value) {
  return `₹${value}`;
}

/** Simple query-selector-all to array helper. */
function qsa(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

/** Traps focus within a container (used for modals / mobile menu). */
function trapFocus(container) {
  const focusable = qsa(
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
    container
  );
  if (!focusable.length) return () => {};

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  function handleKeydown(e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  container.addEventListener('keydown', handleKeydown);
  return () => container.removeEventListener('keydown', handleKeydown);
}

/** Locks/unlocks body scroll (for modals & mobile nav). */
function lockScroll(lock) {
  document.body.classList.toggle('modal-open', lock);
}

// Expose to global scope for other non-module scripts
window.ZorkaUtils = {
  debounce,
  throttle,
  clamp,
  lerp,
  prefersReducedMotion,
  isTouchDevice,
  formatPrice,
  qsa,
  trapFocus,
  lockScroll,
};
