/* ==========================================================================
   ZORKA — MAIN ENTRY POINT
   Loaded last (defer). Confirms JS is running (removes the .no-js fallback
   class), initializes Lucide icons for any static markup, and sets the
   current year in the footer.
   ========================================================================== */

(function () {
  // Remove the no-js fallback class so CSS-hidden reveal states can animate
  document.documentElement.classList.remove('no-js');

  document.addEventListener('DOMContentLoaded', () => {
    // Render any Lucide icons present in static (non-templated) markup
    if (window.lucide) {
      window.lucide.createIcons();
    }

    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });

  // Basic runtime safety net: if any module throws, keep the rest of the
  // page usable rather than surfacing a blank/broken layout.
  window.addEventListener('error', (e) => {
    console.error('[ZORKA]', e.message);
  });
})();
