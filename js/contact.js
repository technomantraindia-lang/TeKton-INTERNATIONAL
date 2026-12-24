/**
 * =========================================================================
 * ASSET_MAP — LOCAL IMAGE PATH CONFIGURATION
 * Place 'image_4549e9.jpg' in the same folder as contact.html
 * =========================================================================
 */
const ASSET_MAP = {
  indiaBlueprint: 'image_4549e9.jpg'
};

/**
 * =========================================================================
 * 1. DATA DEFINITIONS
 * =========================================================================
 */
const INQUIRY_MODES = [
  {
    id: 'quote',
    num: '01',
    title: 'Slab & Container Quote',
    subtitle: 'FOB / CIF Wholesale & Project Lots',
    badge: 'Container & Bulk Orders'
  },
  {
    id: 'samples',
    num: '02',
    title: 'Curated Sample Box',
    subtitle: 'Physical Stone Chips via Air Courier',
    badge: '48h Express Dispatch'
  },
  {
    id: 'bespoke',
    num: '03',
    title: 'Memorials & Handicrafts',
    subtitle: 'Custom Monuments, Carvings & Pavers',
    badge: 'Artisan Commission'
  },
  {
    id: 'visit',
    num: '04',
    title: 'Studio / Quarry Visit',
    subtitle: 'In-Person or Live Video Block Audit',
    badge: 'Private Appointment'
  }
];

const POPULAR_STONES = [
  'Black Galaxy', 'Viscont White', 'Absolute Black', 'Imperial Gold',
  'Blue Dunes', 'Tan Brown', 'Alaska White', 'Hassan Green',
  'New Imperial Red', 'Black Forest', 'Paradiso Classic', 'Moon White'
];

const TEKTON_HUBS = [
  {
    id: 'ahmedabad',
    code: 'HUB 01',
    name: 'Corporate & Export Headquarters',
    city: 'Ahmedabad, Gujarat',
    gateway: 'Mundra & Kandla Seaports (~310 km)',
    specialty: 'Global Export Desk, Architectural Specifications, Sandstone & Paver Logistics',
    hours: 'Monday – Saturday • 09:30 AM – 08:00 PM IST',
    coordinates: '23.0225° N, 72.5714° E',
    spotLeft: '43.1%',
    spotTop: '45.5%',
    geoCoords: [72.57, 23.02],
    portCoords: [69.72, 22.83],
    portName: 'MUNDRA PORT'
  },
  {
    id: 'rajasthan',
    code: 'HUB 02',
    name: 'Marble, Sandstone & Handicraft Atelier',
    city: 'Kishangarh & Udaipur, Rajasthan',
    gateway: 'Mundra & Pipavav Seaports',
    specialty: 'White Marble Slabs, Hand-Carved Jharokhas, Sculptures & Landscape Sandstones',
    hours: 'Monday – Saturday • 10:00 AM – 07:00 PM IST',
    coordinates: '26.5867° N, 74.8560° E',
    spotLeft: '48.9%',
    spotTop: '35.8%',
    geoCoords: [74.85, 26.58],
    portCoords: [69.72, 22.83],
    portName: 'MUNDRA PORT'
  },
  {
    id: 'south',
    code: 'HUB 03',
    name: 'South India Granite & Monument Yard',
    city: 'Ongole & Bengaluru, South India',
    gateway: 'Chennai & Krishnapatnam Seaports',
    specialty: 'Black Galaxy, Absolute Black, Gang-Saw Polishing Lines & Custom Memorial Monuments',
    hours: 'Monday – Saturday • 09:00 AM – 07:30 PM IST',
    coordinates: '15.5057° N, 80.0499° E',
    spotLeft: '49.6%',
    spotTop: '72.5%',
    geoCoords: [79.80, 14.80],
    portCoords: [80.27, 13.08],
    portName: 'Chennai Port'
  }
];

const FAQ_ITEMS = [
  {
    q: 'What is the Minimum Order Quantity (MOQ) for international export shipments?',
    a: 'For full container loads (FCL), our standard MOQ is one 20ft heavy-duty container (~450 m² at 20mm thickness, approx. 27 metric tons). We readily consolidate up to 4–5 different stone varieties, memorials, or pavers inside a single container.'
  },
  {
    q: 'How can we verify slab quality and vein consistency before container dispatch?',
    a: 'Every bundle is staged in our inspection bay prior to crating. We send high-resolution photographs, gloss-meter readings, and a live WhatsApp or Zoom video walkthrough of your exact numbered slabs before sealing the container.'
  },
  {
    q: 'Can architects order physical stone samples before specifying a project?',
    a: 'Yes. Select up to 5 varieties in our Curated Sample Box mode above. We dispatch calibrated 100×100mm or 150×150mm stone chips in Polished, Honed, Leather, or Flamed finishes worldwide via DHL/FedEx Express within 48 hours.'
  },
  {
    q: 'Do you fabricate custom memorial monuments and architectural carvings from CAD drawings?',
    a: 'Absolutely. Our Memorial & Handicrafts division manufactures bespoke European headstones, tiered ledgers, turned granite vases, and hand-carved marble jharokhas directly from your CAD files or reference sketches.'
  }
];

/**
 * =========================================================================
 * 2. APPLICATION STATE
 * =========================================================================
 */
