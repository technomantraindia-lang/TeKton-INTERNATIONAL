/**
 * =========================================================================
 * TEKTON INTERNATIONAL — SAMPLE BOX PAGE LOGIC
 * =========================================================================
 */
(function initSampleBoxPage() {
  const STORAGE_KEY = 'tekton_sample_box';

  const STONE_NAMES = [
    'Tan Brown', 'Tan Black', 'Moon White', 'Steel Grey',
    'Hassan Green', 'Surf Green', 'New Imperial Red', 'Volcanic Red',
    'Red Multicolor', 'Colombo Juprana', 'Bash Paradiso', 'Paradiso Classic',
    'P White', 'Ash Black', 'Coral Black', 'Magic Black',
    'Rosy Pink', 'Chima Pink', 'Crystal Yellow', 'New Sapphire',
    'Atlantico', 'Ocean Brown', 'Ivory Brown', 'New Himalayan',
    'Viscont White', 'Aristo White', 'Black Forest', 'Black Marquino',
    'Imperial Gold', 'New Kashmir Gold', 'Colonial Gold', 'Aspen Gold',
    'Aspen White', 'New Kashmir White', 'Astoria Ivory', 'Astoria Pink',
    'Blue Dunes', 'Golden Dunes', 'Alaska White', 'Monte Cristo',
    'Bengal Black', 'Pearl Black', 'Black Impala', 'Tiger Black',
    'Absolute Black (W)', 'Absolute Black (Med)', 'Black Galaxy', 'Absolute Black'
  ];

  const FINISH_OPTIONS = ['Polished', 'Honed', 'Leather', 'Flamed'];
  const SIZE_OPTIONS = ['100×100mm Swatch', '150×150mm Tile', '300×300mm Display'];

  function getStoneImage(name) {
    if (typeof getTektonSwatchSrc === 'function') {
      return getTektonSwatchSrc(name);
    }
    if (typeof TEKTON_GRANITE_IMAGES === 'undefined' || typeof TEKTON_SLAB_IMAGE_INDEX === 'undefined') {
      return '';
    }
    const idx = STONE_NAMES.indexOf(name);
    const imgIdx = idx >= 0 ? (TEKTON_SLAB_IMAGE_INDEX[idx] ?? idx) : 0;
    const file = TEKTON_GRANITE_IMAGES[imgIdx];
    return file ? `Tekton%20Granite_/${encodeURIComponent(file)}` : '';
  }

  function loadTray() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return [
      { name: 'Black Galaxy', finish: 'Polished', size: '100×100mm Swatch' },
      { name: 'Viscont White', finish: 'Polished', size: '100×100mm Swatch' }
    ];
  }

  let trayItems = loadTray().map(entry =>
    typeof entry === 'string'
      ? { name: entry, finish: 'Polished', size: '100×100mm Swatch' }
      : { name: entry.name, finish: entry.finish || 'Polished', size: entry.size || '100×100mm Swatch' }
  );

  function saveTray() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trayItems));
    } catch (e) {}
  }

  let toastTimer = null;
  function showToast(title, message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    document.getElementById('toast-title').textContent = title;
    document.getElementById('toast-message').textContent = message;
    toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
    }, 3600);
  }

  function updateWhatsAppLink() {
    const waBtn = document.getElementById('sb-whatsapp-btn');
    if (!waBtn) return;
    const summary = trayItems.length
      ? trayItems.map((i, idx) => `${idx + 1}. ${i.name} (${i.finish}, ${i.size})`).join('\n')
      : 'General Architectural Sample Box';
    const msg = encodeURIComponent(`Hello Tekton International, I would like to request a Sample Box with:\n${summary}`);
    waBtn.href = `https://wa.me/917573950702?text=${msg}`;
  }

  function renderSelectedList() {
    const listEl = document.getElementById('sb-selected-list');
    const headerCount = document.getElementById('header-tray-count');
    const inlineCount = document.getElementById('sb-inline-count');

    if (headerCount) headerCount.textContent = String(trayItems.length);
    if (inlineCount) inlineCount.textContent = String(trayItems.length);
    updateWhatsAppLink();

    if (!listEl) return;
    if (trayItems.length === 0) {
      listEl.innerHTML = `
        <div class="rounded-2xl bg-alabaster hairline-all p-8 text-center">
          <p class="font-serif text-2xl text-charcoal">Your Sample Box is Empty</p>
          <p class="text-xs text-stonegrey mt-1.5">Click "+ Add" on any stone below or browse the <a href="products.html" class="text-bronze font-semibold underline">121-Product Catalog</a>.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = trayItems.map((item, idx) => {
      const imgSrc = getStoneImage(item.name);
      return `
        <div class="rounded-2xl bg-alabaster p-3.5 hairline-all flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-3.5 min-w-0">
            <div class="w-16 h-12 rounded-xl overflow-hidden bg-travertine hairline-all shrink-0">
              ${imgSrc ? `<img src="${imgSrc}" alt="${item.name}" class="w-full h-full object-cover" />` : ''}
            </div>
            <div class="min-w-0">
              <p class="font-serif text-lg font-semibold text-charcoal truncate">${item.name}</p>
              <p class="text-[11px] text-stonegrey">Sample #${idx + 1}</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <select data-sb-idx="${idx}" data-sb-field="finish" aria-label="Finish for ${item.name}" class="sb-item-select px-2.5 py-1.5 rounded-lg bg-white hairline-all text-xs text-charcoal focus:outline-none focus:border-bronze">
              ${FINISH_OPTIONS.map(f => `<option value="${f}" ${item.finish === f ? 'selected' : ''}>${f}</option>`).join('')}
            </select>
            <select data-sb-idx="${idx}" data-sb-field="size" aria-label="Size for ${item.name}" class="sb-item-select px-2.5 py-1.5 rounded-lg bg-white hairline-all text-xs text-charcoal focus:outline-none focus:border-bronze">
              ${SIZE_OPTIONS.map(s => `<option value="${s}" ${item.size === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
            <button type="button" data-sb-remove="${idx}" class="sb-remove-btn px-2.5 py-1.5 rounded-lg bg-white hairline-all text-xs font-semibold text-stonegrey hover:text-red-700 hover:border-red-300 transition-colors" aria-label="Remove ${item.name}">
              Remove
            </button>
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('.sb-item-select').forEach(sel => {
      sel.addEventListener('change', () => {
        const idx = parseInt(sel.dataset.sbIdx, 10);
        const field = sel.dataset.sbField;
        if (trayItems[idx]) {
          trayItems[idx][field] = sel.value;
          saveTray();
          updateWhatsAppLink();
        }
      });
    });

    listEl.querySelectorAll('.sb-remove-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.sbRemove, 10);
        const removed = trayItems.splice(idx, 1)[0];
        saveTray();
        renderSelectedList();
        renderQuickGrid();
        if (removed) showToast('Removed', `${removed.name} removed from your Sample Box.`);
      });
    });
  }

  function renderQuickGrid(query = '') {
    const grid = document.getElementById('sb-quick-grid');
    if (!grid) return;
    const q = query.trim().toLowerCase();
    const list = (q ? STONE_NAMES.filter(n => n.toLowerCase().includes(q)) : STONE_NAMES).slice(0, 18);

    grid.innerHTML = list.map(name => {
      const inBox = trayItems.some(i => i.name === name);
      const imgSrc = getStoneImage(name);
      return `
        <div class="rounded-2xl bg-alabaster p-2.5 hairline-all flex flex-col justify-between gap-2">
          <div>
            <div class="w-full aspect-square rounded-xl overflow-hidden bg-travertine mb-2">
              ${imgSrc ? `<img src="${imgSrc}" alt="${name}" loading="lazy" class="w-full h-full object-cover" />` : ''}
            </div>
            <p class="font-serif text-base font-semibold text-charcoal truncate px-0.5">${name}</p>
          </div>
          <button
            type="button"
            data-quick-name="${name}"
            class="sb-quick-toggle w-full py-1.5 rounded-xl text-[11px] font-semibold transition-colors ${
              inBox
                ? 'bg-tektonTeal text-white'
                : 'bg-white hairline-all text-charcoal hover:bg-charcoal hover:text-alabaster'
            }"
          >
            ${inBox ? '✓ Added' : '+ Add Sample'}
          </button>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.sb-quick-toggle').forEach(btn => {
      btn.addEventListener('click', () => toggleSample(btn.dataset.quickName));
    });
  }

  function toggleSample(name) {
    const at = trayItems.findIndex(i => i.name === name);
    if (at >= 0) {
      trayItems.splice(at, 1);
      showToast('Removed', `${name} removed from Sample Box.`);
    } else {
      trayItems.push({ name, finish: 'Polished', size: '100×100mm Swatch' });
      showToast('Added', `${name} added to your Sample Box.`);
    }
    saveTray();
    renderSelectedList();
    renderQuickGrid(document.getElementById('sb-quick-search')?.value || '');
  }
  // the hand of stone above the form (js/motion.js)
  document.addEventListener('tk-sample', e => toggleSample(e.detail));

  // Navigation & Scroll Progress
  const header = document.getElementById('site-header');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');
  const progressBar = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = `${docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0}%`;
    }
  }, { passive: true });

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const isHidden = drawer.classList.toggle('hidden');
      iconOpen?.classList.toggle('hidden', !isHidden);
      iconClose?.classList.toggle('hidden', isHidden);
      menuBtn.setAttribute('aria-expanded', String(!isHidden));
    });
  }

  document.getElementById('sb-clear-all')?.addEventListener('click', () => {
    trayItems = [];
    saveTray();
    renderSelectedList();
    renderQuickGrid(document.getElementById('sb-quick-search')?.value || '');
    showToast('Cleared', 'All samples removed from your Sample Box.');
  });

  document.getElementById('sb-quick-search')?.addEventListener('input', e => {
    renderQuickGrid(e.target.value);
  });

  document.getElementById('sample-box-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('sb-name').value.trim();
    const email = document.getElementById('sb-email').value.trim();
    const phone = document.getElementById('sb-phone').value.trim();
    const address = document.getElementById('sb-address').value.trim();
    const errBox = document.getElementById('sb-form-error');

    if (!name || !email || !phone || !address) {
      errBox.textContent = 'Please complete Name, Email, WhatsApp/Phone, and Courier Address.';
      errBox.classList.remove('hidden');
      return;
    }
    if (trayItems.length === 0) {
      errBox.textContent = 'Please add at least one stone sample to your Sample Box.';
      errBox.classList.remove('hidden');
      return;
    }

    errBox.classList.add('hidden');
    const stones = trayItems.map((i, idx) => `${idx + 1}. ${i.name} (${i.finish}, ${i.size})`).join('\n');
    window.open('https://wa.me/917573950702?text=' + encodeURIComponent(`Hello Tekton International, please send me a sample box.\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nDeliver to: ${address}\n${stones}`), '_blank', 'noopener');
    showToast('Opening WhatsApp', `Thank you, ${name}. Press send in WhatsApp to deliver your request.`);
    e.target.reset();
  });

  const fy = document.getElementById('footer-year');
  if (fy) fy.textContent = String(new Date().getFullYear());

  renderSelectedList();
  renderQuickGrid();
})();
