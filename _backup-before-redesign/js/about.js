/**
 * =========================================================================
 * ASSET_MAP — SWAP IN YOUR EXTRACTED LOCAL ZIP IMAGES HERE
 * =========================================================================
 */
const ASSET_MAP = {
  hero: {
    banner: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
    main: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
    secondary: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=900&q=85'
  },
  history: [
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1100&q=85'
  ],
  services: [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=1100&q=85',
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1100&q=85'
  ],
  team: [
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=80'
  ]
};

/**
 * =========================================================================
 * 1. HERITAGE & HISTORY CHAPTERS DATA
 * =========================================================================
 */
const HISTORY_CHAPTERS = [
  {
    era: 'Chapter 01',
    year: 'The Foundation',
    title: 'Rooted in India’s Premier Quarry Belts',
    subtitle: 'Direct Geological Partnerships',
    summary: 'Tekton International began with a focused conviction: architectural stone should be sourced directly at the quarry face, never diluted through layers of brokers. Our founding geologists forged enduring partnerships across South and West India’s finest granite and marble belts.',
    highlights: ['Direct block selection in Andhra, Tamil Nadu & Rajasthan', 'Zero-middlemen traceability from quarry to yard', 'Strict mineral density & vein-continuity grading'],
    statValue: '100%',
    statLabel: 'Quarry-Direct Traceability',
    image: ASSET_MAP.history[0]
  },
  {
    era: 'Chapter 02',
    year: 'Precision Processing',
    title: 'Multi-Wire Gang-Saws & Mirror Polish Lines',
    subtitle: 'Engineering Architectural Accuracy',
    summary: 'To meet the exacting tolerances of luxury residential and commercial architects, we expanded into automated multi-wire diamond cutting, vacuum resin treatment, and 20mm/30mm calibrated polishing lines — unlocking bookmatched slabs with 95+ gloss reflectivity.',
    highlights: ['48+ curated granite, marble & exotic varieties', 'Polished, Honed, Leather & Flamed surface finishes', 'Exact bookmatching for feature walls & foyers'],
    statValue: '48+',
    statLabel: 'Curated Stone Varieties',
    image: ASSET_MAP.history[1]
  },
  {
    era: 'Chapter 03',
    year: 'Artisan Divisions',
    title: 'Memorial Monuments, Pavers & Marble Handicrafts',
    subtitle: 'Four Specialized Stone Pillars',
    summary: 'Recognizing that natural stone serves far beyond interior slabs, Tekton established dedicated workshops for European-grade granite memorial monuments, weather-tested sandstone landscape pavers, and traditional hand-carved marble sculptures and jharokhas.',
    highlights: ['Bespoke floral, dove & gold-leaf memorial engraving', 'Civic-grade radial cobblestones, curbing & benches', 'Generational Indian marble carving & heritage art'],
    statValue: '4',
    statLabel: 'Dedicated Stone Divisions',
    image: ASSET_MAP.history[2]
  },
  {
    era: 'Chapter 04',
    year: 'Global Horizons',
    title: 'Trusted Export Partner Across 25+ Destinations',
    subtitle: 'Seaworthy Logistics & Concierge Support',
    summary: 'Today, Tekton International ships full container loads and bespoke architectural commissions to Europe, the Middle East, North America, and Asia-Pacific — uniting live pre-dispatch block photography with ISPM-15 fumigated seaworthy crating.',
    highlights: ['ISPM-15 certified seaworthy wooden A-frame crates', 'Live slab inspection photos prior to loading', 'Dedicated port-to-project export documentation'],
    statValue: '25+',
    statLabel: 'Global Export Destinations',
    image: ASSET_MAP.history[3]
  }
];

/**
 * =========================================================================
 * 2. END-TO-END SERVICES DATA
 * =========================================================================
 */