const studioState = {
  mode: 'quote',
  selectedStones: new Set(['Black Galaxy', 'Viscont White']),
  thickness: '20mm',
  finish: 'Polished',
  container: '1x 20ft FCL (~450 m²)',
  incoterm: 'CIF Destination Port',
  port: '',
  sampleChips: new Set(['Black Galaxy', 'Viscont White', 'Imperial Gold']),
  courierAddress: '',
  bespokeCategory: 'Memorial Monument',
  bespokeDimensions: '',
  visitHub: 'Ahmedabad Export Headquarters',
  visitType: 'Live Video Slab Inspection',
  visitDate: ''
};

let toastTimer = null;
function showToast(title, message) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-message').textContent = message;
  toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
  }, 4000);
}

function copyTextSafe(text, label) {
  const temp = document.createElement('input');
  temp.value = text;
  document.body.appendChild(temp);
  temp.select();
  try {
    document.execCommand('copy');
    showToast('Copied to Clipboard', label);
  } catch (e) {
    showToast('Tekton Export Desk', text);
  }
  document.body.removeChild(temp);
}

/**
 * =========================================================================
 * 3. INITIALIZATION
 * =========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
  try {
    initNavigation();
    initScrollProgress();
    initLiveISTClock();
    initInquiryStudio();
    initHubsSwitcher();
    initFAQAccordion();
    initScrollReveal();
    document.getElementById('footer-year').textContent = new Date().getFullYear();
  } catch (err) {
    console.error('Tekton Contact Page initialization error:', err);
  }
});

/* --- 1. Sticky Header, Mobile Drawer & Quick Copy Buttons --- */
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

  document.getElementById('header-copy-btn')?.addEventListener('click', () => {
    copyTextSafe('+917573950702', '+91 7573950702 copied to your clipboard.');
  });
  document.getElementById('hero-copy-btn').addEventListener('click', () => {
    copyTextSafe('+917573950702', '+91 7573950702 copied to your clipboard.');
  });
}

/* --- 2. Scroll Progress & Orbital Logo Sync --- */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  const outerRings = Array.from(document.querySelectorAll('.globe-ring-outer'));
  const innerRings = Array.from(document.querySelectorAll('.globe-ring-inner'));

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = `${pct}%`;

    const cw = (scrollTop * 0.2) % 360;
    const ccw = -(scrollTop * 0.15) % 360;
    outerRings.forEach(r => { r.style.transform = `rotate(${cw.toFixed(1)}deg)`; });
    innerRings.forEach(r => { r.style.transform = `rotate(${ccw.toFixed(1)}deg)`; });
  }, { passive: true });
}

