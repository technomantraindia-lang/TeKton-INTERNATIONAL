/**
 * =========================================================================
 * 1. FILTER TAXONOMY DEFINITIONS
 * =========================================================================
 */
const FILTER_DIVISIONS = [
  { id: 'granite', label: 'Granite', short: 'Granite' },
  { id: 'marble', label: 'Marble', short: 'Marble' },
  { id: 'sandstone', label: 'Sandstone & limestone', short: 'Sandstone & limestone' },
  { id: 'tiles', label: 'Tiles', short: 'Tiles' },
  { id: 'building', label: 'Building material', short: 'Building material' },
  { id: 'monument', label: 'Monuments & handicrafts', short: 'Monuments' }
];

const FILTER_COLORS = [
  { id: 'whites', label: 'Whites & Ivories', swatch: '#ECE9E2' },
  { id: 'blacks', label: 'Blacks & Greys', swatch: '#1C1D1F' },
  { id: 'golds', label: 'Golds & Browns', swatch: '#C9A368' },
  { id: 'reds', label: 'Reds & Pinks', swatch: '#9E3B33' },
  { id: 'exotics', label: 'Greens & Exotics', swatch: '#3B594D' }
];

const FILTER_FINISHES = [
  { id: 'Polished', label: 'Polished (95+ Gloss)' },
  { id: 'Honed', label: 'Honed (Satin Matte)' },
  { id: 'Leather', label: 'Leather (Tactile)' },
  { id: 'Flamed', label: 'Flamed / Natural Cleft' },
  { id: 'Carved', label: 'Hand-Carved / Engraved' }
];

const FILTER_PATTERNS = [
  { id: 'bold-vein', label: 'Bold Veining' },
  { id: 'cloud-vein', label: 'Cloud & Wave' },
  { id: 'crystalline', label: 'Crystalline' },
  { id: 'fine-grain', label: 'Fine Grain' },
  { id: 'galaxy-sparkle', label: 'Starlight Sparkle' },
  { id: 'sculpted', label: 'Architectural / Sculpted' }
];

const FILTER_APPLICATIONS = [
  { id: 'Flooring & Cladding', label: 'Flooring & Wall Cladding' },
  { id: 'Kitchen & Vanities', label: 'Kitchen Islands & Vanities' },
  { id: 'Memorials & Headstones', label: 'Memorials & Headstones' },
  { id: 'Outdoor & Paving', label: 'Outdoor Patios & Paving' },
  { id: 'Art & Heritage Decor', label: 'Art & Heritage Decor' }
];

/**
 * =========================================================================
 * 2. ALL 48 GRANITE & MARBLE VARIETIES (FROM TEKTON PDF PAGES 4–15)
 * =========================================================================
 */

/**
 * =========================================================================
 * 3. ARCHITECTURAL DIVISIONS: MEMORIALS, SANDSTONES & PAVERS, HANDICRAFTS
 * =========================================================================
 */

/**
 * =========================================================================
 * 3B. TEKTON MARBLES COLLECTION (33 VARIETIES)
 * =========================================================================
 */

// Build unified product array with unique IDs and metadata
const ALL_PRODUCTS = [
  ...SLAB_STONES.map((s, i) => ({
    id: `slab-${i + 1}`,
    order: i + 1,
    name: s.name,
    division: 'granite',
    divisionLabel: 'Granite',
    color: s.color,
    colorLabel: FILTER_COLORS.find(c => c.id === s.color)?.label || 'Natural Stone',
    pattern: s.pattern,
    finishes: s.finishes,
    apps: s.apps,
    dims: '18 / 20 / 30mm • 280×160cm+ Slabs',
    image: typeof getTektonSwatchSrc === 'function'
      ? getTektonSwatchSrc(s.name)
      : null,
    base: s.base,
    accent1: s.accent1,
    accent2: s.accent2,
    desc: s.desc
  })),
  ...MARBLE_STONES.map((m, i) => ({
    id: `marble-${i + 1}`,
    order: SLAB_STONES.length + i + 1,
    name: m.name,
    division: 'marble',
    divisionLabel: 'Marble',
    color: m.color,
    colorLabel: FILTER_COLORS.find(c => c.id === m.color)?.label || 'Natural Marble',
    pattern: m.pattern,
    finishes: ['Polished', 'Honed', 'Leather'],
    apps: ['Flooring & Cladding', 'Kitchen & Vanities', 'Art & Heritage Decor'],
    dims: '18 / 20mm • Bookmatched Slabs & Tiles',
    image: `assets/marble/marble-${String(i + 1).padStart(2, '0')}.webp`,
    base: '#EAE8E4',
    accent1: '#A88958',
    accent2: '#5E5A54',
    desc: m.desc
  })),
  ...ARCHITECTURAL_PRODUCTS.map((p, i) => ({
    id: `arch-${i + 1}`,
    order: SLAB_STONES.length + MARBLE_STONES.length + i + 1,
    name: p.name,
    division: p.division,
    divisionLabel: FILTER_DIVISIONS.find(d => d.id === p.division)?.label || 'Architectural Stone',
    color: p.color,
    colorLabel: FILTER_COLORS.find(c => c.id === p.color)?.label || 'Natural Stone',
    pattern: p.pattern,
    finishes: p.finishes,
    apps: p.apps,
    dims: p.dims,
    image: p.image,
    base: p.base,
    accent1: p.accent1,
    accent2: p.accent2,
    desc: p.desc
  }))
];

