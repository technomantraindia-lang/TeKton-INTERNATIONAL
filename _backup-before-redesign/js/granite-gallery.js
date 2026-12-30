/**
 * =========================================================================
 * TEKTON GRANITE LIVE YARD & SLAB GALLERY (ALL 154 IMAGES)
 * =========================================================================
 */
const TEKTON_GRANITE_IMAGES = [
  "20251124_155026.jpg","20251124_155029.jpg","20251124_163941.jpg","20251124_164006.jpg","20251124_165109.jpg","20251124_165113.jpg",
  "20260211_174847.jpg","20260211_175309(1).jpg","20260211_180519.jpg","20260211_180541.jpg","20260211_180704.jpg","20260211_180928.jpg",
  "20260211_181021.jpg","20260211_181111.jpg","20260211_181308.jpg","20260211_181723.jpg","20260211_181955.jpg","20260319_103704.jpg",
  "20260319_112210.jpg","20260612_110809.jpg","20260612_110940.jpg","20260612_132234.jpg","20260612_132258.jpg","20260615_145342.jpg",
  "20260615_145510.jpg","20260615_145707.jpg","20260615_145800.jpg","20260615_145816.jpg","20260824_165931.jpg","20260824_170212.jpg",
  "20260824_170249.jpg","20260824_170320.jpg","20260824_170533.jpg","20260824_170641.jpg","20260824_170849.jpg","20260824_170943.jpg",
  "20260824_171007.jpg","20260824_171015.jpg","20261001_165424.jpg","20261001_165523.jpg","20261001_165534.jpg","20261001_165658.jpg",
  "20261211_171936.jpg","20261211_172525.jpg","20261211_172649.jpg","20261211_173433.jpg","20261211_174708.jpg","20261211_174823.jpg",
  "20261211_175139.jpg","20261214_171241.jpg","20261214_171247.jpg","20261214_171321.jpg","20261214_171352.jpg","20261214_171441.jpg",
  "20261214_171523.jpg","20261214_171543.jpg","20261214_171641.jpg","20261214_171725.jpg","20261214_171732.jpg","20261214_171759.jpg",
  "20261214_171807.jpg","20261214_171814.jpg","20261214_171840.jpg","20261214_172007.jpg","20261214_172038.jpg","20261214_172120.jpg",
  "20261214_172125.jpg","20261214_172250.jpg","20261214_172313(1).jpg","20261214_172313.jpg","20261214_172449.jpg","20261214_172506.jpg",
  "20261214_172519.jpg","20261214_172602.jpg","20261214_172613.jpg","20261214_172647(1).jpg","20261214_172647.jpg","20261214_172723.jpg",
  "20261214_172735.jpg","20261214_172743(1).jpg","20261214_172743.jpg","20261214_172900.jpg","20261214_172909.jpg","20261214_172925.jpg",
  "20261214_172959.jpg","20261214_173028.jpg","20261214_173036.jpg","20261214_173105.jpg","20261214_173122.jpg","20261214_173146(0).jpg",
  "20261214_173146.jpg","20261214_173246.jpg","20261214_173302.jpg","20261214_173330.jpg","20261214_173347(1).jpg","20261214_173347.jpg",
  "20261214_173356(1).jpg","20261214_173356.jpg","20261214_173452.jpg","20261214_173515.jpg","20261214_173519.jpg","20261214_173535(1).jpg",
  "20261214_173535.jpg","20261214_173605.jpg","20261214_173611.jpg","20261214_173705.jpg","20261214_173708.jpg","20261214_173720.jpg",
  "20261214_173732.jpg","20261214_173759.jpg","20261214_173832.jpg","20261214_173847(1).jpg","20261214_173847.jpg","20261214_173921.jpg",
  "20261214_173936(1).jpg","20261214_173936.jpg","20261214_174032.jpg","20261214_174111(1).jpg","20261214_174111.jpg","20261214_174146.jpg",
  "20261214_174154.jpg","20261214_174205(1).jpg","20261214_174205.jpg","20261214_174233.jpg","20261214_174259(1).jpg","20261214_174259.jpg",
  "20261214_174347.jpg","20261214_174405(1).jpg","20261214_174405.jpg","20261214_174446.jpg","20261214_174502.jpg","20261214_174515.jpg",
  "20261214_174529.jpg","20261214_174639.jpg","20261214_174655.jpg","20261214_174711(1).jpg","20261214_174711.jpg","20261214_174817.jpg",
  "20261214_174845.jpg","20261214_174907.jpg","20261214_174933.jpg","20261214_174944(1).jpg","20261214_174944.jpg","20261214_175029.jpg",
  "20261214_175042.jpg","20261214_175107.jpg","20261214_175123.jpg","20261214_175128.jpg","20261214_175148.jpg","20261214_175201.jpg",
  "20261214_175230.jpg","20261214_175250.jpg","20261214_175332.jpg","20261214_175342.jpg"
];