/* --- 3. Live India Standard Time (IST) Clock & Desk Status --- */
function initLiveISTClock() {
  const clockEl = document.getElementById('live-ist-clock');
  const badgeEl = document.getElementById('desk-status-badge');

  function updateClock() {
    try {
      const now = new Date();
      const istString = now.toLocaleTimeString('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      const hourIST = parseInt(istString.split(':')[0], 10);
      clockEl.textContent = `${istString} IST`;

      if (hourIST >= 9 && hourIST < 21) {
        badgeEl.textContent = 'Export Desk Online';
        badgeEl.className = 'px-3 py-1 rounded-full bg-tektonTeal/10 text-tektonTeal text-[10px] font-bold uppercase tracking-wider';
      } else {
        badgeEl.textContent = '24/7 Priority Queue';
        badgeEl.className = 'px-3 py-1 rounded-full bg-bronze/15 text-bronzeDark text-[10px] font-bold uppercase tracking-wider';
      }
    } catch (e) {
      clockEl.textContent = '09:30 – 20:00 IST';
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/* --- 4. Dynamic Architectural Specification Studio --- */
function initInquiryStudio() {
  const tabsWrap = document.getElementById('inquiry-mode-tabs');
  const bannerWrap = document.getElementById('mode-header-banner');
  const fieldsWrap = document.getElementById('dynamic-mode-fields');
  const briefBody = document.getElementById('live-brief-body');
  const form = document.getElementById('dynamic-contact-form');
  const errorBox = document.getElementById('dyn-form-error');

  function renderTabs() {
    tabsWrap.innerHTML = INQUIRY_MODES.map(m => {
      const active = m.id === studioState.mode;
      return `
        <button
          type="button"
          data-mode="${m.id}"
          role="tab"
          aria-selected="${active}"
          class="text-left p-4 sm:p-5 rounded-2xl hairline-all transition-all ${
            active
              ? 'bg-charcoal text-alabaster shadow-md'
              : 'bg-white text-charcoal hover:border-bronze'
          }"
        >
          <span class="block font-serif text-xl font-semibold ${active ? 'text-bronze' : 'text-stonegrey'}">${m.num}</span>
          <span class="block font-serif text-xl sm:text-2xl font-medium mt-0.5 leading-snug">${m.title}</span>
          <span class="block text-[11px] mt-1 ${active ? 'text-alabaster/75' : 'text-stonegrey'}">${m.subtitle}</span>
        </button>
      `;
    }).join('');

    tabsWrap.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        studioState.mode = btn.dataset.mode;
        renderTabs();
        renderModeFields();
        updateLiveBrief();
      });
    });
  }

  function renderModeFields() {
    const activeModeObj = INQUIRY_MODES.find(m => m.id === studioState.mode);
    bannerWrap.innerHTML = `
      <div>
        <span class="text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">${activeModeObj.num} &bull; ${activeModeObj.badge}</span>
        <h3 class="font-serif text-2xl sm:text-3xl font-medium text-charcoal mt-0.5">${activeModeObj.title}</h3>
      </div>
      <span class="px-3 py-1 rounded-full bg-travertine text-[11px] font-medium text-charcoal">Live Brief Synced</span>
    `;

    if (studioState.mode === 'quote') {
      const stonePills = POPULAR_STONES.map(s => {
        const sel = studioState.selectedStones.has(s);
        return `<button type="button" data-quote-stone="${s}" class="quote-stone-pill px-3 py-1.5 rounded-full text-xs font-medium transition-all ${sel ? 'bg-charcoal text-alabaster' : 'bg-alabaster text-stonegrey hairline-all hover:border-bronze'}">${sel ? '✓ ' : '+ '}${s}</button>`;
      }).join('');

      fieldsWrap.innerHTML = `
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Select Stone Varieties (Click to Toggle)</label>
          <div class="flex flex-wrap gap-1.5">${stonePills}</div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label for="q-thickness" class="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Thickness</label>
            <select id="q-thickness" class="w-full px-3.5 py-2.5 rounded-xl bg-alabaster hairline-all text-xs font-medium text-charcoal focus:outline-none focus:border-bronze">
              <option ${studioState.thickness === '18mm' ? 'selected' : ''}>18mm</option>
              <option ${studioState.thickness === '20mm' ? 'selected' : ''}>20mm</option>
              <option ${studioState.thickness === '30mm' ? 'selected' : ''}>30mm</option>
              <option ${studioState.thickness === 'Custom Cut-to-Size' ? 'selected' : ''}>Custom Cut-to-Size</option>
            </select>
          </div>
          <div>
            <label for="q-finish" class="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Surface Finish</label>
            <select id="q-finish" class="w-full px-3.5 py-2.5 rounded-xl bg-alabaster hairline-all text-xs font-medium text-charcoal focus:outline-none focus:border-bronze">
              <option ${studioState.finish === 'Polished' ? 'selected' : ''}>Polished</option>
              <option ${studioState.finish === 'Honed' ? 'selected' : ''}>Honed</option>
              <option ${studioState.finish === 'Leather' ? 'selected' : ''}>Leather</option>
              <option ${studioState.finish === 'Flamed' ? 'selected' : ''}>Flamed</option>
            </select>
          </div>
          <div>
            <label for="q-container" class="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Estimated Volume</label>
            <select id="q-container" class="w-full px-3.5 py-2.5 rounded-xl bg-alabaster hairline-all text-xs font-medium text-charcoal focus:outline-none focus:border-bronze">
              <option ${studioState.container === '1x 20ft FCL (~450 m²)' ? 'selected' : ''}>1x 20ft FCL (~450 m²)</option>
              <option ${studioState.container === '2–5x 20ft FCL' ? 'selected' : ''}>2–5x 20ft FCL</option>
              <option ${studioState.container === '40ft High-Cube (Pavers/Tiles)' ? 'selected' : ''}>40ft High-Cube (Pavers/Tiles)</option>
              <option ${studioState.container === 'Custom LCL / Project Lot' ? 'selected' : ''}>Custom LCL / Project Lot</option>
            </select>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="q-port" class="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Destination Port &amp; Country *</label>
            <input id="q-port" type="text" value="${studioState.port}" placeholder="e.g. Jebel Ali (UAE), Singapore, Busan" class="w-full px-4 py-2.5 rounded-xl bg-alabaster hairline-all text-sm text-charcoal focus:outline-none focus:border-bronze" />
          </div>
          <div>
            <label for="q-incoterm" class="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Trade Incoterm</label>
            <select id="q-incoterm" class="w-full px-4 py-2.5 rounded-xl bg-alabaster hairline-all text-sm text-charcoal focus:outline-none focus:border-bronze">
              <option ${studioState.incoterm === 'CIF Destination Port' ? 'selected' : ''}>CIF Destination Port</option>
              <option ${studioState.incoterm === 'FOB Indian Port' ? 'selected' : ''}>FOB Indian Port</option>
              <option ${studioState.incoterm === 'EXW Factory Yard' ? 'selected' : ''}>EXW Factory Yard</option>
            </select>
          </div>
        </div>
      `;

      fieldsWrap.querySelectorAll('.quote-stone-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          const st = btn.dataset.quoteStone;
          if (studioState.selectedStones.has(st)) studioState.selectedStones.delete(st);
          else studioState.selectedStones.add(st);
          renderModeFields();
          updateLiveBrief();
        });
      });
      document.getElementById('q-thickness').addEventListener('change', e => { studioState.thickness = e.target.value; updateLiveBrief(); });
      document.getElementById('q-finish').addEventListener('change', e => { studioState.finish = e.target.value; updateLiveBrief(); });
      document.getElementById('q-container').addEventListener('change', e => { studioState.container = e.target.value; updateLiveBrief(); });
      document.getElementById('q-port').addEventListener('input', e => { studioState.port = e.target.value; updateLiveBrief(); });
      document.getElementById('q-incoterm').addEventListener('change', e => { studioState.incoterm = e.target.value; updateLiveBrief(); });

    } else if (studioState.mode === 'samples') {
      const chipPills = POPULAR_STONES.map(s => {
        const sel = studioState.sampleChips.has(s);
        return `<button type="button" data-chip-stone="${s}" class="chip-stone-pill px-3 py-1.5 rounded-full text-xs font-medium transition-all ${sel ? 'bg-tektonTeal text-white' : 'bg-alabaster text-stonegrey hairline-all hover:border-tektonTeal'}">${sel ? '✓ ' : '+ '}${s}</button>`;
      }).join('');

      fieldsWrap.innerHTML = `
        <div>
          <div class="flex items-center justify-between mb-2">
            <label class="text-xs font-semibold uppercase tracking-wider text-charcoal">Choose Up to 5 Stone Sample Chips</label>
            <span class="text-[11px] font-semibold text-tektonTeal">${studioState.sampleChips.size} / 5 Selected</span>
          </div>
          <div class="flex flex-wrap gap-1.5">${chipPills}</div>
        </div>
        <div>
          <label for="s-address" class="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Courier Delivery City, Postal Code &amp; Country *</label>
          <input id="s-address" type="text" value="${studioState.courierAddress}" placeholder="e.g. Dubai Design District, Bldg 4, UAE" class="w-full px-4 py-3 rounded-xl bg-alabaster hairline-all text-sm text-charcoal focus:outline-none focus:border-bronze" />
        </div>
      `;

      fieldsWrap.querySelectorAll('.chip-stone-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          const st = btn.dataset.chipStone;
          if (studioState.sampleChips.has(st)) {
            studioState.sampleChips.delete(st);
          } else {
            if (studioState.sampleChips.size >= 5) {
              showToast('Sample Box Limit', 'Maximum 5 stone chips per express courier box.');
              return;
            }
            studioState.sampleChips.add(st);
          }
          renderModeFields();
          updateLiveBrief();
        });
      });
      document.getElementById('s-address').addEventListener('input', e => { studioState.courierAddress = e.target.value; updateLiveBrief(); });

    } else if (studioState.mode === 'bespoke') {
      fieldsWrap.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="b-cat" class="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Commission Category</label>
            <select id="b-cat" class="w-full px-4 py-3 rounded-xl bg-alabaster hairline-all text-sm text-charcoal focus:outline-none focus:border-bronze">
              <option ${studioState.bespokeCategory === 'Memorial Monument' ? 'selected' : ''}>Memorial Monument</option>
              <option ${studioState.bespokeCategory === 'Hand-Carved Marble Handicraft / Jharokha' ? 'selected' : ''}>Hand-Carved Marble Handicraft / Jharokha</option>
              <option ${studioState.bespokeCategory === 'Landscape Sandstone & Radial Pavers' ? 'selected' : ''}>Landscape Sandstone &amp; Radial Pavers</option>
              <option ${studioState.bespokeCategory === 'Bookmatched Feature Wall' ? 'selected' : ''}>Bookmatched Feature Wall</option>
            </select>
          </div>
          <div>
            <label for="b-dims" class="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Approx. Dimensions / Quantity *</label>
            <input id="b-dims" type="text" value="${studioState.bespokeDimensions}" placeholder="e.g. 200x100cm Ledger, 25 Sets" class="w-full px-4 py-3 rounded-xl bg-alabaster hairline-all text-sm text-charcoal focus:outline-none focus:border-bronze" />
          </div>
        </div>
      `;
      document.getElementById('b-cat').addEventListener('change', e => { studioState.bespokeCategory = e.target.value; updateLiveBrief(); });
      document.getElementById('b-dims').addEventListener('input', e => { studioState.bespokeDimensions = e.target.value; updateLiveBrief(); });

    } else if (studioState.mode === 'visit') {
      fieldsWrap.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label for="v-hub" class="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Preferred Location</label>
            <select id="v-hub" class="w-full px-3.5 py-2.5 rounded-xl bg-alabaster hairline-all text-xs font-medium text-charcoal focus:outline-none focus:border-bronze">
              <option ${studioState.visitHub === 'Ahmedabad Export Headquarters' ? 'selected' : ''}>Ahmedabad Export Headquarters</option>
              <option ${studioState.visitHub === 'Rajasthan Marble & Carving Hub' ? 'selected' : ''}>Rajasthan Marble &amp; Carving Hub</option>
              <option ${studioState.visitHub === 'South India Granite Yard' ? 'selected' : ''}>South India Granite Yard</option>
            </select>
          </div>
          <div>
            <label for="v-type" class="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Session Format</label>
            <select id="v-type" class="w-full px-3.5 py-2.5 rounded-xl bg-alabaster hairline-all text-xs font-medium text-charcoal focus:outline-none focus:border-bronze">
              <option ${studioState.visitType === 'Live Video Slab Inspection' ? 'selected' : ''}>Live Video Slab Inspection</option>
              <option ${studioState.visitType === 'In-Person Showroom Visit' ? 'selected' : ''}>In-Person Showroom Visit</option>
              <option ${studioState.visitType === 'On-Site Quarry Block Audit' ? 'selected' : ''}>On-Site Quarry Block Audit</option>
            </select>
          </div>
          <div>
            <label for="v-date" class="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">Preferred Date *</label>
            <input id="v-date" type="date" value="${studioState.visitDate}" class="w-full px-3.5 py-2.5 rounded-xl bg-alabaster hairline-all text-xs font-medium text-charcoal focus:outline-none focus:border-bronze" />
          </div>
        </div>
      `;
      document.getElementById('v-hub').addEventListener('change', e => { studioState.visitHub = e.target.value; updateLiveBrief(); });
      document.getElementById('v-type').addEventListener('change', e => { studioState.visitType = e.target.value; updateLiveBrief(); });
      document.getElementById('v-date').addEventListener('change', e => { studioState.visitDate = e.target.value; updateLiveBrief(); });
    }
  }

  function buildBriefLines() {
    const name = document.getElementById('dyn-name')?.value.trim() || 'Prospective Partner';
    const company = document.getElementById('dyn-company')?.value.trim() || 'Not specified';
    const contact = document.getElementById('dyn-phone')?.value.trim() || document.getElementById('dyn-email')?.value.trim() || 'Pending';
    const modeTitle = INQUIRY_MODES.find(m => m.id === studioState.mode)?.title || 'Specification';

    const rows = [
      { label: 'Inquiry Mode', value: modeTitle },
      { label: 'Client / Firm', value: `${name} (${company})` },
      { label: 'Contact', value: contact }
    ];

    if (studioState.mode === 'quote') {
      rows.push({ label: 'Selected Stones', value: Array.from(studioState.selectedStones).join(', ') || 'Select stones on left' });
      rows.push({ label: 'Spec & Volume', value: `${studioState.thickness} • ${studioState.finish} • ${studioState.container}` });
      rows.push({ label: 'Destination', value: `${studioState.port || 'Port TBD'} (${studioState.incoterm})` });
    } else if (studioState.mode === 'samples') {
      rows.push({ label: 'Sample Chips', value: Array.from(studioState.sampleChips).join(', ') || 'None selected' });
      rows.push({ label: 'Courier Destination', value: studioState.courierAddress || 'Address pending' });
    } else if (studioState.mode === 'bespoke') {
      rows.push({ label: 'Commission Type', value: studioState.bespokeCategory });
      rows.push({ label: 'Dimensions / Qty', value: studioState.bespokeDimensions || 'To be specified' });
    } else if (studioState.mode === 'visit') {
      rows.push({ label: 'Hub & Format', value: `${studioState.visitHub} — ${studioState.visitType}` });
      rows.push({ label: 'Preferred Date', value: studioState.visitDate || 'Date pending' });
    }

    return rows;
  }

  function updateLiveBrief() {
    const rows = buildBriefLines();
    briefBody.innerHTML = rows.map(r => `
      <div class="p-3 rounded-xl bg-alabaster hairline-all">
        <span class="block text-[10px] uppercase tracking-wider text-stonegrey">${r.label}</span>
        <span class="block text-xs font-semibold text-charcoal mt-0.5 leading-snug">${r.value}</span>
      </div>
    `).join('');
  }

  document.querySelectorAll('.live-sync-input').forEach(el => {
    el.addEventListener('input', updateLiveBrief);
  });

  document.getElementById('copy-brief-btn').addEventListener('click', () => {
    const summaryText = buildBriefLines().map(r => `${r.label}: ${r.value}`).join(' | ');
    copyTextSafe(summaryText, 'Architectural specification brief copied to clipboard.');
  });

  document.getElementById('send-brief-whatsapp').addEventListener('click', () => {
    const summaryText = buildBriefLines().map(r => `• ${r.label}: ${r.value}`).join('\n');
    const notes = document.getElementById('dyn-notes').value.trim();
    const fullMsg = `Hello Tekton International,\n\n${summaryText}${notes ? `\n• Notes: ${notes}` : ''}`;
    window.open(`https://wa.me/917573950702?text=${encodeURIComponent(fullMsg)}`, '_blank', 'noopener,noreferrer');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('dyn-name').value.trim();
    const email = document.getElementById('dyn-email').value.trim();
    const phone = document.getElementById('dyn-phone').value.trim();

    if (!name || (!email && !phone)) {
      errorBox.textContent = 'Please provide your Full Name and either an Email Address or WhatsApp/Phone Number.';
      errorBox.classList.remove('hidden');
      return;
    }

    errorBox.classList.add('hidden');
    const modeTitle = INQUIRY_MODES.find(m => m.id === studioState.mode)?.title || 'Inquiry';
    const contactLine = [name, email, phone].filter(Boolean).join(', ');
    const details = buildBriefLines().map(r => `${r.label}: ${r.value}`).join('\n');
    const notes = document.getElementById('dyn-notes').value.trim();
    window.open(`https://wa.me/917573950702?text=${encodeURIComponent(`Hello Tekton International,\n${modeTitle}\nFrom: ${contactLine}\n${details}${notes ? `\nNotes: ${notes}` : ''}`)}`, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp', `Thank you, ${name}. Press send in WhatsApp to deliver your message.`);
    form.reset();
    updateLiveBrief();
  });

  renderTabs();
  renderModeFields();
  updateLiveBrief();
}

