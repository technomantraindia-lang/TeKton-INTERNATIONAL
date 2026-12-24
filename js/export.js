/**
 * =========================================================================
 * 1. ALL EXPORT SERVICES DATA
 * =========================================================================
 */
const EXPORT_SERVICES = [
  {
    code: '01',
    title: 'Full-Container & LCL Stone Exports',
    badge: '20ft & 40ft FCL',
    desc: 'High-payload 20ft heavy-duty containers (~27 MT) and multi-variety mixed loads combining granite slabs, cut-to-size tiles, pavers, and monuments in a single shipment.'
  },
  {
    code: '02',
    title: 'ISPM-15 Fumigated A-Frame Crating',
    badge: 'Zero-Breakage Standard',
    desc: 'Heat-treated, internationally certified timber A-frames and closed wooden crates reinforced with steel strapping, foam edge-guards, and moisture-barrier poly sheeting.'
  },
  {
    code: '03',
    title: 'Live Pre-Shipment Digital Slab Audit',
    badge: '100% Transparency',
    desc: 'Before container sealing, buyers receive high-resolution photos and HD video walkthroughs of every numbered slab bundle, gloss-meter reading, and thickness check.'
  },
  {
    code: '04',
    title: 'EXW, FOB, CIF & CFR Trade Terms',
    badge: 'Flexible Incoterms',
    desc: 'Seamless freight execution from Mundra, Kandla, Chennai, Krishnapatnam, and Tuticorin ports to any destination seaport across Asia, the Middle East, Europe, and the Americas.'
  },
  {
    code: '05',
    title: 'Complete Export & Customs Documentation',
    badge: 'Fast Port Clearance',
    desc: 'Accurate Commercial Invoices, Packing Lists, Bills of Lading, Certificates of Origin (COO), Phytosanitary Certificates, and Fumigation Certificates prepared prior to vessel sailing.'
  },
  {
    code: '06',
    title: 'Break-Bulk Rough Blocks & Monument Lots',
    badge: 'Quarry-Direct Lots',
    desc: 'Dressed gang-saw granite blocks and custom-carved memorial monument containers tailored for wholesale stone yards, fabrication factories, and civic infrastructure.'
  }
];

/**
 * =========================================================================
 * 2. HOW WE EXPORT — 6-STAGE WORKFLOW DATA
 * =========================================================================
 */
const EXPORT_PIPELINE = [
  {
    step: '01',
    title: 'Specification & Live Quarry Selection',
    duration: 'Days 1 – 3',
    summary: 'Share your required stone varieties, finishes (Polished, Honed, Leather, Flamed), thickness, and destination port. Our quarry geologists reserve matching blocks and send live lot photos.',
    checkpoints: ['Color & vein consistency verification', 'Proforma Invoice & vessel schedule lock', 'Optional physical sample box dispatch via air courier']
  },
  {
    step: '02',
    title: 'Multi-Wire Cutting & Calibration',
    duration: 'Days 4 – 10',
    summary: 'Selected blocks are sliced on precision multi-wire diamond gang-saws and calibrated to exact 18mm, 20mm, or 30mm architectural thickness tolerances.',
    checkpoints: ['Automated thickness calibration (+/- 0.5mm)', 'Sequential bookmatching for feature walls', 'Vacuum epoxy resin strengthening']
  },
  {
    step: '03',
    title: 'Mirror Polishing & Custom Fabrication',
    duration: 'Days 11 – 16',
    summary: 'Slabs pass through 16-head Italian polishing lines for 95+ gloss reflectivity, while memorials, pavers, and handicrafts undergo CNC and master artisan finishing.',
    checkpoints: ['Digital gloss-meter & surface flatness check', 'Edge profiling, flaming, or hand engraving', 'Individual slab numbering & barcode tagging']
  },
  {
    step: '04',
    title: 'Buyer Video Audit & Quality Sign-Off',
    duration: 'Days 17 – 18',
    summary: 'Every finished slab bundle or monument crate is staged in our inspection bay for dry-lay photography and live video approval by your procurement team.',
    checkpoints: ['Bundle-by-bundle HD photo & video report', 'Dimensional & squareness verification', 'Formal buyer dispatch sign-off']
  },
  {
    step: '05',
    title: 'ISPM-15 Crating & Container Stuffing',
    duration: 'Days 19 – 21',
    summary: 'Approved bundles are loaded onto fumigated ISPM-15 wooden A-frames with protective plastic interleaving, heavy steel tension straps, and timber bracing inside 20ft containers.',
    checkpoints: ['ISPM-15 heat-treatment stamp & certificate', 'Axle-balanced 27 MT container stuffing', 'Container seal & loading photo documentation']
  },
  {
    step: '06',
    title: 'Customs Clearance & Ocean Transit',
    duration: 'Days 22+',
    summary: 'Our export logistics desk clears Indian port customs and dispatches full shipping documents (BL, COO, Phytosanitary, Packing List) for smooth destination port clearance.',
    checkpoints: ['Real-time vessel & container tracking', 'Courier & digital dispatch of original BL/COO', 'Dedicated destination arrival support']
  }
];