/**
 * =========================================================================
 * 4. PROCEDURAL MINERAL TEXTURE BUILDER
 * =========================================================================
 */
function buildTextureCSS(item) {
  const { base, accent1, accent2, pattern } = item;
  if (pattern === 'galaxy-sparkle') {
    return `
      radial-gradient(circle at 16% 24%, ${accent2} 0.9px, transparent 2.2px),
      radial-gradient(circle at 64% 18%, ${accent1} 1px, transparent 2.4px),
      radial-gradient(circle at 82% 68%, ${accent2} 0.8px, transparent 2px),
      radial-gradient(circle at 38% 76%, ${accent1} 1.1px, transparent 2.5px),
      radial-gradient(circle at 52% 48%, ${accent2} 0.7px, transparent 1.8px),
      linear-gradient(135deg, #171718 0%, ${base} 50%, #1B1917 100%)
    `;
  }
  if (pattern === 'bold-vein') {
    return `
      repeating-linear-gradient(122deg, transparent 0px, transparent 18px, ${accent1}55 20px, transparent 24px, transparent 42px, ${accent2}44 44px, transparent 49px),
      radial-gradient(ellipse at 25% 30%, ${accent1}40 0%, transparent 58%),
      linear-gradient(135deg, ${base} 0%, ${accent1}33 50%, ${base} 100%)
    `;
  }
  if (pattern === 'cloud-vein') {
    return `
      radial-gradient(ellipse 90% 45% at 20% 25%, ${accent1}66 0%, transparent 65%),
      radial-gradient(ellipse 75% 50% at 80% 75%, ${accent2}55 0%, transparent 65%),
      repeating-linear-gradient(142deg, transparent 0px, transparent 22px, ${accent1}30 26px, transparent 34px),
      linear-gradient(155deg, ${base} 0%, ${accent1}26 52%, ${base} 100%)
    `;
  }
  if (pattern === 'crystalline') {
    return `
      radial-gradient(circle at 20% 30%, ${accent1}88 1.5px, transparent 4px),
      radial-gradient(circle at 70% 22%, ${accent2}88 2px, transparent 5px),
      radial-gradient(circle at 45% 65%, ${accent1}77 1.8px, transparent 4.5px),
      linear-gradient(135deg, ${base} 0%, ${accent1}30 48%, ${accent2}28 100%)
    `;
  }
  return `
    radial-gradient(circle at 25% 25%, ${accent1}88 1px, transparent 2.8px),
    radial-gradient(circle at 75% 75%, ${accent2}88 1px, transparent 2.8px),
    linear-gradient(135deg, ${base} 0%, ${accent1}22 50%, ${base} 100%)
  `;
}

function getTextureSizeCSS(pattern) {
  if (pattern === 'galaxy-sparkle') return '56px 56px, 74px 74px, 48px 48px, 66px 66px, 84px 84px, 100% 100%';
  if (pattern === 'crystalline') return '22px 22px, 28px 28px, 19px 19px, 100% 100%';
  if (pattern === 'fine-grain') return '14px 14px, 18px 18px, 100% 100%';
  return '100% 100%';
}

/**
 * =========================================================================
 * 5. TOAST NOTIFICATION HELPER
 * =========================================================================
 */
let toastTimeout = null;
function showToast(title, message) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-message').textContent = message;
  toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
  }, 3800);
}

/**
 * =========================================================================
 * 6. APPLICATION STATE & CATALOG ENGINE
 * =========================================================================
 */
function loadSampleTrayFromStorage() {
  try {
    const raw = localStorage.getItem('tekton_sample_box');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return new Set(parsed.map(item => (typeof item === 'string' ? item : item.name)).filter(Boolean));
      }
    }
  } catch (e) {}
  return new Set(['Black Galaxy', 'Viscont White']);
}