const SERVICES_DATA = [
  {
    code: '01',
    title: 'Direct Quarry Block & Slab Supply',
    tag: 'Primary Division',
    summary: 'Full-container and project-lot supply of gang-saw slabs, cutter slabs, and raw monumental blocks across our 48+ signature granites and marbles including Black Galaxy, Viscont White, Imperial Gold, and Absolute Black.',
    deliverables: ['Standard 280×160cm+ gang-saw slabs', '18mm, 20mm & 30mm calibrated thickness', 'Live block & bundle photography before dispatch'],
    idealFor: 'Stone Distributors, Luxury Developers & Hospitality',
    image: ASSET_MAP.services[0]
  },
  {
    code: '02',
    title: 'Architectural Cut-to-Size & Bookmatching',
    tag: 'Bespoke Fabrication',
    summary: 'Precision CNC bridge-saw cutting and sequential slab bookmatching tailored to architectural CAD schedules for grand foyers, waterfall kitchen islands, staircases, elevator lobbies, and monolithic feature walls.',
    deliverables: ['CAD-verified numbering & dry-lay inspection', 'Polished, Honed, Leather & Flamed finishes', 'Edge profiling, mitered islands & vanity cutouts'],
    idealFor: 'Architects, Interior Studios & Custom Residences',
    image: ASSET_MAP.services[1]
  },
  {
    code: '03',
    title: 'Custom Memorial Monuments & Engraving',
    tag: 'Memorial Division',
    summary: 'Dignified headstones, tiered European memorials, turned granite vases, and bespoke plaques crafted in Absolute Black, Paradiso, and Grey granites — featuring precision sandblasted, etched, or 24k gold-leaf inscriptions.',
    deliverables: ['Custom silhouettes from client drawings', 'Hand-carved floral, dove & portrait reliefs', 'Matched bases, kerbs & turned stone vases'],
    idealFor: 'Memorial Wholesalers & Monument Studios',
    image: ASSET_MAP.services[2]
  },
  {
    code: '04',
    title: 'Landscape Sandstones & Civic Pavers',
    tag: 'Exterior Division',
    summary: 'Slip-resistant natural sandstone pavers, flamed granite tiles, radial cobblestones, curved retaining wall blocks, stone curbing, and architectural plaza benches engineered for decades of outdoor weather resilience.',
    deliverables: ['Calibrated & natural-cleft paving formats', 'High-friction flamed & shot-blasted surfaces', 'Custom radius curbing & urban streetscape units'],
    idealFor: 'Landscape Architects, Estates & Civic Plazas',
    image: ASSET_MAP.services[3]
  },
  {
    code: '05',
    title: 'Hand-Carved Marble Handicrafts & Heritage Art',
    tag: 'Artisan Atelier',
    summary: 'Celebrate traditional Indian stone mastery with hand-chiseled marble sculptures, classical busts, ornate jharokha wall niches, temple columns, and decorative urns that bring warmth and cultural provenance to interiors.',
    deliverables: ['One-of-a-kind hand-carved marble sculptures', 'Architectural jharokhas, jaalis & plinths', 'Custom patina & fine-honed artisanal finishes'],
    idealFor: 'Heritage Resorts, Collectors & Bespoke Villas',
    image: ASSET_MAP.services[4]
  },
  {
    code: '06',
    title: 'Global Export Logistics & Quality Assurance',
    tag: 'Export Concierge',
    summary: 'End-to-end international trade management covering multi-point slab inspection, moisture-sealed ISPM-15 fumigated A-frame crating, container weight optimization, and seamless customs & phytosanitary documentation.',
    deliverables: ['ISPM-15 seaworthy timber crating & strapping', 'Pre-shipment quality & gloss-meter reports', 'FOB, CIF & port-to-door freight coordination'],
    idealFor: 'International Importers & Project Contractors',
    image: ASSET_MAP.services[5]
  }
];

/**
 * =========================================================================
 * 3. LEADERSHIP & MASTER ARTISANS TEAM DATA
 * =========================================================================
 */