// Visually matched index into TEKTON_GRANITE_IMAGES for each of the 48 SLAB_STONES
const TEKTON_SLAB_IMAGE_INDEX = [
  14, 19, 9, 2, 133, 34, 98, 89,
  43, 67, 134, 76, 28, 45, 112, 145,
  0, 31, 51, 17, 29, 20, 151, 74,
  49, 8, 39, 41, 99, 103, 71, 109,
  120, 12, 144, 131, 106, 53, 44, 130,
  110, 111, 27, 40, 25, 46, 7, 6
];

// Visually matched index into TEKTON_GRANITE_IMAGES for the 13 ARCHITECTURAL_PRODUCTS
const TEKTON_ARCH_IMAGE_INDEX = [
  6, 110, 8, 88, 49, 133,
  52, 45, 26, 70,
  148, 122, 153
];

// Name-based lookup so any stone order (e.g. index.html vs products.html) gets the exact matched photo
const TEKTON_STONE_IMAGE_BY_NAME = {
  'Tan Brown': 14, 'Tan Black': 19, 'Moon White': 9, 'Steel Grey': 2,
  'Hassan Green': 133, 'Surf Green': 34, 'New Imperial Red': 98, 'Volcanic Red': 89,
  'Red Multicolor': 43, 'Colombo Juprana': 67, 'Bash Paradiso': 134, 'Paradiso Classic': 76,
  'P White': 28, 'Ash Black': 45, 'Coral Black': 112, 'Magic Black': 145,
  'Rosy Pink': 0, 'Chima Pink': 31, 'Crystal Yellow': 51, 'New Sapphire': 17,
  'Atlantico': 29, 'Ocean Brown': 20, 'Ivory Brown': 151, 'New Himalayan': 74,
  'Viscont White': 49, 'Aristo White': 8, 'Black Forest': 39, 'Black Marquino': 41,
  'Imperial Gold': 99, 'New Kashmir Gold': 103, 'Colonial Gold': 71, 'Aspen Gold': 109,
  'Aspen White': 120, 'New Kashmir White': 12, 'Astoria Ivory': 144, 'Astoria Pink': 131,
  'Blue Dunes': 106, 'Golden Dunes': 53, 'Alaska White': 44, 'Monte Cristo': 130,
  'Bengal Black': 110, 'Pearl Black': 111, 'Black Impala': 27, 'Tiger Black': 40,
  'Absolute Black (W)': 25, 'Absolute Black (Med)': 46, 'Black Galaxy': 7, 'Absolute Black': 6
};

