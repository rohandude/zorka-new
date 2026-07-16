/* ==========================================================================
   ZORKA — MENU / CONTENT RENDERING
   Renders categories, offers, signature dishes, combos, gallery,
   testimonials, FAQ, and Why ZORKA from js/data.js into the DOM, then wires
   up their interactions (sliders, filters, accordion). Runs before
   animation.js so ScrollTrigger has real elements to bind to.
   ========================================================================== */

(function () {
  const { qsa } = window.ZorkaUtils;
  const {
    categories, offers, signatureDishes, combos, menuItems,
    whyZorka, galleryImages, testimonials, faqs,
  } = window.ZorkaData;

  const star = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>';
  const stars = (n = 5) => star.repeat(Math.round(n));

  /* ---------------------------------------------------------------------
     CATEGORIES
  --------------------------------------------------------------------- */
  function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    if (!grid) return;
    grid.innerHTML = categories.map((cat) => `
      <button class="category-card tilt-card reveal-item" data-category="${cat.id}" aria-label="Browse ${cat.name}">
        <span class="category-icon"><i data-lucide="${cat.icon}"></i></span>
        <span class="category-name">${cat.name}</span>
      </button>
    `).join('');

    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.category-card');
      if (!card) return;
      const id = card.dataset.category;
      if (id === 'more') {
        window.ZorkaModal.openMenuExplorer('all');
      } else {
        window.ZorkaModal.openMenuExplorer(id);
      }
    });
  }

  /* ---------------------------------------------------------------------
     TODAY'S OFFERS
  --------------------------------------------------------------------- */
  function renderOffers() {
    const track = document.getElementById('offersTrack');
    if (!track) return;
    track.innerHTML = offers.map((offer, i) => `
      <div class="offer-card tilt-card reveal-item" data-offer-index="${i}">
        <span class="offer-badge">${offer.badge}</span>
        <div class="offer-image">
          <img src="${offer.image}" alt="${offer.title}" loading="lazy" width="400" height="320">
        </div>
        <div class="offer-body">
          <div class="offer-title">${offer.title}</div>
          <span class="offer-view">View Offer</span>
          <div class="offer-countdown">
            <span class="offer-countdown-icon"><i data-lucide="timer"></i></span>
            Ends in <span class="offer-countdown-value" data-countdown="${i}">--:--:--</span>
          </div>
        </div>
      </div>
    `).join('');

    const prev = document.getElementById('offersPrev');
    const next = document.getElementById('offersNext');
    const scrollAmount = 260;
    if (prev) prev.addEventListener('click', () => { track.scrollBy({ left: -scrollAmount, behavior: 'smooth' }); pauseAutoplay(20000); });
    if (next) next.addEventListener('click', () => { track.scrollBy({ left: scrollAmount, behavior: 'smooth' }); pauseAutoplay(20000); });

    initOffersCountdown();
    initOffersAutoplay(track);
  }

  // Visual-only countdown to midnight — resets daily, no backend needed
  function initOffersCountdown() {
    const targets = qsa('[data-countdown]');
    if (!targets.length) return;

    function update() {
      const now = new Date();
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      const diff = midnight - now;
      const h = String(Math.floor(diff / 3.6e6)).padStart(2, '0');
      const m = String(Math.floor((diff % 3.6e6) / 6e4)).padStart(2, '0');
      const s = String(Math.floor((diff % 6e4) / 1000)).padStart(2, '0');
      targets.forEach((el) => { el.textContent = `${h}:${m}:${s}`; });
    }
    update();
    setInterval(update, 1000);
  }

  // Auto-slide the offers track; pauses on hover/focus and respects
  // prefers-reduced-motion by never starting at all.
  let offersAutoplayTimer = null;
  function initOffersAutoplay(track) {
    if (window.ZorkaUtils.prefersReducedMotion()) return;
    clearInterval(offersAutoplayTimer);

    function tick() {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 4) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: 260, behavior: 'smooth' });
      }
    }

    offersAutoplayTimer = setInterval(tick, 4500);
    track.addEventListener('mouseenter', () => clearInterval(offersAutoplayTimer));
    track.addEventListener('mouseleave', () => { clearInterval(offersAutoplayTimer); offersAutoplayTimer = setInterval(tick, 4500); });
    track.addEventListener('focusin', () => clearInterval(offersAutoplayTimer));
    track.addEventListener('focusout', () => { clearInterval(offersAutoplayTimer); offersAutoplayTimer = setInterval(tick, 4500); });
  }

  function pauseAutoplay(ms) {
    clearInterval(offersAutoplayTimer);
    setTimeout(initAutoplayRestart, ms);
  }
  function initAutoplayRestart() {
    const track = document.getElementById('offersTrack');
    if (track && !window.ZorkaUtils.prefersReducedMotion()) initOffersAutoplay(track);
  }

  /* ---------------------------------------------------------------------
     SIGNATURE DISHES
  --------------------------------------------------------------------- */
  function renderDishes() {
    const grid = document.getElementById('dishesGrid');
    if (!grid) return;
    grid.innerHTML = signatureDishes.map((dish) => `
      <div class="dish-card reveal-item tilt-card" data-item-id="${dish.id}" data-item-source="dish">
        <div class="dish-image">
          <img src="${dish.image}" alt="${dish.name}" loading="lazy" width="400" height="400">
        </div>
        <div class="dish-body">
          <div class="dish-name">${dish.name}</div>
          <div class="dish-meta">
            <span class="dish-price">$${dish.price}</span>
            <span class="dish-rating">${star} ${dish.rating}</span>
          </div>
        </div>
      </div>
    `).join('');

    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.dish-card');
      if (!card) return;
      window.ZorkaModal.openFoodModal(card.dataset.itemId, 'dish');
    });
  }

  /* ---------------------------------------------------------------------
     COMBO MEALS
  --------------------------------------------------------------------- */
  function renderCombos() {
    const grid = document.getElementById('combosGrid');
    if (!grid) return;
    grid.innerHTML = combos.map((combo) => `
      <div class="combo-card tilt-card reveal-item" data-item-id="${combo.id}" data-item-source="combo">
        <div class="combo-image">
          <span class="combo-save">Save ${combo.save}</span>
          <img src="${combo.image}" alt="${combo.name}" loading="lazy" width="400" height="420">
        </div>
        <div class="combo-body">
          <div class="combo-name">${combo.name}</div>
          <div class="combo-price">$${combo.price}</div>
        </div>
      </div>
    `).join('');

    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.combo-card');
      if (!card) return;
      window.ZorkaModal.openFoodModal(card.dataset.itemId, 'combo');
    });
  }

  /* ---------------------------------------------------------------------
     WHY ZORKA (rendered as a checklist alongside the Chef card, per the
     reference layout — not a standalone 4-column section)
  --------------------------------------------------------------------- */
  function renderWhyZorka() {
    const list = document.getElementById('whyChecklist');
    if (!list) return;
    list.innerHTML = whyZorka.map((item) => `
      <li class="why-check-item reveal-item">
        <span class="why-check-icon"><i data-lucide="${item.icon}"></i></span>
        <span>${item.title}</span>
      </li>
    `).join('');
  }

  /* ---------------------------------------------------------------------
     GALLERY
  --------------------------------------------------------------------- */
  function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    const filterBar = document.getElementById('galleryFilters');
    if (!grid) return;

    const cats = ['all', ...new Set(galleryImages.map((g) => g.category))];
    if (filterBar) {
      filterBar.innerHTML = cats.map((c, i) => `
        <button class="gallery-filter-btn${i === 0 ? ' active' : ''}" data-filter="${c}">${c}</button>
      `).join('');
    }

    grid.innerHTML = galleryImages.map((img) => `
      <div class="gallery-item reveal-item" data-category="${img.category}">
        <img src="${img.src}" alt="${img.title}" loading="lazy" width="500" height="500">
        <div class="gallery-item-overlay">
          <span class="gallery-item-category">${img.category}</span>
          <span class="gallery-item-title">${img.title}</span>
        </div>
      </div>
    `).join('');

    // Filtering
    if (filterBar) {
      filterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('.gallery-filter-btn');
        if (!btn) return;
        qsa('.gallery-filter-btn', filterBar).forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        filterGallery(btn.dataset.filter);
      });
    }

    // Lightbox with prev/next navigation
    grid.addEventListener('click', (e) => {
      const item = e.target.closest('.gallery-item');
      if (!item) return;
      const visibleItems = qsa('.gallery-item', grid).filter((el) => el.style.display !== 'none');
      const index = visibleItems.indexOf(item);
      openLightbox(visibleItems, index);
    });
  }

  function filterGallery(category) {
    const items = qsa('.gallery-item');
    items.forEach((item, index) => {
      const match = category === 'all' || item.dataset.category === category;
      if (window.gsap) {
        window.gsap.to(item, {
          opacity: match ? 1 : 0,
          scale: match ? 1 : 0.9,
          duration: 0.35,
          delay: match ? index * 0.02 : 0,
          ease: 'power2.out',
          onStart: () => { if (match) item.style.display = 'block'; },
          onComplete: () => { if (!match) item.style.display = 'none'; },
        });
      } else {
        item.style.display = match ? 'block' : 'none';
      }
    });
  }

  function openLightbox(items, index) {
    let overlay = document.getElementById('lightboxOverlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'lightboxOverlay';
      overlay.className = 'lightbox-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Image viewer');
      overlay.innerHTML = `
        <button class="lightbox-nav lightbox-nav--prev" aria-label="Previous image"><i data-lucide="chevron-left"></i></button>
        <button class="lightbox-close" aria-label="Close image">&times;</button>
        <img alt="">
        <button class="lightbox-nav lightbox-nav--next" aria-label="Next image"><i data-lucide="chevron-right"></i></button>
      `;
      document.body.appendChild(overlay);
      if (window.lucide) window.lucide.createIcons();
    }

    let current = index;
    const previouslyFocused = document.activeElement;
    let releaseTrap = () => {};

    function show(i) {
      current = (i + items.length) % items.length;
      const img = items[current].querySelector('img');
      const target = overlay.querySelector('img');
      target.src = img.src;
      target.alt = img.alt;
    }

    show(current);
    overlay.classList.add('active');
    window.ZorkaUtils.lockScroll(true);
    releaseTrap = window.ZorkaUtils.trapFocus(overlay);
    overlay.querySelector('.lightbox-close').focus();

    function next() { show(current + 1); }
    function prevImg() { show(current - 1); }
    function close() {
      overlay.classList.remove('active');
      window.ZorkaUtils.lockScroll(false);
      document.removeEventListener('keydown', keyHandler);
      releaseTrap();
      if (previouslyFocused) previouslyFocused.focus();
    }
    function keyHandler(e) {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prevImg();
    }

    overlay.querySelector('.lightbox-nav--next').onclick = next;
    overlay.querySelector('.lightbox-nav--prev').onclick = prevImg;
    overlay.querySelector('.lightbox-close').onclick = close;
    overlay.onclick = (e) => { if (e.target === overlay) close(); };
    document.addEventListener('keydown', keyHandler);
  }

  /* ---------------------------------------------------------------------
     TESTIMONIALS (two marquee rows, opposite directions)
  --------------------------------------------------------------------- */
  function renderTestimonials() {
    const rowA = document.getElementById('testimonialsRowA');
    const rowB = document.getElementById('testimonialsRowB');
    if (!rowA || !rowB) return;

    const cardHtml = (t) => `
      <div class="testimonial-card tilt-card">
        <span class="testimonial-quote-mark">&ldquo;</span>
        <div class="testimonial-stars">${stars(t.rating)}</div>
        <p class="testimonial-text">${t.text}</p>
        <div class="testimonial-author">
          <img class="testimonial-avatar" src="${t.avatar}" alt="${t.name}" loading="lazy" width="88" height="88">
          <div>
            <div class="testimonial-name">${t.name}</div>
            <div class="testimonial-role">${t.role}</div>
          </div>
        </div>
      </div>
    `;

    const half = Math.ceil(testimonials.length / 2);
    const setA = testimonials.slice(0, half);
    const setB = testimonials.slice(half);

    // Duplicate each set so the marquee can loop seamlessly (translateX -50%)
    rowA.innerHTML = [...setA, ...setA].map(cardHtml).join('');
    rowB.innerHTML = [...setB, ...setB].map(cardHtml).join('');
  }

  /* ---------------------------------------------------------------------
     FAQ ACCORDION
  --------------------------------------------------------------------- */
  function renderFaq() {
    const list = document.getElementById('faqList');
    if (!list) return;
    list.innerHTML = faqs.map((faq, i) => `
      <div class="faq-item reveal-item" data-index="${i}">
        <button class="faq-question" aria-expanded="false">
          <span>${faq.question}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-answer">
          <p class="faq-answer-text">${faq.answer}</p>
        </div>
      </div>
    `).join('');

    list.addEventListener('click', (e) => {
      const question = e.target.closest('.faq-question');
      if (!question) return;
      const item = question.parentElement;
      const isActive = item.classList.contains('active');

      qsa('.faq-item', list).forEach((faq) => {
        faq.classList.remove('active');
        faq.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
        if (window.gsap) {
          window.gsap.from(item.querySelector('.faq-answer-text'), {
            y: 10, opacity: 0, duration: 0.4, ease: 'power2.out',
          });
        }
      }
    });
  }

  /* ---------------------------------------------------------------------
     MOBILE NAVIGATION
  --------------------------------------------------------------------- */
  function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('mobileMenu');
    if (!toggle || !menu) return;

    let releaseFocusTrap = () => {};

    function closeMenu() {
      toggle.classList.remove('active');
      menu.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      window.ZorkaUtils.lockScroll(false);
      releaseFocusTrap();
    }

    function openMenu() {
      toggle.classList.add('active');
      menu.classList.add('active');
      toggle.setAttribute('aria-expanded', 'true');
      window.ZorkaUtils.lockScroll(true);
      releaseFocusTrap = window.ZorkaUtils.trapFocus(menu);
    }

    toggle.addEventListener('click', () => {
      const isActive = menu.classList.contains('active');
      isActive ? closeMenu() : openMenu();
    });

    qsa('a', menu).forEach((link) => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('active')) closeMenu();
    });
  }

  /* ---------------------------------------------------------------------
     STICKY NAVBAR STATE
  --------------------------------------------------------------------- */
  function initNavbarScrollState() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    const onScroll = window.ZorkaUtils.throttle(() => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, 100);
    window.addEventListener('scroll', onScroll);
    onScroll();
  }

  /* ---------------------------------------------------------------------
     SCROLL PROGRESS BAR
  --------------------------------------------------------------------- */
  function initScrollProgress() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      bar.style.transform = `scaleX(${progress})`;
    };
    window.addEventListener('scroll', window.ZorkaUtils.throttle(update, 16));
    update();
  }

  /* ---------------------------------------------------------------------
     COUNTER ANIMATION (stats strip)
  --------------------------------------------------------------------- */
  function initCounters() {
    const counters = qsa('.stat-number[data-target]');
    if (!counters.length) return;

    if (window.gsap && window.ScrollTrigger) {
      counters.forEach((counter) => {
        const target = parseFloat(counter.dataset.target);
        const suffix = counter.dataset.suffix || '';
        window.gsap.fromTo(counter, { textContent: 0 }, {
          textContent: target,
          duration: 2,
          ease: 'power2.out',
          snap: { textContent: 1 },
          scrollTrigger: { trigger: counter, start: 'top 90%' },
          onUpdate: function onUpdate() {
            counter.textContent = Math.ceil(this.targets()[0].textContent) + suffix;
          },
        });
      });
    } else {
      counters.forEach((counter) => {
        counter.textContent = counter.dataset.target + (counter.dataset.suffix || '');
      });
    }
  }

  /* ---------------------------------------------------------------------
     NEWSLETTER + RESERVATION FORM (static-site friendly, no backend)
  --------------------------------------------------------------------- */
  function initForms() {
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
      reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const status = document.getElementById('reservationStatus');
        const submitBtn = reservationForm.querySelector('.form-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;

        // Static-site friendly: FormSubmit.co style POST could replace this.
        // Simulated success state so the demo works fully offline on GitHub Pages.
        setTimeout(() => {
          status.textContent = 'Thank you! Your reservation request has been received — we\u2019ll confirm shortly by phone or email.';
          status.className = 'form-status success';
          reservationForm.reset();
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }, 900);
      });
    }

    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = newsletterForm.querySelector('.footer-newsletter-btn');
        const original = btn.textContent;
        btn.textContent = 'Subscribed ✓';
        newsletterForm.querySelector('input').value = '';
        setTimeout(() => { btn.textContent = original; }, 2500);
      });
    }
  }

  /* ---------------------------------------------------------------------
     INIT
  --------------------------------------------------------------------- */
  function initMenuModule() {
    renderCategories();
    renderOffers();
    renderDishes();
    renderCombos();
    renderWhyZorka();
    renderGallery();
    renderTestimonials();
    renderFaq();
    initMobileNav();
    initNavbarScrollState();
    initScrollProgress();
    initCounters();
    initForms();

    // Render Lucide icons after DOM injection
    if (window.lucide) window.lucide.createIcons();
  }

  window.ZorkaMenu = { initMenuModule, filterGallery };
  document.addEventListener('DOMContentLoaded', initMenuModule);
})();