function saveSampleTrayToStorage(traySet) {
  try {
    const raw = localStorage.getItem('tekton_sample_box');
    const prev = raw ? JSON.parse(raw) : [];
    const prevMap = new Map(
      (Array.isArray(prev) ? prev : []).map(item =>
        typeof item === 'string' ? [item, { name: item, finish: 'Polished', size: '100×100mm Swatch' }] : [item.name, item]
      )
    );
    const next = Array.from(traySet).map(name => prevMap.get(name) || { name, finish: 'Polished', size: '100×100mm Swatch' });
    localStorage.setItem('tekton_sample_box', JSON.stringify(next));
  } catch (e) {}
}

const state = {
  search: '',
  // products.html?line=tiles opens with that line selected
  divisions: new Set(FILTER_DIVISIONS.map(d => d.id).filter(id => id === new URLSearchParams(location.search).get('line'))),
  colors: new Set(),
  finishes: new Set(),
  patterns: new Set(),
  apps: new Set(),
  sort: 'featured',
  gridCols: 3,
  sampleTray: loadSampleTrayFromStorage()
};

document.addEventListener('DOMContentLoaded', () => {
  try {
    initNavigation();
    initScrollProgress();
    initScrollReveal();
    renderQuickDivisionPills();
    renderFilterSidebars();
    bindToolbarEvents();
    updateCatalogView();
    renderSampleTray();
    initInquiryForm();
    document.getElementById('footer-year').textContent = new Date().getFullYear();
  } catch (err) {
    console.error('Tekton Products Catalog initialization error:', err);
  }
});

/* --- Sticky Header & Mobile Nav Drawer --- */
function initNavigation() {
  const header = document.getElementById('site-header');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  menuBtn.addEventListener('click', () => {
    const isHidden = drawer.classList.toggle('hidden');
    iconOpen.classList.toggle('hidden', !isHidden);
    iconClose.classList.toggle('hidden', isHidden);
    menuBtn.setAttribute('aria-expanded', String(!isHidden));
  });

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.add('hidden');
      iconOpen.classList.remove('hidden');
      iconClose.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.getElementById('header-tray-btn')?.addEventListener('click', () => {
    window.location.href = 'sample-box.html';
  });
}

function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  }, { passive: true });
}

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  els.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add('is-visible');
    } else {
      obs.observe(el);
    }
  });
}

/* --- Quick Top Division Pills --- */
function renderQuickDivisionPills() {
  const wrap = document.getElementById('quick-division-pills');
  const allSelected = state.divisions.size === 0;

  const pills = [
    { id: 'all', label: `All Products (${ALL_PRODUCTS.length})`, active: allSelected },
    ...FILTER_DIVISIONS.map(d => ({
      id: d.id,
      label: `${d.short} (${ALL_PRODUCTS.filter(p => p.division === d.id).length})`,
      active: state.divisions.size === 1 && state.divisions.has(d.id)
    }))
  ];

  wrap.innerHTML = pills.map(p => `
    <button
      type="button"
      data-quick-div="${p.id}"
      class="px-3.5 py-2 rounded-full text-xs font-medium transition-all ${
        p.active
          ? 'bg-charcoal text-alabaster shadow-sm'
          : 'bg-white text-stonegrey hairline-all hover:border-bronze hover:text-charcoal'
      }"
    >
      ${p.label}
    </button>
  `).join('');

  wrap.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.quickDiv;
      state.divisions.clear();
      if (val !== 'all') state.divisions.add(val);
      syncFilterInputs();
      updateCatalogView();
    });
  });
}