/* --- 5. Interactive India Stone Hubs & Port Blueprint Switcher --- */
function initHubsSwitcher() {
  const listWrap = document.getElementById('hub-selector-list');
  const stageWrap = document.getElementById('hub-detail-stage');
  let activeHubIdx = 0;
  let cachedCountries = null;

  function renderHubList() {
    listWrap.innerHTML = TEKTON_HUBS.map((hub, idx) => {
      const isCurr = idx === activeHubIdx;
      return `
        <button
          type="button"
          data-hub="${idx}"
          class="hub-card text-left p-5 rounded-2xl hairline-all ${isCurr ? 'is-active' : 'bg-white/75 hover:bg-white'}"
        >
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-bold uppercase tracking-[0.22em] ${isCurr ? 'text-bronze' : 'text-stonegrey'}">${hub.code}</span>
            <span class="text-[11px] font-medium text-tektonTeal">${hub.city}</span>
          </div>
          <h3 class="font-serif text-2xl font-medium text-charcoal mt-1">${hub.name}</h3>
          <p class="text-xs text-stonegrey mt-1.5 line-clamp-2">${hub.specialty}</p>
        </button>
      `;
    }).join('');

    listWrap.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeHubIdx = parseInt(btn.dataset.hub, 10);
        renderHubList();
        renderHubStage();
      });
    });
  }

  function populateD3Blueprint(svgEl) {
    if (!svgEl || !window.d3) return;
    const projection = d3.geoEquirectangular().center([82.5, 21.5]).scale(780).translate([480, 275]);
    const geoPath = d3.geoPath().projection(projection);

    // Graticule lines
    const gratGroup = svgEl.querySelector('#bp-d3-graticule');
    if (gratGroup) {
      const lons = [55, 65, 75, 85, 95, 105];
      const lats = [8, 16, 24, 32, 40];
      let gHtml = '<g stroke="rgba(130,118,100,0.22)" stroke-width="0.65">';
      lons.forEach(lon => {
        const p = projection([lon, 20]);
        gHtml += `<line x1="${p[0].toFixed(1)}" y1="10" x2="${p[0].toFixed(1)}" y2="530" />`;
      });
      lats.forEach(lat => {
        const p = projection([80, lat]);
        gHtml += `<line x1="10" y1="${p[1].toFixed(1)}" x2="950" y2="${p[1].toFixed(1)}" />`;
      });
      gHtml += '</g>';
      gratGroup.innerHTML = gHtml;
    }

    // Draw projected pins & transit corridors matching image_4549e9.jpg
    const markersGroup = svgEl.querySelector('#bp-d3-markers');
    if (markersGroup) {
      const [mundraX, mundraY] = projection([69.72, 22.83]);
      const [ahmX, ahmY] = projection([72.57, 23.02]);
      const [kishX, kishY] = projection([74.85, 26.58]);
      const [udaiX, udaiY] = projection([73.71, 24.58]);
      const [ongX, ongY] = projection([79.2, 15.2]);
      const [chenX, chenY] = projection([80.27, 13.08]);

      markersGroup.innerHTML = `
        <!-- Transit Logistics Pipeline Corridors -->
        <path d="M ${mundraX} ${mundraY} Q ${(mundraX + ahmX) / 2} ${ahmY - 10} ${ahmX} ${ahmY} Q ${ahmX - 4} ${(ahmY + ongY) / 2} ${ongX} ${ongY} Q ${(ongX + chenX) / 2} ${chenY + 8} ${chenX} ${chenY}" fill="none" stroke="#1F6F6D" stroke-width="2" stroke-dasharray="4 3" />
        <path d="M ${kishX} ${kishY} L ${udaiX} ${udaiY} L ${ahmX} ${ahmY}" fill="none" stroke="#A88958" stroke-width="1.3" stroke-dasharray="3 3" />

        <!-- North India Stone Hubs -->
        <circle cx="${kishX}" cy="${kishY}" r="4.5" fill="#B58E54" stroke="#FFFFFF" stroke-width="1.2" />
        <text x="${kishX - 8}" y="${kishY + 4}" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#2A2622">Kishangarh</text>
        <circle cx="${udaiX}" cy="${udaiY}" r="4.5" fill="#B58E54" stroke="#FFFFFF" stroke-width="1.2" />
        <text x="${udaiX - 8}" y="${udaiY - 4}" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#2A2622">Udaipur</text>
        <text x="${mundraX - 4}" y="${mundraY - 42}" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="600" fill="#3A352F">North India</text>
        <text x="${mundraX - 4}" y="${mundraY - 30}" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="600" fill="#3A352F">Stone Hubs</text>

        <!-- Mundra Port -->
        <g transform="translate(${mundraX}, ${mundraY})">
          <path d="M 0 0 C -6 -8 -10 -13 -10 -19 A 10 10 0 1 1 10 -19 C 10 -13 6 -8 0 0 Z" fill="#1F6F6D" stroke="#FFFFFF" stroke-width="1.5" />
          <circle cx="0" cy="-19" r="3.5" fill="#FFFFFF" />
        </g>
        <text x="${mundraX - 14}" y="${mundraY + 6}" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#1A1918">MUNDRA PORT</text>
        <text x="${mundraX - 14}" y="${mundraY + 19}" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="500" fill="#4A443D">Seaport Link</text>

        <!-- Ahmedabad Corporate & Export HQ -->
        <g transform="translate(${ahmX}, ${ahmY})">
          <path d="M 0 0 C -6 -8 -10 -13 -10 -19 A 10 10 0 1 1 10 -19 C 10 -13 6 -8 0 0 Z" fill="#B58E54" stroke="#FFFFFF" stroke-width="1.5" />
          <circle cx="0" cy="-19" r="3.5" fill="#FFFFFF" />
        </g>
        <text x="${ahmX + 14}" y="${ahmY + 6}" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#1A1918">AHMEDABAD</text>
        <text x="${ahmX + 14}" y="${ahmY + 19}" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="500" fill="#4A443D">Corporate &amp; Export HQ</text>

        <!-- Ongole & Bengaluru Granite Yards -->
        <circle cx="${ongX}" cy="${ongY}" r="4.5" fill="#1F6F6D" stroke="#FFFFFF" stroke-width="1.2" />
        <text x="${ongX - 10}" y="${ongY + 4}" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600" fill="#1A1918">Ongole &amp; Bengaluru</text>
        <text x="${ongX - 10}" y="${ongY + 16}" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="500" fill="#4A443D">Granite Yards</text>

        <!-- Chennai Port -->
        <circle cx="${chenX}" cy="${chenY}" r="5" fill="#1F6F6D" stroke="#FFFFFF" stroke-width="1.4" />
        <text x="${chenX + 10}" y="${chenY + 4}" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1A1918">Chennai Port</text>
        <text x="${chenX + 10}" y="${chenY + 16}" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="500" fill="#4A443D">South India Seaport</text>
      `;
    }

    const countriesGroup = svgEl.querySelector('#bp-d3-countries');
    if (!countriesGroup || !window.topojson) return;

    const paintCountries = (features) => {
      countriesGroup.innerHTML = features.map(feat => {
        const isIndia = String(feat.id || '').padStart(3, '0') === '356';
        const dAttr = geoPath(feat);
        return dAttr ? `<path d="${dAttr}" class="${isIndia ? 'bp-india' : 'bp-country'}" />` : '';
      }).join('');
    };

    if (cachedCountries) {
      paintCountries(cachedCountries);
    } else {
      fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
        .then(r => r.json())
        .then(world => {
          cachedCountries = topojson.feature(world, world.objects.countries).features;
          paintCountries(cachedCountries);
        })
        .catch(() => {});
    }
  }

  function renderHubStage() {
    const hub = TEKTON_HUBS[activeHubIdx];

    const hotspotsHTML = TEKTON_HUBS.map((h, idx) => {
      const isCurr = idx === activeHubIdx;
      return `
        <button
          type="button"
          data-spot-idx="${idx}"
          aria-label="Select ${h.name} (${h.city})"
          title="${h.name} — ${h.city}"
          style="left: ${h.spotLeft}; top: ${h.spotTop};"
          class="blueprint-hotspot ${isCurr ? 'is-active' : ''}"
        >
          <span class="blueprint-hotspot-ring"></span>
          <span class="w-3 h-3 rounded-full ${isCurr ? 'bg-bronze ring-2 ring-white shadow' : 'bg-charcoal/70 ring-2 ring-white/80'}"></span>
        </button>
      `;
    }).join('');

    stageWrap.innerHTML = `
      <div class="panel-fade-in space-y-6">
        <div class="flex flex-wrap items-start justify-between gap-4 pb-4 hairline-b">
          <div>
            <span class="text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">${hub.code} &bull; ${hub.coordinates}</span>
            <h3 class="font-serif text-3xl sm:text-4xl font-medium text-charcoal mt-1">${hub.name}</h3>
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-stonegrey mt-1">${hub.city}</p>
          </div>
          <span class="px-3.5 py-1.5 rounded-full bg-travertine text-xs font-semibold text-charcoal">${hub.gateway}</span>
        </div>

        <!-- Tekton International — India Operations & Port Blueprint -->
        <div class="blueprint-frame hairline-all shadow-sm">
          <!-- High-Resolution Cartographic Image (image_4549e9.jpg) -->
          <img
            id="india-blueprint-img"
            src="${ASSET_MAP.indiaBlueprint}"
            alt="Tekton International India Operations and Port Blueprint"
            class="relative z-10 w-full h-full object-cover block"
          />

          <!-- Seamless D3 Cartographic Blueprint (Shown automatically if image_4549e9.jpg is not in local directory) -->
          <svg id="india-blueprint-svg" viewBox="0 0 960 540" class="hidden w-full h-full block select-none" role="img" aria-label="Tekton International India Operations and Port Blueprint">
            <defs>
              <linearGradient id="indiaGoldMapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#E7CFA3" />
                <stop offset="52%" stop-color="#CFA972" />
                <stop offset="100%" stop-color="#B0874E" />
              </linearGradient>
            </defs>
            <rect width="960" height="540" fill="#F4EFE4" />
            <g id="bp-d3-graticule"></g>
            <g id="bp-d3-countries"></g>
            <text x="315" y="340" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-style="italic" font-weight="600" letter-spacing="0.16em" fill="rgba(45,52,50,0.5)">ARABIAN</text>
            <text x="315" y="354" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-style="italic" font-weight="600" letter-spacing="0.16em" fill="rgba(45,52,50,0.5)">SEA</text>
            <text x="655" y="315" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-style="italic" font-weight="600" letter-spacing="0.16em" fill="rgba(45,52,50,0.5)">BAY OF</text>
            <text x="655" y="329" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-style="italic" font-weight="600" letter-spacing="0.16em" fill="rgba(45,52,50,0.5)">BENGAL</text>
            <text x="480" y="502" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-style="italic" font-weight="600" letter-spacing="0.26em" fill="rgba(45,52,50,0.5)">INDIAN OCEAN</text>
            <g id="bp-d3-markers"></g>

            <!-- Top-Left Brand Wordmark -->
            <g transform="translate(36, 56)">
              <text x="0" y="0" font-family="Cormorant Garamond, Georgia, serif" font-size="30" font-weight="700" letter-spacing="0.06em" fill="#2A2622">TEKTON</text>
              <text x="2" y="16" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="600" letter-spacing="0.34em" fill="#4A443D">INTERNATIONAL</text>
            </g>

            <!-- Top-Center Legend Pill -->
            <g transform="translate(328, 18)">
              <rect x="0" y="0" width="304" height="32" rx="8" fill="#F8F5EE" fill-opacity="0.95" stroke="#D5CCB9" stroke-width="0.9" />
              <circle cx="22" cy="16" r="5" fill="#B58E54" />
              <text x="33" y="19.5" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="#2A2622">Corporate &amp; Stone Hubs</text>
              <circle cx="186" cy="16" r="5" fill="#1F6F6D" />
              <text x="197" y="19.5" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="#2A2622">Major Seaports</text>
            </g>

            <!-- Top-Right Blueprint Title -->
            <g transform="translate(924, 54)" text-anchor="end">
              <text x="0" y="0" font-family="Cormorant Garamond, Georgia, serif" font-size="22" font-weight="600" letter-spacing="0.04em" fill="#2A2622">INDIA OPERATIONS</text>
              <text x="0" y="23" font-family="Cormorant Garamond, Georgia, serif" font-size="22" font-weight="600" letter-spacing="0.04em" fill="#2A2622">&amp; PORT BLUEPRINT</text>
            </g>

            <!-- Bottom-Left Compass Rose -->
            <g transform="translate(96, 444)">
              <circle cx="0" cy="0" r="32" fill="#F8F5EE" fill-opacity="0.78" stroke="#9C8F7C" stroke-width="0.9" />
              <circle cx="0" cy="0" r="25" fill="none" stroke="#9C8F7C" stroke-width="0.6" stroke-dasharray="2 2" />
              <polygon points="0,-32 6,-6 0,0" fill="#6E6252" />
              <polygon points="0,-32 -6,-6 0,0" fill="#B5A895" />
              <polygon points="0,32 6,6 0,0" fill="#B5A895" />
              <polygon points="0,32 -6,6 0,0" fill="#6E6252" />
              <polygon points="32,0 6,6 0,0" fill="#6E6252" />
              <polygon points="32,0 6,-6 0,0" fill="#B5A895" />
              <polygon points="-32,0 -6,6 0,0" fill="#B5A895" />
              <polygon points="-32,0 -6,-6 0,0" fill="#6E6252" />
              <text x="0" y="-36" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="11" font-weight="700" fill="#4A443D">N</text>
              <text x="0" y="45" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="11" font-weight="700" fill="#4A443D">S</text>
              <text x="41" y="4" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="11" font-weight="700" fill="#4A443D">E</text>
              <text x="-41" y="4" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="11" font-weight="700" fill="#4A443D">W</text>
            </g>

            <!-- Bottom-Right Scale & Pipeline Caption -->
            <g transform="translate(745, 488)">
              <rect x="0" y="0" width="175" height="4" fill="#B58E54" />
              <rect x="44" y="0" width="44" height="4" fill="#F8F5EE" stroke="#9C8F7C" stroke-width="0.5" />
              <rect x="132" y="0" width="43" height="4" fill="#F8F5EE" stroke="#9C8F7C" stroke-width="0.5" />
              <text x="88" y="18" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="600" fill="#4A443D">Transit Logistics Corridor: Quarry to Port Pipeline</text>
            </g>

            <rect x="10" y="10" width="940" height="520" rx="12" fill="none" stroke="#9C8F7C" stroke-width="1" />
          </svg>

          <!-- Interactive Hub Pin Overlays -->
          ${hotspotsHTML}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div class="p-4 rounded-xl bg-alabaster hairline-all">
            <span class="block text-[10px] uppercase tracking-wider text-stonegrey">Division Specialization</span>
            <span class="block font-semibold text-charcoal mt-1 leading-relaxed">${hub.specialty}</span>
          </div>
          <div class="p-4 rounded-xl bg-alabaster hairline-all">
            <span class="block text-[10px] uppercase tracking-wider text-stonegrey">Operating Schedule</span>
            <span class="block font-semibold text-charcoal mt-1 leading-relaxed">${hub.hours}</span>
          </div>
        </div>

        <div class="pt-4 hairline-t flex flex-wrap items-center justify-between gap-3">
          <a href="tel:+917573950702" class="text-xs font-semibold text-charcoal hover:text-bronze transition-colors">
            Direct Hub Line: +91 7573950702 &rarr;
          </a>
          <a href="#specification-studio" class="px-5 py-2.5 rounded-full bg-charcoal text-alabaster text-xs font-semibold uppercase tracking-wider hover:bg-bronze transition-colors">
            Schedule Visit / Video Audit
          </a>
        </div>
      </div>
    `;

    // Fallback smoothly to D3 blueprint if local image file isn't present in browser sandbox
    const bpImg = document.getElementById('india-blueprint-img');
    const bpSvg = document.getElementById('india-blueprint-svg');
    if (bpImg && bpSvg) {
      bpImg.onerror = () => {
        bpImg.classList.add('hidden');
        bpSvg.classList.remove('hidden');
        populateD3Blueprint(bpSvg);
      };
    }

    // Bind interactive map hotspot clicks
    stageWrap.querySelectorAll('.blueprint-hotspot').forEach(btn => {
      btn.addEventListener('click', () => {
        activeHubIdx = parseInt(btn.dataset.spotIdx, 10);
        renderHubList();
        renderHubStage();
      });
    });
  }

  renderHubList();
  renderHubStage();
}