const TEAM_DATA = [
  {
    name: 'Rajeshwar Patel',
    role: 'Founder & Managing Director',
    dept: 'Executive Strategy',
    bio: 'Over two decades leading quarry partnerships and international natural stone trade, guiding Tekton’s long-term vision of geological integrity and client-first craftsmanship.',
    image: ASSET_MAP.team[0]
  },
  {
    name: 'Ananya Deshmukh',
    role: 'Head of Global Exports',
    dept: 'International Trade',
    bio: 'Oversees container logistics, architectural specification support, and distributor relationships across Europe, the Middle East, and North America.',
    image: ASSET_MAP.team[1]
  },
  {
    name: 'Vikramaditya Rao',
    role: 'Chief Quarry Geologist',
    dept: 'Block Inspection',
    bio: 'Leads on-site block evaluation across South and West Indian quarries, ensuring mineral uniformity, structural soundness, and consistent vein harmony.',
    image: ASSET_MAP.team[2]
  },
  {
    name: 'Devendra Shilpkar',
    role: 'Master Stone Artisan',
    dept: 'Memorials & Handicrafts',
    bio: 'Third-generation sculptor directing our bespoke memorial engraving and hand-carved marble handicraft atelier with extraordinary attention to form and detail.',
    image: ASSET_MAP.team[3]
  }
];

/**
 * =========================================================================
 * UTILITY HELPERS — GRACEFUL OFFLINE-READY IMAGE FALLBACKS
 * =========================================================================
 */
function attachImageFallback(imgEl) {
  if (!imgEl) return;
  imgEl.onerror = function () {
    this.onerror = null;
    // Hide failed network image so the parent's rich procedural stone texture shows cleanly
    this.style.display = 'none';
  };
}

let toastTimeout = null;
function showToast(title, message) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-message').textContent = message;
  toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
  }, 4000);
}

/**
 * =========================================================================
 * INITIALIZATION
 * =========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
  try {
    initHeroAssets();
    initNavigation();
    initScrollProgressAndParallax();
    initHistoryTimeline();
    initServicesMatrix();
    initTeamGrid();
    initScrollRevealAndCounters();
    initCopyPhone();
  } catch (err) {
    console.error('Tekton About Us initialization error:', err);
  }
});

/* --- 1. HERO & BANNER VISUAL ASSETS --- */
function initHeroAssets() {
  const bannerImg = document.getElementById('about-banner-img');
  const mainImg = document.getElementById('about-hero-main');
  const secImg = document.getElementById('about-hero-secondary');

  if (bannerImg) {
    bannerImg.src = ASSET_MAP.hero.banner;
    attachImageFallback(bannerImg);
  }
  if (mainImg) {
    mainImg.src = ASSET_MAP.hero.main;
    attachImageFallback(mainImg);
  }
  if (secImg) {
    secImg.src = ASSET_MAP.hero.secondary;
    attachImageFallback(secImg);
  }
}

/* --- 2. STICKY HEADER & MOBILE DRAWER --- */
function initNavigation() {
  const header = document.getElementById('site-header');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  if (menuBtn && drawer) {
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
  }
}