/* --- Build Left Filter Sidebar HTML (Shared between Desktop & Mobile Drawer) --- */
function buildFilterHTML(prefix) {
  const divisionCheckboxes = FILTER_DIVISIONS.map(d => {
    const count = ALL_PRODUCTS.filter(p => p.division === d.id).length;
    return `
      <label class="flex items-center justify-between gap-2 py-1.5 cursor-pointer group">
        <span class="flex items-center gap-2.5 text-xs sm:text-[13px] text-charcoal group-hover:text-bronze transition-colors">
          <input type="checkbox" class="arch-checkbox filter-input" data-group="divisions" value="${d.id}" ${state.divisions.has(d.id) ? 'checked' : ''} />
          <span>${d.label}</span>
        </span>
        <span class="text-[11px] font-medium text-stonegrey">${count}</span>
      </label>
    `;
  }).join('');

  const colorSwatches = FILTER_COLORS.map(c => {
    const count = ALL_PRODUCTS.filter(p => p.color === c.id).length;
    const checked = state.colors.has(c.id);
    return `
      <label class="flex items-center justify-between gap-2 py-1.5 cursor-pointer group">
        <span class="flex items-center gap-2.5 text-xs sm:text-[13px] text-charcoal group-hover:text-bronze transition-colors">
          <input type="checkbox" class="arch-checkbox filter-input" data-group="colors" value="${c.id}" ${checked ? 'checked' : ''} />
          <span class="w-3.5 h-3.5 rounded-full hairline-all shrink-0" style="background-color: ${c.swatch};"></span>
          <span>${c.label}</span>
        </span>
        <span class="text-[11px] font-medium text-stonegrey">${count}</span>
      </label>
    `;
  }).join('');

  const finishCheckboxes = FILTER_FINISHES.map(f => `
    <label class="flex items-center gap-2.5 py-1.5 cursor-pointer group text-xs sm:text-[13px] text-charcoal hover:text-bronze transition-colors">
      <input type="checkbox" class="arch-checkbox filter-input" data-group="finishes" value="${f.id}" ${state.finishes.has(f.id) ? 'checked' : ''} />
      <span>${f.label}</span>
    </label>
  `).join('');

  const patternPills = FILTER_PATTERNS.map(pt => {
    const active = state.patterns.has(pt.id);
    return `
      <button
        type="button"
        class="pattern-filter-btn px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
          active
            ? 'bg-charcoal text-alabaster'
            : 'bg-alabaster text-stonegrey hairline-all hover:border-bronze hover:text-charcoal'
        }"
        data-pattern="${pt.id}"
      >
        ${pt.label}
      </button>
    `;
  }).join('');

  const appCheckboxes = FILTER_APPLICATIONS.map(ap => `
    <label class="flex items-center gap-2.5 py-1.5 cursor-pointer group text-xs sm:text-[13px] text-charcoal hover:text-bronze transition-colors">
      <input type="checkbox" class="arch-checkbox filter-input" data-group="apps" value="${ap.id}" ${state.apps.has(ap.id) ? 'checked' : ''} />
      <span>${ap.label}</span>
    </label>
  `).join('');

  return `
    <!-- Header & Reset -->
    <div class="flex items-center justify-between pb-3 hairline-b">
      <span class="text-xs font-bold uppercase tracking-[0.22em] text-charcoal">Filter Products</span>
      <button type="button" class="sidebar-reset-btn text-[11px] font-semibold text-bronze hover:text-charcoal transition-colors">
        Reset All
      </button>
    </div>

    <!-- 1. Search Input -->
    <div>
      <label for="${prefix}-search-input" class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-2">Search Catalog</label>
      <div class="relative">
        <svg class="w-3.5 h-3.5 text-stonegrey absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>
        <input
          id="${prefix}-search-input"
          type="search"
          value="${state.search}"
          placeholder="Black Galaxy, Pavers..."
          class="sidebar-search-input w-full pl-9 pr-3 py-2.5 rounded-xl bg-alabaster hairline-all text-xs text-charcoal placeholder:text-stonegrey/70 focus:outline-none focus:border-bronze"
        />
      </div>
    </div>

    <!-- 2. Product Division -->
    <div class="pt-4 hairline-t">
      <span class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-2">Product Division</span>
      <div class="space-y-0.5">${divisionCheckboxes}</div>
    </div>

    <!-- 3. Color Palette -->
    <div class="pt-4 hairline-t">
      <span class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-2">Color Palette</span>
      <div class="space-y-0.5">${colorSwatches}</div>
    </div>

    <!-- 4. Surface Finish -->
    <div class="pt-4 hairline-t">
      <span class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-2">Surface Finish</span>
      <div class="space-y-0.5">${finishCheckboxes}</div>
    </div>

    <!-- 5. Mineral & Design Pattern -->
    <div class="pt-4 hairline-t">
      <span class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-2.5">Pattern &amp; Structure</span>
      <div class="flex flex-wrap gap-1.5">${patternPills}</div>
    </div>

    <!-- 6. Spatial Application -->
    <div class="pt-4 hairline-t">
      <span class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-2">Application</span>
      <div class="space-y-0.5">${appCheckboxes}</div>
    </div>
  `;
}

function renderFilterSidebars() {
  const desktopBox = document.getElementById('desktop-filter-container');
  const mobileBox = document.getElementById('mobile-filter-container');

  desktopBox.innerHTML = buildFilterHTML('desk');
  mobileBox.innerHTML = buildFilterHTML('mob');

  bindFilterContainerEvents(desktopBox);
  bindFilterContainerEvents(mobileBox);
}