function getTektonSwatchSrc(name) {
  if (!name) return '';
  const slug = String(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `Tekton%20Granite_/swatches/${slug}.jpg`;
}

const TEKTON_ARCH_SWATCHES = [
  'absolute-black', 'bengal-black', 'aristo-white', 'volcanic-red', 'viscont-white', 'hassan-green',
  'crystal-yellow', 'ash-black', 'black-impala', 'colonial-gold',
  'aspen-white', 'p-white', 'moon-white'
].map(slug => `Tekton%20Granite_/swatches/${slug}.jpg`);

const TEKTON_MARBLE_IMAGES = [
  "20260426_084738(1).jpg","20260822_145200(1).jpg","20261001_095215(1).jpg","20261001_101544(1).jpg",
  "20261001_101813(1).jpg","20261001_101926(1).jpg","20261001_102026(1).jpg","20261001_163407(1).jpg",
  "20261001_163547(1).jpg","20261001_163917(1).jpg","20261001_164359(1).jpg","20261001_164419(1).jpg",
  "20261001_164450(1).jpg","20261001_164919(1).jpg","20261001_164946(1).jpg","20261001_165056(1).jpg",
  "20261001_165127(1).jpg","20261001_165145(1).jpg","20261001_165309(1).jpg","20261001_165523(1).jpg",
  "20261001_165621(1).jpg","20261001_165703(1).jpg","20261001_165841(1).jpg","20261001_165848(1).jpg",
  "20261001_170023(1).jpg","20261025_131158.jpg","20261025_133101(1).jpg","20261025_133731(1).jpg",
  "20261025_180117(1).jpg","89d897c75d9c9af7e4fdedfed03a1baf(1).jpg","Ambaji-White-Marble(1).png",
  "banswara-white-marbles(1).png","Untitled-design-2(1).png"
];

(function initGraniteGallery() {
  const grid = document.getElementById('granite-gallery-grid');
  const filterWrap = document.getElementById('granite-gallery-filters');
  const countEl = document.getElementById('granite-gallery-count');
  const lightbox = document.getElementById('gallery-lightbox-modal');
  if (!grid || !filterWrap || !lightbox) return;

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function formatPhotoDate(filename) {
    if (!/^\d{8}/.test(filename)) return 'Marble Archive';
    const y = filename.slice(0, 4);
    const m = parseInt(filename.slice(4, 6), 10) - 1;
    const d = filename.slice(6, 8);
    return `${d} ${MONTHS[m] || ''} ${y}`;
  }

  function getBatchKey(filename) {
    const ym = filename.slice(0, 6);
    if (ym === '202612') return '202612';
    if (ym === '202608' || ym === '202610') return '202608-10';
    if (ym === '202603' || ym === '202606') return '202603-06';
    if (ym === '202602') return '202602';
    return '202511';
  }

  const GRANITE_COLORS = [
    'reds','reds','blacks','whites','reds','whites',
    'blacks','blacks','whites','whites','whites','golds','whites','whites','golds','blacks','blacks',
    'exotics','golds','blacks','golds','whites','blacks','blacks','whites','blacks','blacks','blacks',
    'whites','exotics','reds','reds','whites','exotics','exotics','exotics','exotics','exotics','golds','blacks','blacks','blacks',
    'reds','reds','whites','blacks','blacks','blacks','blacks',
    'whites','whites','golds','golds','golds','whites','golds','whites','whites','whites','whites','whites','whites','golds','golds','whites',
    'golds','golds','golds','golds','golds','golds','golds','golds','exotics','exotics','exotics','exotics','exotics','exotics','exotics','exotics','whites','whites','blacks','exotics',
    'whites','whites','whites','reds','reds','reds','reds','blacks','whites','exotics','exotics','blacks','blacks','reds','golds','whites','whites','exotics','golds','golds',
    'exotics','exotics','exotics','exotics','golds','blacks','blacks','blacks','blacks','blacks','blacks','whites','whites','whites','whites','whites','whites','whites','blacks','blacks',
    'blacks','golds','golds','golds','reds','exotics','reds','exotics','exotics','exotics','blacks','blacks','golds','whites','golds','whites','whites','whites','exotics','whites','blacks','golds','golds','whites','whites','golds','golds','golds','whites'
  ];

  const MARBLE_COLORS = [
    'whites','blacks','golds','blacks','golds','blacks','whites','blacks','whites','exotics',
    'reds','blacks','exotics','whites','exotics','golds','exotics','exotics','golds','blacks',
    'blacks','blacks','whites','whites','exotics','golds','golds','golds','golds','whites',
    'whites','whites','whites'
  ];

  const COLOR_LABELS = {
    whites: 'Whites & Silvers',
    blacks: 'Blacks & Greys',
    golds: 'Golds & Browns',
    reds: 'Reds & Pinks',
    exotics: 'Greens & Exotics'
  };

  const graniteItems = TEKTON_GRANITE_IMAGES.map((file, idx) => {
    const color = GRANITE_COLORS[idx] || 'blacks';
    return {
      index: idx,
      ref: `TG-${String(idx + 1).padStart(3, '0')}`,
      file,
      src: `Tekton%20Granite_/${encodeURIComponent(file)}`,
      dateLabel: `${COLOR_LABELS[color]} • Granite`,
      stoneType: 'granite',
      color
    };
  });

  const marbleItems = TEKTON_MARBLE_IMAGES.map((file, idx) => {
    const color = MARBLE_COLORS[idx] || 'whites';
    return {
      index: graniteItems.length + idx,
      ref: `TM-${String(idx + 1).padStart(3, '0')}`,
      file,
      src: `Tekton%20Marbles-20261221T090128Z-1-001/Tekton%20Marbles/${encodeURIComponent(file)}`,
      dateLabel: `${COLOR_LABELS[color]} • Marble`,
      stoneType: 'marbles',
      color
    };
  });

  const items = [...graniteItems, ...marbleItems];

  const CATEGORY_FILTERS = [
    { id: 'all', label: 'All Photos' },
    { id: 'granite', label: 'Granite' },
    { id: 'marbles', label: 'Marbles' },
    { id: 'whites', label: 'Whites & Silvers' },
    { id: 'blacks', label: 'Blacks & Greys' },
    { id: 'golds', label: 'Golds & Browns' },
    { id: 'reds', label: 'Reds & Pinks' },
    { id: 'exotics', label: 'Greens & Exotics' }
  ];

  let activeBatch = 'all';
  let filteredItems = items;
  let currentLightboxIdx = 0;

  function matchesCategory(item, catId) {
    if (catId === 'all') return true;
    if (catId === 'granite' || catId === 'marbles') return item.stoneType === catId;
    return item.color === catId;
  }

  function renderFilters() {
    filterWrap.innerHTML = CATEGORY_FILTERS.map(f => {
      const count = items.filter(i => matchesCategory(i, f.id)).length;
      const active = activeBatch === f.id;
      return `
        <button
          type="button"
          data-batch="${f.id}"
          class="px-3.5 py-2 rounded-full text-xs font-medium transition-all ${
            active
              ? 'bg-charcoal text-alabaster shadow-sm'
              : 'bg-alabaster text-stonegrey hairline-all hover:border-bronze hover:text-charcoal'
          }"
        >
          ${f.label} <span class="opacity-70 ml-1">(${count})</span>
        </button>
      `;
    }).join('');

    filterWrap.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeBatch = btn.dataset.batch;
        renderFilters();
        renderGrid();
      });
    });
  }

  function galleryShowToast(title, message) {
    if (typeof showToast === 'function') {
      showToast(title, message);
      return;
    }
    const toast = document.getElementById('toast');
    if (!toast) return;
    document.getElementById('toast-title').textContent = title;
    document.getElementById('toast-message').textContent = message;
    toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
    setTimeout(() => {
      toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
    }, 3400);
  }

  function addGalleryQuoteRef(refText) {
    if (typeof toggleSampleItem === 'function') {
      toggleSampleItem(refText);
      return;
    }
    try {
      const raw = localStorage.getItem('tekton_sample_box');
      const arr = raw ? JSON.parse(raw) : [];
      const list = Array.isArray(arr) ? arr : [];
      if (!list.some(item => (typeof item === 'string' ? item : item.name) === refText)) {
        list.push({ name: refText, finish: 'Polished', size: '100×100mm Swatch' });
        localStorage.setItem('tekton_sample_box', JSON.stringify(list));
      }
    } catch (e) {}
    galleryShowToast('Added to Sample Box', `${refText} added to your Sample Box.`);
  }

  // Standalone header/nav/footer support when running on gallery.html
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
  const fy = document.getElementById('footer-year');
  if (fy) fy.textContent = String(new Date().getFullYear());

  function renderGrid() {
    filteredItems = items.filter(i => matchesCategory(i, activeBatch));

    if (countEl) {
      countEl.textContent = filteredItems.length === items.length
        ? `Showing all ${items.length} yard & slab photographs`
        : `Showing ${filteredItems.length} of ${items.length} photographs`;
    }

    grid.innerHTML = filteredItems.map((item, pos) => `
      <article class="group bg-alabaster rounded-2xl p-2.5 hairline-all shadow-sm hover:shadow-lg hover:border-bronze/50 hover:-translate-y-0.5 transition-all duration-300 flex flex-col">
        <div
          role="button"
          tabindex="0"
          data-gallery-pos="${pos}"
          aria-label="Inspect ${item.ref} (${item.file})"
          class="gallery-open-trigger relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-travertine cursor-pointer"
        >
          <img
            src="${item.src}"
            alt="Tekton Granite Slab ${item.ref} — ${item.dateLabel}"
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span class="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-alabaster/92 backdrop-blur-sm text-[10px] font-semibold tracking-wider text-charcoal shadow-sm">
            ${item.ref}
          </span>
          <span class="absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-charcoal/85 text-alabaster text-[10px] font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
            View
          </span>
        </div>
        <div class="pt-2.5 px-1 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="text-xs font-semibold text-charcoal truncate">${item.ref}</p>
            <p class="text-[10px] text-stonegrey truncate">${item.dateLabel}</p>
          </div>
          <button
            type="button"
            data-quote-ref="Slab Photo ${item.ref} (${item.file})"
            class="gallery-quote-btn shrink-0 px-2.5 py-1 rounded-full bg-white hairline-all text-[10px] font-semibold text-charcoal hover:bg-charcoal hover:text-alabaster transition-colors"
            title="Add photo reference to Sample Box"
          >
            + Quote
          </button>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.gallery-open-trigger').forEach(el => {
      const open = () => openLightbox(parseInt(el.dataset.galleryPos, 10));
      el.addEventListener('click', open);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    grid.querySelectorAll('.gallery-quote-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        addGalleryQuoteRef(btn.dataset.quoteRef);
      });
    });
  }

  const lbImg = document.getElementById('gallery-lb-img');
  const lbRef = document.getElementById('gallery-lb-ref');
  const lbFilename = document.getElementById('gallery-lb-filename');
  const lbDate = document.getElementById('gallery-lb-date');
  const lbCounter = document.getElementById('gallery-lb-counter');
  const lbWa = document.getElementById('gallery-lb-whatsapp');
  const lbQuote = document.getElementById('gallery-lb-quote');

  function updateLightboxContent() {
    const item = filteredItems[currentLightboxIdx];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = `Tekton Granite ${item.ref} (${item.file})`;
    lbRef.textContent = item.ref;
    lbFilename.textContent = item.file;
    lbDate.textContent = item.dateLabel;
    lbCounter.textContent = `${currentLightboxIdx + 1} / ${filteredItems.length}`;
    const msg = encodeURIComponent(`Hello Tekton International, please share stone name, slab dimensions, and pricing for Yard Photo ${item.ref} (${item.file}).`);
    lbWa.href = `https://wa.me/917573950702?text=${msg}`;
    lbQuote.onclick = () => {
      closeLightbox();
      addGalleryQuoteRef(`Slab Photo ${item.ref} (${item.file})`);
    };
  }

  function openLightbox(pos) {
    currentLightboxIdx = Math.max(0, Math.min(pos, filteredItems.length - 1));
    updateLightboxContent();
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    if (filteredItems.length === 0) return;
    currentLightboxIdx = (currentLightboxIdx + delta + filteredItems.length) % filteredItems.length;
    updateLightboxContent();
  }

  document.getElementById('gallery-lb-close').addEventListener('click', closeLightbox);
  document.getElementById('gallery-lb-backdrop').addEventListener('click', closeLightbox);
  document.getElementById('gallery-lb-prev').addEventListener('click', () => stepLightbox(-1));
  document.getElementById('gallery-lb-next').addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', e => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === 'ArrowRight') stepLightbox(1);
  });

  renderFilters();
  renderGrid();
})();