/**
 * =========================================================================
 * 3. ASIA EXPORT MAP DESTINATIONS & MARITIME CORRIDORS DATA
 * =========================================================================
 */
const ASIA_REGIONS = [
  { id: 'all', label: 'All Asia (10)' },
  { id: 'gcc', label: 'Middle East / GCC' },
  { id: 'sea', label: 'Southeast Asia' },
  { id: 'east', label: 'East Asia' },
  { id: 'south', label: 'South & Central Asia' }
];

const ASIA_PORTS = [
  {
    id: 'dubai',
    city: 'Dubai (Jebel Ali)',
    shortLabel: 'Dubai',
    country: 'United Arab Emirates',
    region: 'gcc',
    regionLabel: 'Middle East / GCC',
    coords: [55.27, 25.20],
    labelOffset: [10, 4],
    labelAnchor: 'start',
    waypoints: [[69.72, 22.83], [63.5, 23.4], [58.2, 25.4], [55.27, 25.20]],
    shipAt: [62.2, 23.8],
    shipAngle: -10,
    originPort: 'Mundra / Kandla Port (West India)',
    transitTime: '4 – 6 Days Sea Transit',
    topStones: ['Black Galaxy', 'Viscont White', 'Imperial Gold', 'Tan Brown'],
    applications: 'Luxury villas, commercial towers, hospitality lobbies & landscape pavers.'
  },
  {
    id: 'riyadh',
    city: 'Dammam & Jeddah',
    shortLabel: 'Dammam',
    country: 'Saudi Arabia',
    region: 'gcc',
    regionLabel: 'Middle East / GCC',
    coords: [50.10, 26.43],
    labelOffset: [-10, 3],
    labelAnchor: 'end',
    waypoints: [[69.72, 22.83], [62.8, 24.0], [56.6, 26.3], [52.4, 26.7], [50.10, 26.43]],
    originPort: 'Mundra / Kandla Port (West India)',
    transitTime: '6 – 9 Days Sea Transit',
    topStones: ['Moon White', 'Steel Grey', 'New Imperial Red', 'Alaska White'],
    applications: 'Mega urban developments, mosque courtyards, cladding & granite flooring.'
  },
  {
    id: 'doha',
    city: 'Doha (Hamad Port)',
    shortLabel: 'Doha',
    country: 'Qatar',
    region: 'gcc',
    regionLabel: 'Middle East / GCC',
    coords: [51.53, 25.28],
    labelOffset: [8, -12],
    labelAnchor: 'start',
    waypoints: [[69.72, 22.83], [63.2, 23.7], [56.8, 26.0], [53.2, 25.8], [51.53, 25.28]],
    originPort: 'Mundra Port (West India)',
    transitTime: '5 – 7 Days Sea Transit',
    topStones: ['Black Forest', 'Blue Dunes', 'Astoria Ivory', 'Absolute Black'],
    applications: 'Architectural feature walls, bookmatched interiors & civic plazas.'
  },
  {
    id: 'colombo',
    city: 'Colombo',
    shortLabel: 'Colombo',
    country: 'Sri Lanka',
    region: 'south',
    regionLabel: 'South & Central Asia',
    coords: [79.86, 6.93],
    labelOffset: [-10, 5],
    labelAnchor: 'end',
    waypoints: [[80.27, 13.08], [81.6, 9.8], [80.8, 6.3], [79.86, 6.93]],
    originPort: 'Tuticorin / Chennai Port (South India)',
    transitTime: '2 – 3 Days Sea Transit',
    topStones: ['P White', 'Rosy Pink', 'Chima Pink', 'Hassan Green'],
    applications: 'Boutique resorts, coastal residences, stairs & exterior sandstone paving.'
  },
  {
    id: 'klang',
    city: 'Port Klang & Bangkok',
    shortLabel: 'Port Klang',
    country: 'Malaysia & Thailand',
    region: 'sea',
    regionLabel: 'Southeast Asia',
    coords: [101.39, 3.00],
    labelOffset: [-10, 4],
    labelAnchor: 'end',
    waypoints: [[80.27, 13.08], [88.5, 9.2], [96.5, 5.8], [101.39, 3.00]],
    shipAt: [89.5, 8.6],
    shipAngle: 20,
    originPort: 'Chennai / Tuticorin Port (South India)',
    transitTime: '7 – 10 Days Sea Transit',
    topStones: ['Black Galaxy', 'Paradiso Classic', 'Colonial Gold', 'Surf Green'],
    applications: 'Hotel countertops, resort walkways & memorial monument stonework.'
  },
  {
    id: 'singapore',
    city: 'Singapore',
    shortLabel: 'Singapore',
    country: 'Singapore',
    region: 'sea',
    regionLabel: 'Southeast Asia',
    coords: [103.82, 1.35],
    labelOffset: [10, 6],
    labelAnchor: 'start',
    waypoints: [[80.27, 13.08], [89.0, 8.2], [97.5, 4.6], [101.6, 2.2], [103.82, 1.35]],
    originPort: 'Chennai Port (South India)',
    transitTime: '6 – 8 Days Sea Transit',
    topStones: ['Viscont White', 'Absolute Black', 'Steel Grey', 'Monte Cristo'],
    applications: 'High-rise condominiums, commercial interiors & calibrated cut-to-size tiles.'
  },
  {
    id: 'hcmc',
    city: 'Ho Chi Minh & Hai Phong',
    shortLabel: 'Ho Chi Minh',
    country: 'Vietnam',
    region: 'sea',
    regionLabel: 'Southeast Asia',
    coords: [106.70, 10.78],
    labelOffset: [10, 4],
    labelAnchor: 'start',
    waypoints: [[80.27, 13.08], [90.0, 7.8], [98.5, 3.8], [103.9, 1.2], [106.2, 6.2], [106.70, 10.78]],
    originPort: 'Chennai Port (South India)',
    transitTime: '9 – 12 Days Sea Transit',
    topStones: ['Tan Brown', 'New Kashmir White', 'Volcanic Red', 'Magic Black'],
    applications: 'Residential towers, kitchen islands & architectural stone distribution.'
  },
  {
    id: 'xiamen',
    city: 'Xiamen & Shanghai',
    shortLabel: 'Xiamen',
    country: 'China',
    region: 'east',
    regionLabel: 'East Asia',
    coords: [118.08, 24.48],
    labelOffset: [-10, 3],
    labelAnchor: 'end',
    waypoints: [[80.27, 13.08], [91.0, 7.5], [99.0, 3.4], [104.2, 1.3], [110.5, 11.5], [115.2, 19.5], [118.08, 24.48]],
    originPort: 'Chennai / Krishnapatnam Port',
    transitTime: '12 – 15 Days Sea Transit',
    topStones: ['Black Galaxy', 'Absolute Black (W)', 'New Imperial Red', 'Hassan Green'],
    applications: 'Rough gang-saw blocks, monument blanks & wholesale slab distribution.'
  },
  {
    id: 'busan',
    city: 'Busan',
    shortLabel: 'Busan',
    country: 'South Korea',
    region: 'east',
    regionLabel: 'East Asia',
    coords: [129.07, 35.18],
    labelOffset: [10, 3],
    labelAnchor: 'start',
    waypoints: [[80.27, 13.08], [91.5, 7.2], [99.5, 3.1], [104.5, 1.4], [112.0, 12.0], [120.5, 22.5], [125.8, 30.2], [129.07, 35.18]],
    shipAt: [124.2, 27.6],
    shipAngle: -52,
    originPort: 'Chennai Port (South India)',
    transitTime: '15 – 18 Days Sea Transit',
    topStones: ['Black Impala', 'Pearl Black', 'Bengal Black', 'P White'],
    applications: 'Precision memorial monuments, flamed exterior pavers & building cladding.'
  },
  {
    id: 'tokyo',
    city: 'Tokyo & Yokohama',
    shortLabel: 'Tokyo',
    country: 'Japan',
    region: 'east',
    regionLabel: 'East Asia',
    coords: [139.69, 35.68],
    labelOffset: [10, 4],
    labelAnchor: 'start',
    waypoints: [[80.27, 13.08], [92.0, 6.9], [100.0, 2.9], [104.8, 1.5], [113.5, 12.5], [123.5, 22.0], [132.5, 29.5], [139.69, 35.68]],
    shipAt: [130.5, 27.5],
    shipAngle: -38,
    originPort: 'Chennai / Tuticorin Port',
    transitTime: '17 – 21 Days Sea Transit',
    topStones: ['Absolute Black (W)', 'Bengal Black', 'Black Impala', 'Viscont White'],
    applications: 'High-precision granite memorials, temple stonework & civic architecture.'
  }
];