function bindFilterContainerEvents(container) {
  container.querySelectorAll('.sidebar-search-input').forEach(inp => {
    inp.addEventListener('input', (e) => {
      state.search = e.target.value;
      document.querySelectorAll('.sidebar-search-input').forEach(other => {
        if (other !== e.target) other.value = state.search;
      });
      updateCatalogView();
    });
  });

  container.querySelectorAll('.filter-input').forEach(chk => {
    chk.addEventListener('change', (e) => {
      const group = e.target.dataset.group;
      const val = e.target.value;
      if (e.target.checked) {
        state[group].add(val);
      } else {
        state[group].delete(val);
      }
      syncFilterInputs();
      updateCatalogView();
    });
  });

  container.querySelectorAll('.pattern-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const pt = btn.dataset.pattern;
      if (state.patterns.has(pt)) {
        state.patterns.delete(pt);
      } else {
        state.patterns.add(pt);
      }
      syncFilterInputs();
      updateCatalogView();
    });
  });

  container.querySelectorAll('.sidebar-reset-btn').forEach(btn => {
    btn.addEventListener('click', resetAllFilters);
  });
}

function syncFilterInputs() {
  document.querySelectorAll('.sidebar-search-input').forEach(inp => {
    if (inp.value !== state.search) inp.value = state.search;
  });
  document.querySelectorAll('.filter-input').forEach(chk => {
    chk.checked = state[chk.dataset.group].has(chk.value);
  });
  document.querySelectorAll('.pattern-filter-btn').forEach(btn => {
    const active = state.patterns.has(btn.dataset.pattern);
    btn.classList.toggle('bg-charcoal', active);
    btn.classList.toggle('text-alabaster', active);
    btn.classList.toggle('bg-alabaster', !active);
    btn.classList.toggle('text-stonegrey', !active);
    btn.classList.toggle('hairline-all', !active);
  });
  renderQuickDivisionPills();
}

function resetAllFilters() {
  state.search = '';
  state.divisions.clear();
  state.colors.clear();
  state.finishes.clear();
  state.patterns.clear();
  state.apps.clear();
  syncFilterInputs();
  updateCatalogView();
}

/* --- Toolbar, Mobile Filter Drawer & Grid Density Controls --- */
function bindToolbarEvents() {
  const mobileModal = document.getElementById('mobile-filter-modal');
  document.getElementById('open-mobile-filters').addEventListener('click', () => {
    mobileModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  });
  const closeMobile = () => {
    mobileModal.classList.add('hidden');
    document.body.style.overflow = '';
  };
  document.getElementById('close-mobile-filters').addEventListener('click', closeMobile);
  document.getElementById('mobile-filter-backdrop').addEventListener('click', closeMobile);
  document.getElementById('mobile-drawer-apply').addEventListener('click', closeMobile);
  document.getElementById('mobile-drawer-clear').addEventListener('click', resetAllFilters);

  document.getElementById('toolbar-clear-btn').addEventListener('click', resetAllFilters);
  document.getElementById('empty-reset-btn').addEventListener('click', resetAllFilters);

  const deskSort = document.getElementById('desktop-sort-select');
  const mobSort = document.getElementById('mobile-sort-select');
  deskSort.addEventListener('change', (e) => {
    state.sort = e.target.value;
    mobSort.value = state.sort;
    updateCatalogView();
  });
  mobSort.addEventListener('change', (e) => {
    state.sort = e.target.value;
    deskSort.value = state.sort;
    updateCatalogView();
  });

  const colBtns = Array.from(document.querySelectorAll('.grid-col-btn'));
  const grid = document.getElementById('products-grid');
  colBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      state.gridCols = parseInt(btn.dataset.cols, 10);
      colBtns.forEach(b => {
        const active = parseInt(b.dataset.cols, 10) === state.gridCols;
        b.classList.toggle('bg-charcoal', active);
        b.classList.toggle('text-alabaster', active);
        b.classList.toggle('text-stonegrey', !active);
      });
      if (state.gridCols === 4) {
        grid.classList.remove('xl:grid-cols-3');
        grid.classList.add('xl:grid-cols-4');
      } else {
        grid.classList.remove('xl:grid-cols-4');
        grid.classList.add('xl:grid-cols-3');
      }
    });
  });
}