/* --- 3. READING PROGRESS BAR, CONTINUOUS PARALLAX, SCROLL-SPY & BACK-TO-TOP --- */
function initScrollProgressAndParallax() {
  const progressBar = document.getElementById('scroll-progress');
  const bannerImg = document.getElementById('about-banner-img');
  const parallaxEls = Array.from(document.querySelectorAll('.parallax-el'));
  const scrollFloatEls = Array.from(document.querySelectorAll('.scroll-float'));
  const spyLinks = Array.from(document.querySelectorAll('.nav-spy-link'));
  const backToTopBtn = document.getElementById('back-to-top');
  const spySections = ['top', 'heritage', 'mission-vision', 'services', 'team']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  let ticking = false;

  function onScroll() {
    const scrollTop = window.scrollY;
    const winH = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight - winH;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = pct + '%';

    // Back-to-top button reveal
    if (backToTopBtn) {
      const showBtn = scrollTop > 480;
      backToTopBtn.classList.toggle('translate-y-16', !showBtn);
      backToTopBtn.classList.toggle('opacity-0', !showBtn);
      backToTopBtn.classList.toggle('pointer-events-none', !showBtn);
    }

    // Hero & Scroll-Float Continuous Parallax (Desktop)
    if (window.innerWidth >= 1024) {
      if (bannerImg && scrollTop < 750) {
        const bannerShift = scrollTop * 0.16;
        const bannerScale = 1.05 + (scrollTop * 0.00012);
        bannerImg.style.transform = 'translate3d(0, ' + bannerShift.toFixed(1) + 'px, 0) scale(' + bannerScale.toFixed(3) + ')';
      }

      if (scrollTop < 1500) {
        parallaxEls.forEach(el => {
          const speed = parseFloat(el.dataset.parallax || '0');
          el.style.transform = 'translate3d(0, ' + (scrollTop * speed).toFixed(1) + 'px, 0)';
        });
      }

      scrollFloatEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < winH && rect.bottom > 0) {
          const progress = (rect.top + rect.height / 2 - winH / 2) / winH;
          const range = parseFloat(el.dataset.scrollParallax || '12');
          el.style.transform = 'translate3d(0, ' + (progress * range).toFixed(1) + 'px, 0)';
        }
      });
    } else {
      if (bannerImg) bannerImg.style.transform = '';
      parallaxEls.forEach(el => { el.style.transform = ''; });
      scrollFloatEls.forEach(el => { el.style.transform = ''; });
    }

    // Active Navigation Scroll-Spy
    let currentId = 'top';
    const marker = scrollTop + winH * 0.35;
    spySections.forEach(sec => {
      if (sec.offsetTop <= marker) {
        currentId = sec.id;
      }
    });
    spyLinks.forEach(link => {
      link.classList.toggle('is-active', link.dataset.spy === currentId);
    });

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  onScroll();
}