/**
 * =========================================================================
 * TOAST NOTIFICATION HELPER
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
  }, 4200);
}

/**
 * =========================================================================
 * INITIALIZATION
 * =========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
  try {
    initNavigation();
    initScrollLogoAndProgress();
    initExportServices();
    initExportPipeline();
    initAsiaExportMap();
    initContainerPlanner();
    initScrollReveal();
    initExportForm();
    document.getElementById('footer-year').textContent = new Date().getFullYear();
  } catch (err) {
    console.error('Tekton Export Page initialization error:', err);
  }
});

/* --- 1. STICKY HEADER & MOBILE DRAWER --- */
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
}

/* --- 2. SCROLL-DRIVEN TEKTON GLOBE LOGO & PROGRESS BAR --- */
function initScrollLogoAndProgress() {
  const progressBar = document.getElementById('scroll-progress');
  const heroOrbitCW = document.getElementById('hero-orbit-cw');
  const heroOrbitCCW = document.getElementById('hero-orbit-ccw');
  const angleReadout = document.getElementById('scroll-angle-readout');
  const smallOuterRings = Array.from(document.querySelectorAll('.globe-ring-outer'));
  const smallInnerRings = Array.from(document.querySelectorAll('.globe-ring-inner'));
  const floatingBtn = document.getElementById('floating-globe-btn');
  const floatingPct = document.getElementById('floating-scroll-pct');

  floatingBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  let ticking = false;

  function updateOnScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    progressBar.style.width = `${pct}%`;

    // Rotate orbital rings of the Tekton Globe Logo based on scroll position
    const cwDeg = (scrollTop * 0.22) % 360;
    const ccwDeg = -(scrollTop * 0.16) % 360;

    if (heroOrbitCW) heroOrbitCW.style.transform = `rotate(${cwDeg.toFixed(1)}deg)`;
    if (heroOrbitCCW) heroOrbitCCW.style.transform = `rotate(${ccwDeg.toFixed(1)}deg)`;
    if (angleReadout) angleReadout.textContent = `${Math.round(cwDeg)}\u00B0 ORBIT`;

    smallOuterRings.forEach(ring => {
      ring.style.transform = `rotate(${cwDeg.toFixed(1)}deg)`;
    });
    smallInnerRings.forEach(ring => {
      ring.style.transform = `rotate(${ccwDeg.toFixed(1)}deg)`;
    });

    // Show floating bottom-left scroll-logo compass after scrolling past hero
    const showFloating = scrollTop > 380;
    floatingBtn.classList.toggle('translate-y-16', !showFloating);
    floatingBtn.classList.toggle('opacity-0', !showFloating);
    floatingBtn.classList.toggle('pointer-events-none', !showFloating);
    if (floatingPct) floatingPct.textContent = `${Math.round(pct)}%`;

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateOnScroll);
      ticking = true;
    }
  }, { passive: true });

  updateOnScroll();
}