/* --- Filter, Sort & Render All Matching Products --- */
function updateCatalogView() {
  const q = state.search.trim().toLowerCase();

  let filtered = ALL_PRODUCTS.filter(item => {
    if (state.divisions.size > 0 && !state.divisions.has(item.division)) return false;
    if (state.colors.size > 0 && !state.colors.has(item.color)) return false;
    if (state.finishes.size > 0 && !item.finishes.some(f => state.finishes.has(f))) return false;
    if (state.patterns.size > 0 && !state.patterns.has(item.pattern)) return false;
    if (state.apps.size > 0 && !item.apps.some(a => state.apps.has(a))) return false;
    if (q) {
      const hay = `${item.name} ${item.divisionLabel} ${item.colorLabel} ${item.desc} ${item.apps.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  // Apply Sort
  if (state.sort === 'az') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (state.sort === 'za') {
    filtered.sort((a, b) => b.name.localeCompare(a.name));
  } else if (state.sort === 'division') {
    filtered.sort((a, b) => a.division.localeCompare(b.division) || a.order - b.order);
  } else {
    filtered.sort((a, b) => a.order - b.order);
  }

  // Update Counts & Active Filter Chips
  const total = ALL_PRODUCTS.length;
  const countText = filtered.length === total
    ? `Showing all ${total} products`
    : `Showing ${filtered.length} of ${total} products`;
  document.getElementById('desktop-product-count').textContent = countText;
  document.getElementById('mobile-product-count').textContent = `${filtered.length} / ${total}`;

  renderActiveChips();

  const grid = document.getElementById('products-grid');
  const emptyState = document.getElementById('products-empty-state');

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  grid.innerHTML = filtered.map(item => {
    const bgCSS = buildTextureCSS(item).replace(/\s+/g, ' ').trim();
    const bgSize = getTextureSizeCSS(item.pattern);
    const inTray = state.sampleTray.has(item.name);
    const photoHTML = item.image
      ? `<img src="${item.image}" alt="${item.name}" loading="lazy" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" onerror="this.style.display='none'" />`
      : '';
    const finishTags = item.finishes.slice(0, 3)
      .map(f => `<span class="px-2 py-0.5 rounded-md bg-alabaster text-[10px] font-medium text-stonegrey hairline-all">${f}</span>`)
      .join('');

    return `
      <article class="product-card-item group bg-white rounded-2xl p-3 hairline-all shadow-sm hover:shadow-xl hover:shadow-charcoal/8 hover:border-bronze/45 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
        <div>
          <!-- Visual / Procedural Stone Swatch -->
          <div
            data-inspect-id="${item.id}"
            role="button"
            tabindex="0"
            aria-label="Inspect ${item.name}"
            class="inspect-trigger stone-swatch-surface finish-polished w-full aspect-square rounded-xl mb-3.5 shadow-inner cursor-pointer relative overflow-hidden"
            style="background: ${bgCSS}; background-size: ${bgSize};"
          >
            ${photoHTML}
            <span class="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-full bg-alabaster/92 backdrop-blur-sm text-[9px] font-semibold uppercase tracking-[0.16em] text-charcoal shadow-sm">
              ${item.division === 'granite' ? item.colorLabel : item.divisionLabel}
            </span>
            <span class="absolute bottom-2.5 right-2.5 z-10 px-2.5 py-1 rounded-full bg-charcoal/85 text-alabaster text-[10px] font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
              Inspect
            </span>
          </div>

          <!-- Title & Description -->
          <div class="px-1">
            <h3
              data-inspect-id="${item.id}"
              class="inspect-trigger font-serif text-xl sm:text-[22px] font-semibold text-charcoal leading-snug group-hover:text-bronze transition-colors cursor-pointer"
            >
              ${item.name}
            </h3>
            <p class="text-xs text-stonegrey leading-relaxed mt-1.5 line-clamp-2">
              ${item.desc}
            </p>
            <div class="flex flex-wrap gap-1.5 mt-3">
              ${finishTags}
            </div>
          </div>
        </div>

        <!-- Card Action Footer -->
        <div class="pt-3 mt-4 px-1 hairline-t flex items-center justify-between gap-2">
          <button
            type="button"
            data-inspect-id="${item.id}"
            class="inspect-trigger text-xs font-semibold text-charcoal hover:text-bronze transition-colors"
          >
            Details &rarr;
          </button>
          <button
            type="button"
            data-sample-name="${item.name}"
            class="sample-toggle-btn px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wide transition-all ${
              inTray
                ? 'bg-tektonTeal text-white'
                : 'bg-travertine text-charcoal hover:bg-charcoal hover:text-alabaster'
            }"
          >
            ${inTray ? '✓ In Sample Box' : '+ Sample'}
          </button>
        </div>
      </article>
    `;
  }).join('');

  // Bind Inspect & Sample Box Events
  grid.querySelectorAll('.inspect-trigger').forEach(el => {
    el.addEventListener('click', () => {
      const found = ALL_PRODUCTS.find(p => p.id === el.dataset.inspectId);
      if (found) openProductModal(found);
    });
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const found = ALL_PRODUCTS.find(p => p.id === el.dataset.inspectId);
        if (found) openProductModal(found);
      }
    });
  });

  grid.querySelectorAll('.sample-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      toggleSampleItem(btn.dataset.sampleName);
    });
  });
}