/* --- 4. INTERACTIVE CHRONOLOGICAL HISTORY TIMELINE --- */
function initHistoryTimeline() {
  const tabsWrap = document.getElementById('timeline-tabs');
  const stage = document.getElementById('timeline-stage');
  let activeIndex = 0;

  function renderTabs(withReveal = false) {
    tabsWrap.innerHTML = HISTORY_CHAPTERS.map((ch, idx) => {
      const isCurrent = idx === activeIndex;
      const revealClass = withReveal ? `reveal stagger-${idx + 1}` : '';
      return `
        <button
          type="button"
          data-ch="${idx}"
          role="tab"
          aria-selected="${isCurrent}"
          class="timeline-tab ${revealClass} text-left p-4 sm:p-5 rounded-2xl hairline-all ${
            isCurrent
              ? 'is-active bg-white shadow-sm'
              : 'bg-alabaster/70 hover:bg-white/80 opacity-80 hover:opacity-100'
          }"
        >
          <span class="block text-[10px] font-semibold uppercase tracking-[0.22em] ${isCurrent ? 'text-bronze' : 'text-stonegrey'}">${ch.era}</span>
          <span class="block font-serif text-xl sm:text-2xl font-medium text-charcoal mt-1">${ch.year}</span>
        </button>
      `;
    }).join('');

    tabsWrap.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeIndex = parseInt(btn.dataset.ch, 10);
        renderTabs(false);
        renderStage();
      });
    });
  }

  function renderStage() {
    const ch = HISTORY_CHAPTERS[activeIndex];
    const highlightsHTML = ch.highlights
      .map(item => `
        <li class="flex items-start gap-2.5 text-sm text-charcoal">
          <span class="w-1.5 h-1.5 rounded-full bg-bronze mt-2 shrink-0"></span>
          <span>${item}</span>
        </li>
      `)
      .join('');

    stage.innerHTML = `
      <div class="timeline-stage-enter grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div class="lg:col-span-6 space-y-5">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-travertine text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
            ${ch.era} &bull; ${ch.subtitle}
          </div>
          <h3 class="font-serif text-3xl sm:text-4xl font-medium text-charcoal leading-tight">
            ${ch.title}
          </h3>
          <p class="text-sm sm:text-[15px] text-stonegrey leading-relaxed">
            ${ch.summary}
          </p>
          <ul class="space-y-2.5 pt-1">
            ${highlightsHTML}
          </ul>
          <div class="pt-4 hairline-t flex items-center gap-5">
            <div>
              <span class="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">${ch.statValue}</span>
              <span class="block text-[11px] uppercase tracking-[0.18em] text-stonegrey mt-0.5">${ch.statLabel}</span>
            </div>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="relative rounded-2xl overflow-hidden aspect-[4/3] bg-travertine hairline-all stone-fallback-warm">
            <img id="timeline-stage-img" src="${ch.image}" alt="${ch.title}" class="absolute inset-0 w-full h-full object-cover" />
            <div class="absolute bottom-4 left-4 right-4 z-10 px-4 py-3 rounded-xl bg-alabaster/92 backdrop-blur-md flex items-center justify-between">
              <span class="text-xs font-semibold text-charcoal">${ch.year}</span>
              <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">Tekton Heritage</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const img = document.getElementById('timeline-stage-img');
    if (img) attachImageFallback(img);
  }

  renderTabs(true);
  renderStage();
}

/* --- 5. INTERACTIVE SERVICES BLUEPRINT MATRIX --- */
function initServicesMatrix() {
  const navList = document.getElementById('service-nav-list');
  const detailPanel = document.getElementById('service-detail-panel');
  let activeIdx = 0;

  function renderNav(withReveal = false) {
    navList.innerHTML = SERVICES_DATA.map((svc, idx) => {
      const isCurr = idx === activeIdx;
      const revealClass = withReveal ? `reveal-left stagger-${idx + 1}` : '';
      return `
        <button
          type="button"
          data-svc="${idx}"
          role="tab"
          aria-selected="${isCurr}"
          class="service-nav-item ${revealClass} w-full text-left p-4 sm:p-5 rounded-2xl hairline-all ${
            isCurr ? 'is-active' : 'bg-alabaster/75 hover:bg-white/90'
          }"
        >
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3.5">
              <span class="font-serif text-xl font-semibold ${isCurr ? 'text-bronze' : 'text-stonegrey/70'}">${svc.code}</span>
              <span class="font-serif text-xl sm:text-2xl font-medium text-charcoal leading-snug">${svc.title}</span>
            </div>
            <svg class="w-4 h-4 shrink-0 transition-transform ${isCurr ? 'text-bronze translate-x-0.5' : 'text-stonegrey/50'}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>
          </div>
        </button>
      `;
    }).join('');

    navList.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeIdx = parseInt(btn.dataset.svc, 10);
        renderNav(false);
        renderDetail();
      });
    });
  }

  function renderDetail() {
    const svc = SERVICES_DATA[activeIdx];
    const deliverablesHTML = svc.deliverables
      .map(d => `
        <div class="flex items-start gap-2.5 p-3 rounded-xl bg-alabaster hairline-all text-xs sm:text-sm text-charcoal">
          <svg class="w-4 h-4 text-bronze shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>
          <span>${d}</span>
        </div>
      `)
      .join('');

    const waMsg = encodeURIComponent('Hello Tekton International, I would like to inquire about your ' + svc.title + ' service.');

    detailPanel.innerHTML = `
      <div class="timeline-stage-enter">
        <div class="relative h-60 sm:h-72 bg-travertine stone-fallback-slate overflow-hidden">
          <img id="service-detail-img" src="${svc.image}" alt="${svc.title}" class="absolute inset-0 w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent"></div>
          <div class="absolute bottom-5 left-6 right-6 z-10 text-alabaster">
            <span class="px-3 py-1 rounded-full bg-alabaster/92 text-charcoal text-[10px] font-semibold uppercase tracking-[0.2em]">${svc.code} &bull; ${svc.tag}</span>
            <h3 class="font-serif text-3xl sm:text-4xl font-medium mt-2.5">${svc.title}</h3>
          </div>
        </div>

        <div class="p-6 sm:p-8 space-y-6">
          <p class="text-sm sm:text-[15px] text-stonegrey leading-relaxed">
            ${svc.summary}
          </p>

          <div>
            <span class="block text-[10px] font-semibold uppercase tracking-[0.22em] text-stonegrey mb-3">Key Technical Deliverables</span>
            <div class="grid grid-cols-1 gap-2.5">
              ${deliverablesHTML}
            </div>
          </div>

          <div class="pt-5 hairline-t flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span class="block text-[10px] uppercase tracking-[0.2em] text-stonegrey">Ideal For</span>
              <span class="block text-xs font-semibold text-charcoal mt-0.5">${svc.idealFor}</span>
            </div>
            <a href="https://wa.me/917573950702?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-charcoal text-alabaster text-xs font-semibold uppercase tracking-[0.14em] hover:bg-bronze transition-colors">
              Inquire About Service
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/></svg>
            </a>
          </div>
        </div>
      </div>
    `;

    const img = document.getElementById('service-detail-img');
    if (img) attachImageFallback(img);
  }

  renderNav(true);
  renderDetail();
}

/* --- 6. LEADERSHIP & MASTER ARTISANS TEAM GRID --- */
function initTeamGrid() {
  const grid = document.getElementById('team-grid');

  grid.innerHTML = TEAM_DATA.map((member, idx) => `
    <article
      class="team-card reveal stagger-${idx + 1} group bg-white rounded-3xl overflow-hidden hairline-all shadow-sm hover:shadow-xl hover:shadow-charcoal/10 transition-all duration-400 cursor-pointer"
      data-team-idx="${idx}"
      tabindex="0"
    >
      <div class="relative aspect-[4/5] bg-travertine overflow-hidden stone-fallback-warm">
        <img src="${member.image}" alt="${member.name} — ${member.role}" class="team-card-img absolute inset-0 w-full h-full object-cover object-top" loading="lazy" />
        <div class="absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded-full bg-alabaster/92 backdrop-blur-sm text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal">
          ${member.dept}
        </div>
      </div>

      <div class="p-5 sm:p-6">
        <h3 class="font-serif text-2xl font-semibold text-charcoal group-hover:text-bronze transition-colors">${member.name}</h3>
        <p class="text-xs font-medium uppercase tracking-[0.14em] text-stonegrey mt-1">${member.role}</p>
        <div class="team-bio-drawer">
          <p class="text-xs sm:text-sm text-stonegrey leading-relaxed mt-3 pt-3 hairline-t">
            ${member.bio}
          </p>
        </div>
        <span class="inline-block lg:hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze mt-3">Tap to read bio</span>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('img').forEach(img => {
    attachImageFallback(img);
  });

  grid.querySelectorAll('.team-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('is-expanded');
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('is-expanded');
      }
    });
  });
}