/* --- 3. RENDER ALL 6 EXPORT SERVICES CARDS --- */
function initExportServices() {
  const grid = document.getElementById('export-services-grid');
  grid.innerHTML = EXPORT_SERVICES.map((svc, idx) => `
    <article class="reveal bg-white rounded-3xl p-7 hairline-all shadow-sm hover:shadow-xl hover:shadow-charcoal/8 hover:border-bronze/45 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between" style="transition-delay: ${idx * 60}ms;">
      <div>
        <div class="flex items-center justify-between gap-3 mb-5">
          <span class="font-serif text-3xl font-semibold text-bronze">${svc.code}</span>
          <span class="px-3 py-1 rounded-full bg-travertine text-[10px] font-semibold uppercase tracking-[0.18em] text-tektonTeal">${svc.badge}</span>
        </div>
        <h3 class="font-serif text-2xl sm:text-[26px] font-medium text-charcoal leading-snug">
          ${svc.title}
        </h3>
        <p class="text-sm text-stonegrey leading-relaxed mt-3">
          ${svc.desc}
        </p>
      </div>
      <div class="pt-5 mt-6 hairline-t flex items-center justify-between text-xs">
        <span class="font-medium text-stonegrey">Tekton Export Standard</span>
        <a href="#export-inquiry" class="font-semibold text-charcoal hover:text-bronze transition-colors inline-flex items-center gap-1">
          Inquire
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/></svg>
        </a>
      </div>
    </article>
  `).join('');
}

/* --- 4. HOW WE EXPORT — INTERACTIVE 6-STAGE PIPELINE --- */
function initExportPipeline() {
  const bar = document.getElementById('export-pipeline-bar');
  const detail = document.getElementById('export-pipeline-detail');
  let activeStage = 0;

  function renderBar() {
    bar.innerHTML = EXPORT_PIPELINE.map((item, idx) => {
      const isCurr = idx === activeStage;
      return `
        <button
          type="button"
          data-stage="${idx}"
          class="export-step-card text-left p-4 rounded-2xl hairline-all ${
            isCurr ? 'is-active' : 'bg-white/75 hover:bg-white'
          }"
        >
          <div class="flex items-center justify-between">
            <span class="font-serif text-2xl font-semibold ${isCurr ? 'text-bronze' : 'text-stonegrey'}">${item.step}</span>
            <span class="text-[10px] font-semibold uppercase tracking-wider ${isCurr ? 'text-tektonTeal' : 'text-stonegrey/75'}">${item.duration}</span>
          </div>
          <p class="text-xs sm:text-[13px] font-semibold text-charcoal mt-2 leading-snug line-clamp-2">${item.title}</p>
        </button>
      `;
    }).join('');

    bar.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeStage = parseInt(btn.dataset.stage, 10);
        renderBar();
        renderDetail();
      });
    });
  }

  function renderDetail() {
    const st = EXPORT_PIPELINE[activeStage];
    const checkpointsHTML = st.checkpoints
      .map(cp => `<div class="flex items-start gap-2.5 p-3.5 rounded-xl bg-alabaster hairline-all text-xs sm:text-sm text-charcoal"><svg class="w-4 h-4 text-tektonTeal shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg><span>${cp}</span></div>`)
      .join('');

    detail.innerHTML = `
      <div class="stage-fade-in grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7 space-y-4">
          <div class="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-travertine text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
            Stage ${st.step} of 06 &bull; ${st.duration}
          </div>
          <h3 class="font-serif text-3xl sm:text-4xl font-medium text-charcoal leading-tight">
            ${st.title}
          </h3>
          <p class="text-sm sm:text-base text-stonegrey leading-relaxed">
            ${st.summary}
          </p>
        </div>
        <div class="lg:col-span-5 space-y-2.5">
          <span class="block text-[10px] font-semibold uppercase tracking-[0.22em] text-stonegrey mb-2">Mandatory Quality Checkpoints</span>
          ${checkpointsHTML}
        </div>
      </div>
    `;
  }

  renderBar();
  renderDetail();
}