function renderActiveChips() {
  const chipsWrap = document.getElementById('active-filter-chips');
  const clearBtn = document.getElementById('toolbar-clear-btn');
  const mobBadge = document.getElementById('mobile-active-filter-badge');

  const chips = [];
  if (state.search.trim()) chips.push({ type: 'search', val: state.search.trim(), label: `Search: "${state.search.trim()}"` });
  state.divisions.forEach(v => chips.push({ type: 'divisions', val: v, label: FILTER_DIVISIONS.find(d => d.id === v)?.short || v }));
  state.colors.forEach(v => chips.push({ type: 'colors', val: v, label: FILTER_COLORS.find(c => c.id === v)?.label || v }));
  state.finishes.forEach(v => chips.push({ type: 'finishes', val: v, label: v }));
  state.patterns.forEach(v => chips.push({ type: 'patterns', val: v, label: FILTER_PATTERNS.find(p => p.id === v)?.label || v }));
  state.apps.forEach(v => chips.push({ type: 'apps', val: v, label: v }));

  if (chips.length === 0) {
    chipsWrap.classList.add('hidden');
    chipsWrap.classList.remove('flex');
    clearBtn.classList.add('hidden');
    mobBadge.classList.add('hidden');
    return;
  }

  chipsWrap.classList.remove('hidden');
  chipsWrap.classList.add('flex');
  clearBtn.classList.remove('hidden');
  mobBadge.textContent = String(chips.length);
  mobBadge.classList.remove('hidden');

  chipsWrap.innerHTML = chips.map(ch => `
    <button
      type="button"
      data-chip-type="${ch.type}"
      data-chip-val="${ch.val}"
      class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-travertine text-xs font-medium text-charcoal hover:bg-charcoal hover:text-alabaster transition-colors"
    >
      <span>${ch.label}</span>
      <span aria-hidden="true">&times;</span>
    </button>
  `).join('');

  chipsWrap.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = btn.dataset.chipType;
      const v = btn.dataset.chipVal;
      if (t === 'search') state.search = '';
      else state[t].delete(v);
      syncFilterInputs();
      updateCatalogView();
    });
  });
}

/* --- Sample Box Tray Management --- */
function toggleSampleItem(name) {
  if (state.sampleTray.has(name)) {
    state.sampleTray.delete(name);
    showToast('Removed from Sample Box', `${name} removed from your sample selection.`);
  } else {
    state.sampleTray.add(name);
    showToast('Added to Sample Box', `${name} added to your sample & quote tray.`);
  }
  saveSampleTrayToStorage(state.sampleTray);
  renderSampleTray();
  updateCatalogView();
}

function renderSampleTray() {
  const items = Array.from(state.sampleTray);
  document.getElementById('header-tray-count').textContent = String(items.length);
  document.getElementById('tray-inline-count').textContent = String(items.length);

  const listEl = document.getElementById('tray-items-list');
  const formInput = document.getElementById('cat-selected-products');

  if (items.length === 0) {
    listEl.innerHTML = `<span class="text-xs text-stonegrey italic">No stones added yet — click “+ Sample” on any product card.</span>`;
    if (formInput) formInput.value = '';
    return;
  }

  listEl.innerHTML = items.map(name => `
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-travertine text-xs font-medium text-charcoal">
      <span>${name}</span>
      <button type="button" data-remove-sample="${name}" class="text-stonegrey hover:text-charcoal font-bold" aria-label="Remove ${name}">&times;</button>
    </span>
  `).join('');

  listEl.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => toggleSampleItem(btn.dataset.removeSample));
  });

  if (formInput) formInput.value = items.join(', ');
}