/* --- 7. SCROLL REVEAL & ANIMATED COUNTERS --- */
function initScrollRevealAndCounters() {
  const revealSelector = '.reveal, .reveal-scale, .reveal-left, .reveal-right, .reveal-blur, .reveal-clip, .scroll-draw-line';
  const revealEls = Array.from(document.querySelectorAll(revealSelector));

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  // Safety check so elements already near viewport always reveal cleanly
  setTimeout(() => {
    const viewLimit = window.innerHeight * 1.15;
    revealEls.forEach(el => {
      if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top < viewLimit) {
        el.classList.add('is-visible');
        revealObserver.unobserve(el);
      }
    });
  }, 450);

  const counters = document.querySelectorAll('.count-up');
  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10) || 0;
      const duration = 1400;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target;
        }
      }

      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.35 });

  counters.forEach(c => counterObserver.observe(c));
}

/* --- 8. COPY PHONE NUMBER (IFRAME-SAFE) --- */
function initCopyPhone() {
  const copyBtn = document.getElementById('copy-phone-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', () => {
    const tempInput = document.createElement('input');
    tempInput.value = '+917573950702';
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      showToast('Number Copied', '+91 7573950702 copied to your clipboard.');
    } catch (e) {
      showToast('Export Desk', 'Call or WhatsApp us at +91 7573950702.');
    }
    document.body.removeChild(tempInput);
  });
}