/* --- 5. INTERACTIVE ASIA EXPORT MAP (D3 REAL GEOGRAPHIC CARTOGRAPHY) --- */
function initAsiaExportMap() {
  const filtersWrap = document.getElementById('asia-region-filters');
  const graticuleLayer = document.getElementById('d3-graticule-layer');
  const countriesLayer = document.getElementById('d3-countries-layer');
  const lanesLayer = document.getElementById('d3-lanes-layer');
  const shipsLayer = document.getElementById('d3-ships-layer');
  const originsLayer = document.getElementById('d3-origins-layer');
  const portsLayer = document.getElementById('d3-ports-layer');
  const selectedLabel = document.getElementById('map-selected-label');
  const dossierWrap = document.getElementById('asia-port-dossier');

  let activeRegion = 'all';
  let activePortId = 'dubai';

  // Equirectangular projection calibrated identically to the Tekton Asia Trade Map (with safe offline fallback)
  const projection = window.d3
    ? d3.geoEquirectangular().center([88, 21]).scale(434).translate([500, 275])
    : function (coords) {
        const rad = Math.PI / 180;
        return [
          500 + 434 * (coords[0] - 88) * rad,
          275 - 434 * (coords[1] - 21) * rad
        ];
      };

  const geoPath = window.d3 ? d3.geoPath().projection(projection) : null;
  const lineGenerator = window.d3
    ? d3.line().x(d => projection(d)[0]).y(d => projection(d)[1]).curve(d3.curveCatmullRom.alpha(0.5))
    : function (pts) {
        return pts.map((pt, idx) => {
          const [x, y] = projection(pt);
          return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
        }).join(' ');
      };

  // 1. Render Nautical Coordinate Graticule & Degree Labels
  function renderGraticule() {
    const lons = [40, 60, 80, 100, 120, 140];
    const lats = [-10, 0, 10, 20, 30, 40, 50];
    let html = '<g stroke="rgba(130,118,100,0.22)" stroke-width="0.6">';

    lons.forEach(lon => {
      const pTop = projection([lon, 54]);
      const pBot = projection([lon, -15]);
      html += `<line x1="${pTop[0].toFixed(1)}" y1="10" x2="${pBot[0].toFixed(1)}" y2="550" />`;
      html += `<text x="${(pBot[0] + 4).toFixed(1)}" y="542" stroke="none" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="500" fill="#7D7262">${lon}&deg;</text>`;
    });

    lats.forEach(lat => {
      const pLeft = projection([22, lat]);
      const pRight = projection([154, lat]);
      html += `<line x1="10" y1="${pLeft[1].toFixed(1)}" x2="990" y2="${pRight[1].toFixed(1)}" />`;
      const label = lat === 0 ? '0&deg;' : `${Math.abs(lat)}&deg;`;
      html += `<text x="16" y="${(pLeft[1] - 3).toFixed(1)}" stroke="none" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="500" fill="#7D7262">${label}</text>`;
      html += `<text x="984" y="${(pRight[1] - 3).toFixed(1)}" text-anchor="end" stroke="none" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="500" fill="#7D7262">${label}</text>`;
    });

    html += '</g>';
    graticuleLayer.innerHTML = html;
  }

  // 2. Load Real Geographic Country Boundaries via World Atlas TopoJSON
  async function loadWorldBoundaries() {
    if (!geoPath || !window.topojson) return;
    try {
      const resp = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
      if (!resp.ok) throw new Error('TopoJSON fetch failed');
      const world = await resp.json();
      const countries = topojson.feature(world, world.objects.countries).features;

      // Map numeric ISO codes to regional corridors for interactive clicking
      const countryToPort = {
        '784': 'dubai',     // UAE
        '682': 'riyadh',    // Saudi Arabia
        '634': 'doha',      // Qatar
        '144': 'colombo',   // Sri Lanka
        '458': 'klang',     // Malaysia
        '764': 'klang',     // Thailand
        '702': 'singapore', // Singapore
        '704': 'hcmc',      // Vietnam
        '156': 'xiamen',    // China
        '410': 'busan',     // South Korea
        '392': 'tokyo'      // Japan
      };

      countriesLayer.innerHTML = countries.map(feat => {
        const idStr = String(feat.id || '').padStart(3, '0');
        const isIndia = idStr === '356';
        const mappedPort = countryToPort[idStr] || '';
        const dAttr = geoPath(feat);
        if (!dAttr) return '';
        return `<path d="${dAttr}" class="${isIndia ? 'map-country-india' : 'map-country'}" ${mappedPort ? `data-country-port="${mappedPort}" style="cursor:pointer;"` : ''} />`;
      }).join('');

      countriesLayer.querySelectorAll('[data-country-port]').forEach(pathEl => {
        pathEl.addEventListener('click', () => {
          activePortId = pathEl.dataset.countryPort;
          renderInteractiveMapLayers();
          renderPortDossier();
        });
      });
    } catch (e) {
      console.warn('Could not fetch external TopoJSON map boundaries:', e);
    }
  }

  // Helper: Teardrop Pin SVG Markup
  function createTeardropPin(x, y, fillColor) {
    return `
      <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)})">
        <path d="M 0 0 C -5 -6 -8 -10 -8 -14.5 A 8 8 0 1 1 8 -14.5 C 8 -10 5 -6 0 0 Z" fill="${fillColor}" stroke="#FFFFFF" stroke-width="1.4" filter="url(#pillShadow)" />
        <circle cx="0" cy="-14.5" r="2.8" fill="#FFFFFF" />
      </g>
    `;
  }

  // Helper: Miniature Cargo Vessel Icon
  function createCargoShip(lonLat, angleDeg) {
    const [x, y] = projection(lonLat);
    return `
      <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angleDeg})">
        <polygon points="-10,1 10,1 7,4.5 -8,4.5" fill="#2F3B3A" />
        <rect x="-6" y="-2" width="3.2" height="2.8" fill="#1F6F6D" />
        <rect x="-2.2" y="-2.5" width="3.4" height="3.3" fill="#B58E54" />
        <rect x="1.8" y="-2" width="3.2" height="2.8" fill="#1F6F6D" />
        <rect x="5.6" y="-3.5" width="2.2" height="4.3" fill="#FFFFFF" stroke="#2F3B3A" stroke-width="0.5" />
      </g>
    `;
  }

  // 3. Render India Origin Pins (Mundra & Chennai)
  function renderOriginPins() {
    const [mx, my] = projection([69.72, 22.83]);
    const [cx, cy] = projection([80.27, 13.08]);

    originsLayer.innerHTML = `
      ${createTeardropPin(mx, my, '#B58E54')}
      <text x="${(mx - 11).toFixed(1)}" y="${(my + 8).toFixed(1)}" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700" fill="#5A421E">MUNDRA</text>
      <text x="${(mx - 11).toFixed(1)}" y="${(my + 19).toFixed(1)}" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" font-weight="600" fill="#4A443D">(West Coast)</text>

      ${createTeardropPin(cx, cy, '#B58E54')}
      <text x="${(cx + 11).toFixed(1)}" y="${(cy + 4).toFixed(1)}" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700" fill="#5A421E">CHENNAI</text>
      <text x="${(cx + 11).toFixed(1)}" y="${(cy + 15).toFixed(1)}" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" font-weight="600" fill="#4A443D">(East Coast)</text>
    `;
  }

  // 4. Render Shipping Lanes, Cargo Ships & Destination Pins
  function renderInteractiveMapLayers() {
    lanesLayer.innerHTML = ASIA_PORTS.map(port => {
      const inRegion = activeRegion === 'all' || port.region === activeRegion;
      const isSelected = port.id === activePortId;
      const dAttr = lineGenerator(port.waypoints);
      return `<path d="${dAttr}" class="shipping-lane ${isSelected ? 'is-active' : ''} ${!inRegion ? 'is-dimmed' : ''}" />`;
    }).join('');

    shipsLayer.innerHTML = ASIA_PORTS
      .filter(p => p.shipAt)
      .map(p => createCargoShip(p.shipAt, p.shipAngle))
      .join('');

    portsLayer.innerHTML = ASIA_PORTS.map(port => {
      const [px, py] = projection(port.coords);
      const inRegion = activeRegion === 'all' || port.region === activeRegion;
      const isSelected = port.id === activePortId;
      const [dx, dy] = port.labelOffset;
      const labelWidth = port.shortLabel.length * 6.4 + 14;
      const rectX = port.labelAnchor === 'end' ? px + dx - labelWidth : px + dx;
      const textX = rectX + labelWidth / 2;
      const rectY = py + dy - 11;

      return `
        <g class="port-pin-group ${!inRegion ? 'is-dimmed' : ''}" data-port-id="${port.id}" tabindex="0" role="button" aria-label="${port.city}, ${port.country}">
          ${isSelected ? `<circle cx="${px.toFixed(1)}" cy="${(py - 12).toFixed(1)}" r="13" fill="#1F6F6D" fill-opacity="0.25" class="port-pin-pulse" />` : ''}
          ${createTeardropPin(px, py, isSelected ? '#145250' : '#1F6F6D')}
          <g filter="url(#pillShadow)">
            <rect
              x="${rectX.toFixed(1)}"
              y="${rectY.toFixed(1)}"
              width="${labelWidth.toFixed(1)}"
              height="18"
              rx="4.5"
              fill="${isSelected ? '#1F6F6D' : '#FBF9F4'}"
              stroke="${isSelected ? '#1F6F6D' : '#CFC6B6'}"
              stroke-width="0.9"
              class="port-pin-badge"
            />
            <text
              x="${textX.toFixed(1)}"
              y="${(rectY + 12.5).toFixed(1)}"
              text-anchor="middle"
              font-family="Plus Jakarta Sans, sans-serif"
              font-size="9.5"
              font-weight="${isSelected ? '700' : '600'}"
              fill="${isSelected ? '#FFFFFF' : '#2A2622'}"
            >${port.shortLabel}</text>
          </g>
        </g>
      `;
    }).join('');

    portsLayer.querySelectorAll('.port-pin-group').forEach(node => {
      const selectHandler = () => {
        activePortId = node.dataset.portId;
        renderInteractiveMapLayers();
        renderPortDossier();
      };
      node.addEventListener('click', selectHandler);
      node.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectHandler();
        }
      });
    });
  }

  function renderRegionTabs() {
    filtersWrap.innerHTML = ASIA_REGIONS.map(reg => {
      const isCurr = reg.id === activeRegion;
      return `
        <button
          type="button"
          data-region="${reg.id}"
          role="tab"
          aria-selected="${isCurr}"
          class="px-3.5 py-2 rounded-full text-xs font-medium transition-all ${
            isCurr
              ? 'bg-charcoal text-alabaster shadow-sm'
              : 'bg-white text-stonegrey hairline-all hover:border-tektonTeal hover:text-charcoal'
          }"
        >
          ${reg.label}
        </button>
      `;
    }).join('');

    filtersWrap.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeRegion = btn.dataset.region;
        const visiblePorts = ASIA_PORTS.filter(p => activeRegion === 'all' || p.region === activeRegion);
        if (visiblePorts.length && !visiblePorts.some(p => p.id === activePortId)) {
          activePortId = visiblePorts[0].id;
        }
        renderRegionTabs();
        renderInteractiveMapLayers();
        renderPortDossier();
      });
    });
  }

  function renderPortDossier() {
    const port = ASIA_PORTS.find(p => p.id === activePortId) || ASIA_PORTS[0];
    if (selectedLabel) selectedLabel.textContent = port.city;

    const stonesHTML = port.topStones
      .map(st => `<span class="px-3 py-1.5 rounded-full bg-travertine text-xs font-medium text-charcoal">${st}</span>`)
      .join('');

    dossierWrap.innerHTML = `
      <div class="stage-fade-in space-y-6">
        <div>
          <div class="flex items-center justify-between gap-2">
            <span class="px-3 py-1 rounded-full bg-tektonTeal/10 text-[10px] font-semibold uppercase tracking-[0.2em] text-tektonTeal">${port.regionLabel}</span>
            <span class="text-xs font-semibold text-bronze">${port.transitTime}</span>
          </div>
          <h3 class="font-serif text-3xl sm:text-4xl font-medium text-charcoal mt-3 leading-tight">${port.city}</h3>
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-stonegrey mt-1">${port.country}</p>
        </div>

        <div class="p-4 rounded-2xl bg-alabaster hairline-all space-y-2">
          <span class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey">Primary Indian Departure Hub</span>
          <span class="block text-sm font-semibold text-charcoal">${port.originPort}</span>
        </div>

        <div>
          <span class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-2.5">Top Exported Tekton Stones</span>
          <div class="flex flex-wrap gap-2">
            ${stonesHTML}
          </div>
        </div>

        <div>
          <span class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-1.5">Regional Architectural Demand</span>
          <p class="text-sm text-stonegrey leading-relaxed">${port.applications}</p>
        </div>
      </div>

      <div class="pt-6 mt-6 hairline-t flex flex-col sm:flex-row gap-3">
        <button type="button" id="dossier-quote-btn" class="flex-1 py-3.5 px-5 rounded-full bg-charcoal text-alabaster text-xs font-semibold uppercase tracking-[0.14em] hover:bg-tektonTeal transition-colors">
          Quote CIF to ${port.city.split(' ')[0]}
        </button>
        <a href="https://wa.me/917573950702?text=${encodeURIComponent('Hello Tekton International, please share CIF export pricing to ' + port.city + ', ' + port.country + '.')}" target="_blank" rel="noopener noreferrer" class="py-3.5 px-5 rounded-full bg-travertine text-charcoal text-xs font-semibold uppercase tracking-[0.12em] text-center hover:bg-bronze hover:text-alabaster transition-colors">
          WhatsApp
        </a>
      </div>
    `;

    document.getElementById('dossier-quote-btn').addEventListener('click', () => {
      const portInput = document.getElementById('exp-port');
      const incotermSelect = document.getElementById('exp-incoterm');
      const specsInput = document.getElementById('exp-specs');
      if (portInput) portInput.value = `${port.city}, ${port.country}`;
      if (incotermSelect) incotermSelect.value = 'CIF Destination Port';
      if (specsInput && !specsInput.value.trim()) {
        specsInput.value = `Interested in ${port.topStones.slice(0, 2).join(' & ')} container shipment to ${port.city}.`;
      }
      document.getElementById('export-inquiry').scrollIntoView({ behavior: 'smooth' });
      showToast('Destination Pre-Filled', `${port.city}, ${port.country} added to your CIF export quote form.`);
    });
  }

  renderGraticule();
  renderOriginPins();
  renderRegionTabs();
  renderInteractiveMapLayers();
  renderPortDossier();
  loadWorldBoundaries();
}