/* --- 6. Interactive FAQ Accordion --- */
function initFAQAccordion() {
  const wrap = document.getElementById('faq-accordion');
  wrap.innerHTML = FAQ_ITEMS.map((item, idx) => `
    <div class="faq-item bg-white rounded-2xl hairline-all overflow-hidden transition-colors ${idx === 0 ? 'is-open' : ''}">
      <button type="button" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none">
        <span class="font-serif text-xl sm:text-2xl font-medium text-charcoal">${item.q}</span>
        <span class="faq-icon text-2xl font-light text-stonegrey transition-transform duration-300 shrink-0">+</span>
      </button>
      <div class="faq-answer px-6">
        <p class="pb-5 text-sm text-stonegrey leading-relaxed hairline-t pt-4">
          ${item.a}
        </p>
      </div>
    </div>
  `).join('');

  wrap.querySelectorAll('.faq-item button').forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.faq-item');
      const wasOpen = parent.classList.contains('is-open');
      wrap.querySelectorAll('.faq-item').forEach(el => el.classList.remove('is-open'));
      if (!wasOpen) parent.classList.add('is-open');
    });
  });
}

/* --- 7. Scroll Reveal Observer --- */
function initScrollReveal() {
  const els = Array.from(document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale'));
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  els.forEach(el => observer.observe(el));

  setTimeout(() => {
    els.forEach(el => {
      if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top < window.innerHeight * 1.1) {
        el.classList.add('is-visible');
        observer.unobserve(el);
      }
    });
  }, 450);
}
