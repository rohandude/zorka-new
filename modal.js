/* ==========================================================================
   ZORKA — MODAL SYSTEM
   Two overlays:
   1. Food Modal      — full nutrition/detail view for a single item.
   2. Menu Explorer    — full-screen category-filterable grid, opened from
                         category chips or "View Full Menu" / "View All
                         Combos" buttons. Clicking a card inside it opens
                         the Food Modal on top.
   Pure vanilla JS, no backend — everything runs from js/data.js.
   ========================================================================== */

(function () {
  const { qsa, trapFocus, lockScroll } = window.ZorkaUtils;
  const { menuItems, signatureDishes, combos, categories } = window.ZorkaData;

  const star = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>';

  /* ---------------------------------------------------------------------
     Build a flat, lookup-friendly item pool combining every data source
     that should be clickable into the food modal.
  --------------------------------------------------------------------- */
  function findItem(id, source) {
    if (source === 'dish') return signatureDishes.find((d) => d.id === id);
    if (source === 'combo') return combos.find((c) => c.id === id);
    return menuItems.find((m) => m.id === id);
  }

  let releaseFoodModalTrap = () => {};
  let releaseExplorerTrap = () => {};
  let lastFocusedElement = null;

  /* ---------------------------------------------------------------------
     FOOD MODAL
  --------------------------------------------------------------------- */
  function buildFoodModal() {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'foodModalOverlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'foodModalTitle');
    overlay.innerHTML = `
      <div class="modal-card">
        <button class="modal-close" aria-label="Close dialog">&times;</button>
        <div class="modal-image-wrap">
          <span class="modal-veg-badge"></span>
          <img src="" alt="">
          <span class="modal-chef-rec" hidden>&#9733; Chef Recommended</span>
        </div>
        <div class="modal-body">
          <div class="modal-category"></div>
          <h3 class="modal-title" id="foodModalTitle"></h3>
          <div class="modal-rating-row">
            <span class="stars"></span>
            <span class="rating-value"></span>
            <span>&middot;</span>
            <span class="popularity-inline"></span>
          </div>
          <p class="modal-desc"></p>
          <div class="modal-price-row">
            <span class="modal-price"></span>
            <span class="modal-prep-time"><i data-lucide="clock"></i><span class="prep-value"></span></span>
          </div>
          <div class="modal-nutrition">
            <div class="nutrition-box"><div class="nutrition-value cal-value"></div><div class="nutrition-label">Calories</div></div>
            <div class="nutrition-box"><div class="nutrition-value protein-value"></div><div class="nutrition-label">Protein</div></div>
            <div class="nutrition-box"><div class="nutrition-value carbs-value"></div><div class="nutrition-label">Carbs</div></div>
            <div class="nutrition-box"><div class="nutrition-value fat-value"></div><div class="nutrition-label">Fat</div></div>
          </div>
          <div class="modal-section-title">Ingredients</div>
          <div class="modal-ingredients"></div>
          <div class="modal-popularity">
            <div class="popularity-track"><div class="popularity-fill"></div></div>
            <div class="popularity-label"></div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    return overlay;
  }

  function populateFoodModal(overlay, item) {
    const category = categories.find((c) => c.id === item.category);
    overlay.querySelector('.modal-category').textContent = category ? category.name : (item.category || 'Special');
    overlay.querySelector('.modal-title').textContent = item.name;
    overlay.querySelector('.stars').innerHTML = star.repeat(Math.round(item.rating || 5));
    overlay.querySelector('.rating-value').textContent = (item.rating || 5).toFixed(1);
    overlay.querySelector('.popularity-inline').textContent = `${item.popularity || 80}% loved it`;
    overlay.querySelector('.modal-desc').textContent = item.description;
    overlay.querySelector('.modal-price').textContent = `$${item.price}`;
    overlay.querySelector('.prep-value').textContent = item.prepTime;
    overlay.querySelector('.cal-value').textContent = item.calories;
    overlay.querySelector('.protein-value').textContent = `${item.protein}g`;
    overlay.querySelector('.carbs-value').textContent = `${item.carbs}g`;
    overlay.querySelector('.fat-value').textContent = `${item.fat}g`;
    overlay.querySelector('.modal-ingredients').innerHTML = (item.ingredients || [])
      .map((ing) => `<span class="ingredient-chip">${ing}</span>`).join('');
    overlay.querySelector('.popularity-fill').style.width = `${item.popularity || 80}%`;
    overlay.querySelector('.popularity-label').textContent = `${item.popularity || 80}% Popularity`;

    const img = overlay.querySelector('.modal-image-wrap img');
    img.src = item.image;
    img.alt = item.name;

    const vegBadge = overlay.querySelector('.modal-veg-badge');
    vegBadge.className = `modal-veg-badge ${item.veg ? 'veg' : 'nonveg'}`;

    const chefRec = overlay.querySelector('.modal-chef-rec');
    chefRec.hidden = !item.chefRec;

    if (window.lucide) window.lucide.createIcons();
  }

  function openFoodModal(id, source) {
    let overlay = document.getElementById('foodModalOverlay');
    if (!overlay) overlay = buildFoodModal();

    const item = findItem(id, source);
    if (!item) return;

    populateFoodModal(overlay, item);

    lastFocusedElement = document.activeElement;
    overlay.classList.add('active');
    lockScroll(true);
    releaseFoodModalTrap = trapFocus(overlay);

    const closeBtn = overlay.querySelector('.modal-close');
    closeBtn.focus();

    function close() {
      overlay.classList.remove('active');
      lockScroll(!!document.getElementById('menuExplorerOverlay')?.classList.contains('active'));
      releaseFoodModalTrap();
      if (lastFocusedElement) lastFocusedElement.focus();
    }

    closeBtn.onclick = close;
    overlay.onclick = (e) => { if (e.target === overlay) close(); };
    overlay._escHandler && document.removeEventListener('keydown', overlay._escHandler);
    overlay._escHandler = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', overlay._escHandler);
  }

  /* ---------------------------------------------------------------------
     MENU EXPLORER (full-screen category browser)
  --------------------------------------------------------------------- */
  function buildExplorer() {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'menuExplorerOverlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'explorerModalTitle');
    overlay.innerHTML = `
      <div class="modal-card explorer-card">
        <button class="modal-close" aria-label="Close menu">&times;</button>
        <div class="explorer-inner">
          <h3 class="explorer-title" id="explorerModalTitle">Our Full Menu</h3>
          <div class="explorer-filters" id="explorerFilters" role="tablist" aria-label="Filter menu by category"></div>
          <div class="explorer-grid" id="explorerGrid"></div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    // Explorer-specific layout tweaks injected via a small stylesheet
    // (kept inline here since it's a one-off structural variant of .modal-card)
    const style = document.createElement('style');
    style.textContent = `
      .explorer-card { grid-template-columns: 1fr; max-width: 1080px; max-height: 86vh; }
      .explorer-inner { padding: var(--space-8); }
      .explorer-title { font-family: var(--font-display); font-size: 28px; margin-bottom: var(--space-6); }
      .explorer-filters { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-bottom: var(--space-8); }
      .explorer-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-5); }
      .menu-item-card { background: var(--bg-card); border: 1px solid var(--glass-border); border-radius: var(--radius-lg); overflow: hidden; cursor: pointer; transition: transform var(--transition-normal), border-color var(--transition-normal); }
      .menu-item-card:hover { transform: translateY(-6px); border-color: rgba(245,158,11,0.3); }
      .menu-item-image { aspect-ratio: 1/0.85; overflow: hidden; }
      .menu-item-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s var(--ease-premium); }
      .menu-item-card:hover .menu-item-image img { transform: scale(1.08); }
      .menu-item-body { padding: var(--space-4); }
      .menu-item-name { font-size: 14px; font-weight: 600; color: var(--text-primary); }
      .menu-item-row { display: flex; justify-content: space-between; align-items: center; margin-top: var(--space-2); }
      .menu-item-veg-tag { font-size: 12px; color: var(--text-muted); }
      .explorer-empty { color: var(--text-muted); grid-column: 1 / -1; }
      .menu-item-price { color: var(--accent-primary); font-weight: 700; font-family: var(--font-display); }
      @media (max-width: 767px) { .explorer-grid { grid-template-columns: repeat(2, 1fr); } }
      @media (max-width: 480px) { .explorer-grid { grid-template-columns: 1fr; } }
    `;
    document.head.appendChild(style);

    return overlay;
  }

  function renderExplorerGrid(grid, filter) {
    const items = filter === 'all' ? menuItems : menuItems.filter((m) => m.category === filter);
    if (!items.length) {
      grid.innerHTML = `<p class="explorer-empty">More dishes from this category are coming soon — ask your server for today's specials.</p>`;
      return;
    }
    grid.innerHTML = items.map((item) => `
      <div class="menu-item-card" data-item-id="${item.id}">
        <div class="menu-item-image"><img src="${item.image}" alt="${item.name}" loading="lazy" width="360" height="300"></div>
        <div class="menu-item-body">
          <div class="menu-item-name">${item.name}</div>
          <div class="menu-item-row">
            <span class="menu-item-price">$${item.price}</span>
            <span class="menu-item-veg-tag">${item.veg ? '🟢 Veg' : '🔴 Non-Veg'}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  function openMenuExplorer(initialFilter = 'all') {
    let overlay = document.getElementById('menuExplorerOverlay');
    if (!overlay) overlay = buildExplorer();

    const filterBar = overlay.querySelector('#explorerFilters');
    const grid = overlay.querySelector('#explorerGrid');

    const activeCats = ['all', ...new Set(menuItems.map((m) => m.category))];
    filterBar.innerHTML = activeCats.map((id) => {
      const cat = categories.find((c) => c.id === id);
      const label = id === 'all' ? 'All' : (cat ? cat.name : id);
      return `<button class="gallery-filter-btn${id === initialFilter ? ' active' : ''}" data-filter="${id}">${label}</button>`;
    }).join('');

    const validFilter = activeCats.includes(initialFilter) ? initialFilter : 'all';
    renderExplorerGrid(grid, validFilter);

    filterBar.onclick = (e) => {
      const btn = e.target.closest('.gallery-filter-btn');
      if (!btn) return;
      qsa('.gallery-filter-btn', filterBar).forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderExplorerGrid(grid, btn.dataset.filter);
    };

    grid.onclick = (e) => {
      const card = e.target.closest('.menu-item-card');
      if (!card) return;
      openFoodModal(card.dataset.itemId, 'menu');
    };

    lastFocusedElement = document.activeElement;
    overlay.classList.add('active');
    lockScroll(true);
    releaseExplorerTrap = trapFocus(overlay);
    overlay.querySelector('.modal-close').focus();

    function close() {
      overlay.classList.remove('active');
      lockScroll(false);
      releaseExplorerTrap();
      if (lastFocusedElement) lastFocusedElement.focus();
    }

    overlay.querySelector('.modal-close').onclick = close;
    overlay.onclick = (e) => { if (e.target === overlay) close(); };
    overlay._escHandler && document.removeEventListener('keydown', overlay._escHandler);
    overlay._escHandler = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', overlay._escHandler);

    if (window.lucide) window.lucide.createIcons();
  }

  /* ---------------------------------------------------------------------
     WIRE UP "View Full Menu" / "View All Combos" CTAs
  --------------------------------------------------------------------- */
  function initExplorerTriggers() {
    qsa('[data-open-menu]').forEach((btn) => {
      btn.addEventListener('click', () => openMenuExplorer(btn.dataset.openMenu || 'all'));
    });
  }

  document.addEventListener('DOMContentLoaded', initExplorerTriggers);

  window.ZorkaModal = { openFoodModal, openMenuExplorer };
})();