/* --- Product & Slab Inspection Modal --- */
function openProductModal(item) {
  const modal = document.getElementById('product-modal');
  const visualBox = document.getElementById('modal-visual-box');
  const photoImg = document.getElementById('modal-photo-img');
  const finishControls = document.getElementById('modal-finish-controls');
  const finishLabel = document.getElementById('modal-finish-label');
  const finBtns = Array.from(document.querySelectorAll('.modal-fin-btn'));

  const bgCSS = buildTextureCSS(item).replace(/\s+/g, ' ').trim();
  const bgSize = getTextureSizeCSS(item.pattern);
  visualBox.style.background = bgCSS;
  visualBox.style.backgroundSize = bgSize;

  if (item.image) {
    photoImg.src = item.image;
    photoImg.alt = item.name;
    photoImg.classList.remove('hidden');
    photoImg.onerror = () => photoImg.classList.add('hidden');
    finishControls.classList.add('hidden');
    finishLabel.textContent = item.finishes.join(' / ');
  } else {
    photoImg.classList.add('hidden');
    finishControls.classList.remove('hidden');
    finishLabel.textContent = 'Polished';
  }

  document.getElementById('modal-division-badge').textContent = item.divisionLabel;
  document.getElementById('modal-product-title').textContent = item.name;
  document.getElementById('modal-product-desc').textContent = item.desc;
  document.getElementById('modal-color-label').textContent = item.colorLabel;
  document.getElementById('modal-dims-label').textContent = item.dims;
  document.getElementById('modal-uses-list').innerHTML = item.apps
    .map(u => `<span class="px-3 py-1 rounded-full bg-travertine text-[11px] font-medium text-charcoal">${u}</span>`)
    .join('');

  const waMsg = encodeURIComponent(`Hello Tekton International, please share pricing and availability for ${item.name}.`);
  document.getElementById('modal-whatsapp-link').href = `https://wa.me/917573950702?text=${waMsg}`;

  const addBtn = document.getElementById('modal-add-sample-btn');
  addBtn.textContent = state.sampleTray.has(item.name) ? '✓ Added to Sample Box' : 'Add to Sample Box';
  addBtn.onclick = () => {
    if (!state.sampleTray.has(item.name)) {
      toggleSampleItem(item.name);
    }
    closeProductModal();
    document.getElementById('inquiry-section').scrollIntoView({ behavior: 'smooth' });
  };

  finBtns.forEach(btn => {
    btn.onclick = () => {
      const fin = btn.dataset.finish;
      visualBox.classList.remove('finish-polished', 'finish-honed', 'finish-leather', 'finish-flamed');
      visualBox.classList.add(`finish-${fin}`);
      finishLabel.textContent = fin.charAt(0).toUpperCase() + fin.slice(1);
      finBtns.forEach(b => {
        const sel = b === btn;
        b.classList.toggle('bg-charcoal', sel);
        b.classList.toggle('text-alabaster', sel);
        b.classList.toggle('bg-white', !sel);
        b.classList.toggle('text-charcoal', !sel);
        b.classList.toggle('hairline-all', !sel);
      });
    };
  });

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

document.getElementById('close-product-modal').addEventListener('click', closeProductModal);
document.getElementById('product-modal-backdrop').addEventListener('click', closeProductModal);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeProductModal();
});

/* --- Sample & Quote Form + Copy Phone --- */
function initInquiryForm() {
  document.getElementById('clear-tray-btn').addEventListener('click', () => {
    state.sampleTray.clear();
    saveSampleTrayToStorage(state.sampleTray);
    renderSampleTray();
    updateCatalogView();
  });

  document.getElementById('copy-phone-btn').addEventListener('click', () => {
    const temp = document.createElement('input');
    temp.value = '+917573950702';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast('Number Copied', '+91 7573950702 copied to your clipboard.');
    } catch (e) {
      showToast('Export Desk', 'Call or WhatsApp us at +91 7573950702.');
    }
    document.body.removeChild(temp);
  });

  const form = document.getElementById('catalog-inquiry-form');
  const errorBox = document.getElementById('cat-form-error');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cat-name').value.trim();
    const contact = document.getElementById('cat-contact').value.trim();
    const products = document.getElementById('cat-selected-products').value.trim();

    if (!name || !contact || !products) {
      errorBox.textContent = 'Please enter your Name, Email/WhatsApp, and at least one Selected Product.';
      errorBox.classList.remove('hidden');
      return;
    }

    errorBox.classList.add('hidden');
    const notes = document.getElementById('cat-notes').value.trim();
    window.open(tektonWhatsApp(`Hello Tekton International, I would like a quote.\nName: ${name}\nContact: ${contact}\nProducts: ${products}${notes ? `\nNotes: ${notes}` : ''}`), '_blank', 'noopener');
    showToast(
      'Opening WhatsApp',
      `Thank you, ${name}. Press send in WhatsApp to deliver your request.`
    );
    form.reset();
    renderSampleTray();
  });
}