/* --- 6. INTERACTIVE CONTAINER LOAD & INCOTERMS PLANNER --- */
function initContainerPlanner() {
  const contBtns = Array.from(document.querySelectorAll('.planner-cont-btn'));
  const thickBtns = Array.from(document.querySelectorAll('.planner-thick-btn'));
  const incoBtns = Array.from(document.querySelectorAll('.planner-inco-btn'));
  const sqmEl = document.getElementById('planner-sqm');
  const sqftEl = document.getElementById('planner-sqft');
  const cratesEl = document.getElementById('planner-crates');
  const incoBadge = document.getElementById('planner-inco-badge');
  const applyBtn = document.getElementById('apply-planner-btn');

  let containerType = '20ft';
  let thickness = '20';
  let incoterm = 'FOB Indian Port';

  const loadMatrix = {
    '20ft': {
      '18': { sqm: 500, sqft: '5,380', crates: '7 – 8' },
      '20': { sqm: 450, sqft: '4,840', crates: '7 – 8' },
      '30': { sqm: 300, sqft: '3,230', crates: '6 – 7' }
    },
    '40ft': {
      '18': { sqm: 520, sqft: '5,595', crates: '10 – 12' },
      '20': { sqm: 470, sqft: '5,060', crates: '10 – 12' },
      '30': { sqm: 315, sqft: '3,390', crates: '9 – 10' }
    }
  };

  function updatePlanner() {
    const stats = loadMatrix[containerType][thickness];
    sqmEl.innerHTML = `${stats.sqm} m&sup2;`;
    sqftEl.textContent = `~${stats.sqft} sq.ft`;
    cratesEl.textContent = stats.crates;
    incoBadge.textContent = incoterm;

    contBtns.forEach(btn => {
      const active = btn.dataset.container === containerType;
      btn.classList.toggle('bg-charcoal', active);
      btn.classList.toggle('text-alabaster', active);
      btn.classList.toggle('bg-alabaster', !active);
      btn.classList.toggle('text-charcoal', !active);
      btn.classList.toggle('hairline-all', !active);
    });

    thickBtns.forEach(btn => {
      const active = btn.dataset.thick === thickness;
      btn.classList.toggle('bg-charcoal', active);
      btn.classList.toggle('text-alabaster', active);
      btn.classList.toggle('bg-alabaster', !active);
      btn.classList.toggle('text-charcoal', !active);
      btn.classList.toggle('hairline-all', !active);
    });

    incoBtns.forEach(btn => {
      const active = btn.dataset.inco === incoterm;
      btn.classList.toggle('bg-charcoal', active);
      btn.classList.toggle('text-alabaster', active);
      btn.classList.toggle('bg-alabaster', !active);
      btn.classList.toggle('text-charcoal', !active);
      btn.classList.toggle('hairline-all', !active);
    });
  }

  contBtns.forEach(btn => btn.addEventListener('click', () => { containerType = btn.dataset.container; updatePlanner(); }));
  thickBtns.forEach(btn => btn.addEventListener('click', () => { thickness = btn.dataset.thick; updatePlanner(); }));
  incoBtns.forEach(btn => btn.addEventListener('click', () => { incoterm = btn.dataset.inco; updatePlanner(); }));

  applyBtn.addEventListener('click', () => {
    const stats = loadMatrix[containerType][thickness];
    const incotermSelect = document.getElementById('exp-incoterm');
    const specsInput = document.getElementById('exp-specs');
    if (incotermSelect) incotermSelect.value = incoterm;
    if (specsInput) {
      specsInput.value = `Container Plan: 1x ${containerType} FCL | Thickness: ${thickness}mm (~${stats.sqm} m\u00B2 / ${stats.crates} bundles) | Term: ${incoterm}.`;
    }
    document.getElementById('export-inquiry').scrollIntoView({ behavior: 'smooth' });
    showToast('Container Plan Applied', `${containerType} (${thickness}mm, ${incoterm}) pre-filled in the quote form.`);
  });

  updatePlanner();
}

/* --- 7. SCROLL REVEAL --- */
function initScrollReveal() {
  const revealEls = Array.from(document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale'));
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  revealEls.forEach(el => observer.observe(el));

  setTimeout(() => {
    revealEls.forEach(el => {
      if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top < window.innerHeight * 1.1) {
        el.classList.add('is-visible');
        observer.unobserve(el);
      }
    });
  }, 450);
}

/* --- 8. EXPORT QUOTATION FORM & COPY PHONE --- */
function initExportForm() {
  const form = document.getElementById('export-form');
  const errorBox = document.getElementById('exp-form-error');
  const copyBtn = document.getElementById('copy-phone-btn');

  copyBtn.addEventListener('click', () => {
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

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('exp-name').value.trim();
    const contact = document.getElementById('exp-contact').value.trim();
    const port = document.getElementById('exp-port').value.trim();
    const incoterm = document.getElementById('exp-incoterm').value;
    const specs = document.getElementById('exp-specs').value.trim();

    if (!name || !contact || !port || !specs) {
      errorBox.textContent = 'Please fill in your Name/Company, Email/WhatsApp, Destination Port, and Shipment Specifications.';
      errorBox.classList.remove('hidden');
      return;
    }

    errorBox.classList.add('hidden');
    window.open('https://wa.me/917573950702?text=' + encodeURIComponent(`Hello Tekton International, I need an export quotation.\nName: ${name}\nContact: ${contact}\nDestination port: ${port}\nTerms: ${incoterm}\nDetails: ${specs}`), '_blank', 'noopener');
    showToast('Opening WhatsApp', `Thank you, ${name}. Press send in WhatsApp to deliver your request.`);
    form.reset();
  });
}
