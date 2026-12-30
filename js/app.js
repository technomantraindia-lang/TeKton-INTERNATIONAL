/* Tekton International: home page. Product data lives in js/catalog-data.js */
(function () {
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t * t * (3 - 2 * t);
  const part = (p, a, b) => ease(clamp((p - a) / (b - a)));
  const press = (wrap, on) => wrap.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === on)));

  const COLOURS = { whites: ['White', '#e9e7e2'], blacks: ['Black and grey', '#1c1d1f'], golds: ['Gold and brown', '#c9a368'], reds: ['Red and pink', '#a8483d'], exotics: ['Green and multicolour', '#3b594d'] };
  const STONES = [
    ...SLAB_STONES.map(s => ({ ...s, mat: 'granite', img: getTektonSwatchSrc(s.name) })),
    ...MARBLE_STONES.map((s, i) => ({ ...s, mat: 'marble', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], img: `assets/marble/marble-${String(i + 1).padStart(2, '0')}.webp` }))
  ];
  // CSS variables resolve url() against the stylesheet, so pass absolute addresses
  const cssUrl = src => `url('${new URL(src, document.baseURI)}')`;
  const byName = n => STONES.find(s => s.name === n);

  let toastTimer;
  function toast(msg) {
    $('toast').textContent = msg;
    $('toast').classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('toast').classList.remove('show'), 3500);
  }

  /* ---------- Header ---------- */
  const menuBtn = $('mobile-menu-btn'), drawer = $('mobile-drawer');
  function setMenu(open) {
    drawer.classList.toggle('hidden', !open);
    $('icon-menu-open').classList.toggle('hidden', open);
    $('icon-menu-close').classList.toggle('hidden', !open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', () => setMenu(drawer.classList.contains('hidden')));
  drawer.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  $('footer-year').textContent = new Date().getFullYear();

  /* ---------- 1. Hero slab rack ---------- */
  const RACK = ['Red Multicolor', 'Viscont White', 'Hassan Green', 'Imperial Gold', 'Atlantico', 'Moon White', 'New Imperial Red', 'Monte Cristo', 'Black Marquino', 'Colombo Juprana'];
  const rack = $('rack'), N = RACK.length;
  rack.innerHTML = RACK.map(n => `<div class="slab" style="--img:${cssUrl(getTektonSwatchSrc(n))}"><i class="drop"></i><i class="face"></i><i class="edge"></i><i class="top"></i></div>`).join('');
  const slabs = [...rack.children];
  let target = 0, pos = calm ? 0 : -3.2, spread = 0, tilt = 0, tiltTo = 0, rackOn = true, touched = false, raf = 0;
  function drawRack() {
    const w = slabs[0].offsetWidth;
    slabs.forEach((el, i) => {
      let r = (((i - pos) % N) + N) % N;
      if (r > N - 1.5) r -= N;                       // slab leaving on the left
      const x = r < 0 ? r * w * 1.1 : r * w * (0.52 + spread * 0.22);
      const turn = r < 0 ? -34 + r * 40 : -34 + spread * 14;
      el.style.transform = `translate3d(${x}px,0,${-Math.max(r, 0) * 150 - (r < 0 ? r * 60 : 0)}px) rotateX(-8deg) rotateY(${turn + tilt}deg)`;
      el.style.opacity = r < 0 ? clamp(1 + r * 1.3) : clamp(6.2 - r);
      el.style.visibility = r > 6.3 ? 'hidden' : 'visible';
      el.style.zIndex = String(100 - Math.round(r * 10));
    });
  }
  function rackTick() {
    pos += (target - pos) * (calm ? 1 : 0.075);
    tilt += (tiltTo - tilt) * 0.08;
    drawRack();
    raf = rackOn && (Math.abs(target - pos) > 0.001 || Math.abs(tiltTo - tilt) > 0.02) ? requestAnimationFrame(rackTick) : 0;
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(rackTick); };
  function go(step) {
    target += step;
    $('rack-name').textContent = RACK[((target % N) + N) % N];
    wake();
  }
  const user = step => { touched = true; go(step); };
  $('rack-prev').addEventListener('click', () => user(-1));
  $('rack-next').addEventListener('click', () => user(1));
  $('rack-name').addEventListener('click', () => openStone(byName($('rack-name').textContent)));
  slabs.forEach((el, i) => el.addEventListener('click', () => {
    const r = (((i - target) % N) + N) % N;
    if (r === 0) openStone(byName(RACK[i])); else user(r);
  }));
  let swipeX = null;
  rack.addEventListener('pointerdown', e => { swipeX = e.clientX; });
  addEventListener('pointerup', e => {
    if (swipeX !== null && Math.abs(e.clientX - swipeX) > 45) user(e.clientX < swipeX ? 1 : -1);
    swipeX = null;
  });
  if (!calm && matchMedia('(hover: hover)').matches) $('hero').addEventListener('pointermove', e => { tiltTo = (e.clientX / innerWidth - 0.5) * 10; wake(); });
  if (!calm) setInterval(() => { if (!touched && rackOn && !document.hidden && !$('stone-modal').open) go(1); }, 3400);
  go(0);

  /* ---------- 2. Six lines ---------- */
  $('lines-photos').innerHTML = LINES.map((l, i) => `<div style="z-index:${i}"><img src="assets/photos/${l.photo}.webp" alt="${l.name}" ${i > 1 ? 'loading="lazy"' : ''}></div>`).join('');
  $('lines-list').innerHTML = LINES.map(l => `<li><button type="button">${l.name}</button><div class="more-in"><div><p>${l.text}</p><a href="products.html?line=${l.id}">See ${l.name.toLowerCase()}</a></div></div></li>`).join('');
  const photos = [...$('lines-photos').children], items = [...$('lines-list').children];
  function drawLines(p) {
    const t = p * (LINES.length - 0.35), phone = innerWidth <= 800;
    photos.forEach((el, i) => {
      const k = i === 0 ? 1 : ease(clamp((t - i + 0.45) / 0.5));
      el.style.clipPath = phone ? `inset(0 0 0 ${(1 - k) * 100}%)` : `inset(${(1 - k) * 100}% 0 0 0)`;
      el.style.visibility = k > 0 ? 'visible' : 'hidden';
      el.firstChild.style.transform = `scale(${1.16 - 0.12 * clamp((t - i + 0.5) / 1.5)})`;
    });
    const on = clamp(Math.floor(t + 0.2), 0, LINES.length - 1);
    items.forEach((li, i) => li.classList.toggle('on', i === on));
  }
  function goLine(i) {
    const s = $('lines'), room = s.offsetHeight - innerHeight, behavior = calm ? 'auto' : 'smooth';
    if (i < LINES.length) scrollTo({ top: s.offsetTop + room * clamp((i + 0.15) / (LINES.length - 0.35)), behavior });
    else $('process').scrollIntoView({ behavior });
  }
  items.forEach((li, i) => li.firstChild.addEventListener('click', () => goLine(i)));
  $('lines-next').addEventListener('click', () => goLine(items.findIndex(li => li.classList.contains('on')) + 1));

  /* ---------- 3. Block to crate ---------- */
  const STEPS = [
    ['The block', 'Chosen at the quarry for colour, pattern and soundness.'],
    ['The saw', 'Cut into slabs at the thickness you order.'],
    ['The finish', 'Polished, honed, leathered or flamed.'],
    ['The crate', 'Packed upright in timber, ready for the container.']
  ];
  $('story-steps').innerHTML = STEPS.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('');
  const steps = [...$('story-steps').children];
  // The 3D scene is heavy, so it loads only as the section comes near
  let scene3d = null, storyP = 0;
  const loadScript = src => new Promise((ok, fail) => document.head.append(Object.assign(document.createElement('script'), { src, onload: ok, onerror: fail })));
  new IntersectionObserver(([e], watch) => {
    if (!e.isIntersecting) return;
    watch.disconnect();
    loadScript('js/vendor/three.min.js').then(() => loadScript('js/process3d.js')).then(() => {
      scene3d = tektonProcess3D($('stage'), getTektonSwatchSrc('Red Multicolor'), 'assets/photos/raw-block.webp');
      scene3d(storyP);
    }).catch(() => $('process').classList.add('no-3d'));
  }, { rootMargin: '150% 0px' }).observe($('process'));
  function drawStory(p) {
    storyP = p;
    if (scene3d) scene3d(p);
    const t = clamp(p * 1.04) * 4;
    steps.forEach((li, i) => { li.classList.toggle('on', i === Math.min(3, Math.floor(t))); li.style.setProperty('--f', clamp(t - i)); });
  }

  /* ---------- Stone names: two rows, pushed along by scroll speed ---------- */
  const NAMES = [['Imperial Gold', 'Black Galaxy', 'Hassan Green', 'Moon White', 'Volcanic Red', 'Blue Dunes'], ['Black & Gold Portoro Marble', 'Rosy Pink', 'Emerald Forest Green Marble', 'Colombo Juprana', 'Ambaji White Marble', 'Tan Brown']];
  const nameRows = ['names-a', 'names-b'].map((id, k) => {
    const set = hide => NAMES[k].map(n => `<button type="button" data-n="${n}" ${hide ? 'tabindex="-1" aria-hidden="true"' : ''}><i style="background-image:${cssUrl(byName(n).img)}"></i>${n.replace(' Marble', '')}</button>`).join('');
    $(id).innerHTML = set() + set(1) + set(1);
    return { el: $(id), x: 0, dir: k ? 1 : -1 };
  });
  $('names').addEventListener('click', e => { const b = e.target.closest('button'); if (b) openStone(byName(b.dataset.n)); });
  const peek = $('names-peek');
  let namesOn = false, namesHot = false, lastScroll = scrollY, push = 0, lastT = 0;
  if (matchMedia('(hover: hover)').matches) {
    $('names').addEventListener('pointermove', e => {
      const b = e.target.closest('button'), r = $('names').getBoundingClientRect();
      namesHot = !!b;
      peek.classList.toggle('on', namesHot);
      if (b) { const src = byName(b.dataset.n).img; if (peek.getAttribute('src') !== src) peek.src = src; }
      peek.style.transform = `translate(${e.clientX - r.left}px,${e.clientY - r.top}px) translate(-50%,-58%) rotate(${clamp(e.movementX, -12, 12)}deg)`;
    });
    $('names').addEventListener('pointerleave', () => { namesHot = false; peek.classList.remove('on'); });
  }
  function namesTick(t) {
    const dt = Math.min(50, t - lastT); lastT = t;
    push += (clamp(scrollY - lastScroll, -80, 80) - push) * .14; lastScroll = scrollY;
    for (const r of nameRows) {
      const w = r.el.scrollWidth / 3;
      r.x = (((r.x + r.dir * (dt * (namesHot ? .012 : .06) + Math.abs(push) * .7)) % w) - w) % w;
      r.el.style.transform = `translate3d(${r.x}px,0,0) skewX(${clamp(push * -.35, -14, 14)}deg)`;
    }
    if (namesOn) requestAnimationFrame(namesTick);
  }


  /* ---------- Finishes ---------- */
  const FIN = { polished: 'Mirror shine and the deepest colour. For worktops, floors and walls.', honed: 'Smooth and matt, with a softer colour. For floors and bathrooms.', leather: 'A gentle ripple you can feel, with a low shine. For worktops that hide marks.', flamed: 'Rough and full of grip. For steps, paving and pool sides.' };
  const stage = $('f-stage');
  let lx = .3, ly = .3, tx = .3, ty = .3, held = false, finOn = false;
  function light() {
    const s = stage.style;
    s.setProperty('--lx', lx * 100 + '%'); s.setProperty('--ly', ly * 100 + '%');
    s.setProperty('--la', clamp(1 - lx)); s.setProperty('--lb', clamp(lx));
    s.setProperty('--ty', (lx - .5) * 12 + 'deg'); s.setProperty('--tx', (.5 - ly) * 8 + 'deg');
  }
  function finTick(t) {
    if (!held) { tx = .5 + Math.cos(t / 1700) * .38; ty = .42 + Math.sin(t / 1150) * .24; }
    lx += (tx - lx) * .08; ly += (ty - ly) * .08; light();
    if (finOn) requestAnimationFrame(finTick);
  }
  stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); held = true; tx = clamp((e.clientX - r.left) / r.width); ty = clamp((e.clientY - r.top) / r.height); if (calm) { lx = tx; ly = ty; light(); } });
  stage.addEventListener('pointerleave', () => { held = false; });
  $('f-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press($('f-tabs'), b); stage.dataset.f = b.dataset.f; $('f-note').textContent = FIN[b.dataset.f]; });
  $('f-note').textContent = FIN.polished;
  // a row of stone swatches where one is always chosen
  function picker(id, names, pick) {
    $(id).innerHTML = names.map(n => `<button type="button" data-n="${n}" title="${n}" aria-label="${n}" style="background-image:${cssUrl(byName(n).img)}"></button>`).join('');
    const set = b => { press($(id), b); pick(byName(b.dataset.n)); };
    $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(b); });
    set($(id).firstChild);
  }
  picker('f-stones', ['New Imperial Red', 'Hassan Green', 'Imperial Gold', 'Steel Grey', 'Colombo Juprana', 'Viscont White'], s => stage.style.setProperty('--img', cssUrl(s.img)));
  light();

  /* ---------- Bookmatch ---------- */
  picker('book-stones', ['Rose Mocha Onyx Marble', 'Black & Gold Portoro Marble', 'Panda White Bookmatch Marble', 'Golden Spider Web Marble', 'Noir & White Vein Marble', 'Emerald Forest Green Marble'], s => {
    $('leaves').style.setProperty('--img', cssUrl(s.img));
    $('book-now').textContent = s.name;
    $('book-ask').href = tektonWhatsApp(`Hello Tekton International, please quote for a bookmatched set in ${s.name}.`);
  });
  function drawBook(p) {
    const a = part(p, .1, .48), b = part(p, .5, .86);
    $('page').style.transform = `rotateY(${180 - 180 * a}deg)`;
    $('page').style.filter = `brightness(${1 - Math.sin(a * Math.PI) * .45})`;
    $('low').style.transform = `rotateX(${-180 + 180 * b}deg)`;
    $('low').style.filter = `brightness(${1 - Math.sin(b * Math.PI) * .45})`;
    $('low').style.visibility = p > .49 ? 'visible' : 'hidden';
    $('leaves').style.transform = `translate(${(1 - a) * -25}%,${(1 - b) * 25}%) rotateX(${8 * (1 - b)}deg) rotateY(${-12 * (1 - b)}deg)`;
  }

  /* ---------- Uses: side-by-side panels ---------- */
  const USES = [
    ['Kitchens', 'Granite shrugs off hot pans and daily knocks. Marble brings bold veins to an island.', 'granite-island', 'granite'],
    ['Floors', 'Large polished marble slabs reflect light and make a room feel wider.', 'marble-floor', 'marble'],
    ['Walls', 'Marble-look and onyx-look tiles cover a wall with very few joints.', 'marble-wall', 'tiles'],
    ['Gardens', 'Sandstone paving stays warm in colour and grips well underfoot.', 'sandstone-garden', 'sandstone'],
    ['Steps and streets', 'Granite steps, kerbs and setts are made for years of feet and wheels.', 'granite-steps', 'building']
  ];
  $('use-cards').innerHTML = USES.map(([t, d, ph, line], i) => `<article class="use${i ? '' : ' on'}"><img src="assets/photos/${ph}.webp" alt="" loading="lazy"><div class="use-txt"><h3><button type="button">${t}</button></h3><div class="use-more"><p>${d}</p><a class="btn" href="products.html?line=${line}">See ${LINES.find(l => l.id === line).name.toLowerCase()}</a></div></div></article>`).join('');
  const uses = [...$('use-cards').children];
  const openUse = u => uses.forEach(x => x.classList.toggle('on', x === u));
  uses.forEach(u => ['pointerenter', 'click', 'focusin'].forEach(type => u.addEventListener(type, () => openUse(u))));

  /* ---------- Yard ring ---------- */
  const RN = 16, ring = $('ring');
  ring.innerHTML = Array.from({ length: RN }, (_, i) => `<img src="assets/photos/yard-${String(i + 1).padStart(2, '0')}.webp" alt="" loading="lazy" draggable="false">`).join('');
  const ringPics = [...ring.children];
  let turn = 0, spin = 0, grab = null, ringOn = false;
  function drawRing() {
    const w = ringPics[0].offsetWidth, R = w * 1.08 / 2 / Math.tan(Math.PI / RN);
    ring.style.transform = `translateZ(${-R * .62}px) rotateX(-7deg) rotateY(${turn}deg)`;
    ringPics.forEach((im, i) => {
      const a = i * 360 / RN, face = Math.cos((a + turn) * Math.PI / 180);
      im.style.transform = `rotateY(${a}deg) translateZ(${R}px)`;
      im.style.filter = `brightness(${(.38 + .62 * clamp((face + 1) / 1.7)).toFixed(2)})`;
    });
  }
  function ringTick() {
    if (!grab) { turn -= .07 + spin; spin *= .95; }
    drawRing();
    if (ringOn) requestAnimationFrame(ringTick);
  }
  $('ring-box').addEventListener('pointerdown', e => { grab = { x: e.clientX }; });
  addEventListener('pointermove', e => { if (!grab) return; const d = e.clientX - grab.x; grab.x = e.clientX; turn += d * .14; spin = clamp(-d * .14, -4, 4); if (calm) drawRing(); });
  ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { grab = null; }));
  drawRing();

  /* ---------- Sample tray ---------- */
  const TRAY = ['Black Galaxy', 'Imperial Gold', 'Viscont White', 'Hassan Green', 'New Imperial Red', 'Steel Grey', 'Rosy Pink', 'Colombo Juprana', 'Ambaji White Marble'];
  $('cells').innerHTML = TRAY.map((n, i) => `<button type="button" class="box-cell" data-n="${n}" style="--i:${i}"><i style="background-image:${cssUrl(byName(n).img)}"></i><span>${n.replace(' Marble', '')}</span></button>`).join('');
  const markTray = () => [...$('cells').children].forEach(c => { const on = inBox(byName(c.dataset.n)); c.setAttribute('aria-pressed', String(on)); });
  $('cells').addEventListener('click', e => { const b = e.target.closest('button'); if (b) toggleSample(byName(b.dataset.n)); });
  function drawTray() {
    const r = $('tray').getBoundingClientRect(), p = clamp((innerHeight * .98 - r.top) / (innerHeight * .75)), l = part(p, .32, .8);
    $('lid').style.transform = `translate3d(${l * 116}%,${l * -46}%,60px) rotate(${l * 24}deg)`;
    $('lid').style.opacity = clamp((1 - l) * 6);
    $('tray').classList.toggle('open', p > .5);
  }

  /* ---------- Questions open smoothly ---------- */
  $('faq-list').addEventListener('click', e => {
    const s = e.target.closest('summary'); if (!s || calm) return;
    e.preventDefault();
    const d = s.parentNode, box = s.nextElementSibling, open = !d.open || d.classList.contains('closing');
    if (open) { d.open = true; d.classList.remove('closing'); } else d.classList.add('closing');
    const h = box.scrollHeight;
    box.getAnimations().forEach(a => a.cancel());
    const an = box.animate({ height: open ? ['0px', h + 'px'] : [h + 'px', '0px'], opacity: open ? [0, 1] : [1, 0] }, { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' });
    if (!open) an.onfinish = () => { d.open = false; d.classList.remove('closing'); };
  });

  /* ---------- Stone details ---------- */
  const modal = $('stone-modal');
  let current = null;
  function readBox() {
    try { const b = JSON.parse(localStorage.getItem('tekton_sample_box')); if (Array.isArray(b)) return b; } catch (e) {}
    return ['Black Galaxy', 'Viscont White'].map(name => ({ name, finish: 'Polished', size: '100×100mm Swatch' }));
  }
  const inBox = s => readBox().some(x => (x.name || x) === s.name);
  function sampleLabel() { $('modal-sample').textContent = inBox(current) ? 'Remove sample' : 'Add to sample box'; }
  function openStone(s) {
    current = s;
    $('modal-img').src = s.img; $('modal-img').alt = `${s.name} surface`;
    $('modal-name').textContent = s.name;
    $('modal-desc').textContent = s.desc;
    $('modal-mat').textContent = s.mat === 'granite' ? 'Granite' : 'Marble';
    $('modal-fin').textContent = s.finishes.join(', ');
    $('modal-use').textContent = s.apps.join(', ');
    $('modal-ask').href = tektonWhatsApp(`Hello Tekton International, please send me the price and slab photos for ${s.name} ${s.mat}.`);
    sampleLabel();
    modal.showModal();
  }
  $('modal-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  function toggleSample(s) {
    const had = inBox(s);
    const box = had ? readBox().filter(x => (x.name || x) !== s.name) : [...readBox(), { name: s.name, finish: 'Polished', size: '100×100mm Swatch' }];
    try { localStorage.setItem('tekton_sample_box', JSON.stringify(box)); } catch (e) {}
    $('header-tray-count').textContent = box.length;
    if (current) sampleLabel();
    markTray();
    toast(had ? `${s.name} removed from your sample box` : `${s.name} added to your sample box`);
  }
  $('modal-sample').addEventListener('click', () => toggleSample(current));
  markTray();
  $('modal-room').addEventListener('click', () => {
    modal.close();
    setSurface(current);
    $('room').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  });

  /* ---------- 5. Room preview ---------- */
  const roomPick = { island: byName('Hassan Green'), floor: byName('Astoria Ivory'), wall: byName('Makrana Carrara White Marble') };
  const ROOM = ['Viscont White', 'Black Marquino', 'Imperial Gold', 'Monte Cristo', 'Hassan Green', 'New Imperial Red', 'Atlantico', 'Moon White', 'Colombo Juprana', 'Steel Grey', 'Alaska White', 'Red Multicolor', 'P White', 'Rosy Pink', 'Astoria Ivory', 'Panda White Bookmatch Marble', 'Nero Marquina Classic Marble', 'Makrana Carrara White Marble'];
  // Full-slab photographs for the room, by stone name, e.g. 'Atlantico': 'assets/slabs/atlantico.webp'.
  // A stone listed here shows its real veins at slab size; the others repeat their small swatch.
  const FULL_SLABS = {};
  const SLAB_SIZE = { island: 'cover', floor: '780px auto', wall: 'cover' };
  let surface = 'island';
  function drawRoom() {
    const room = $('room-scene').style;
    for (const k in roomPick) {
      const full = FULL_SLABS[roomPick[k].name];
      room.setProperty(`--${k}`, cssUrl(full || roomPick[k].img));
      if (full) room.setProperty(`--${k}-size`, SLAB_SIZE[k]); else room.removeProperty(`--${k}-size`);
    }
    $('room-swatches').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.name === roomPick[surface].name)));
    $('room-now').textContent = `Island in ${roomPick.island.name}, floor in ${roomPick.floor.name}, wall in ${roomPick.wall.name}`;
    $('room-ask').href = tektonWhatsApp(`Hello Tekton International, please quote for: island in ${roomPick.island.name}, floor in ${roomPick.floor.name}, wall in ${roomPick.wall.name}.`);
  }
  function setSurface(stone) { roomPick[surface] = stone; drawRoom(); }
  $('room-swatches').innerHTML = ROOM.map(n => `<button type="button" data-name="${n}" title="${n}" aria-label="${n}" style="--img:${cssUrl(byName(n).img)}"></button>`).join('');
  $('room-swatches').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setSurface(byName(b.dataset.name)); });
  $('room-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { surface = b.dataset.surface; press($('room-tabs'), b); drawRoom(); } });
  drawRoom();

  /* ---------- 7. Opposing rows ---------- */
  const card = p => `<a href="products.html?line=${p.division}"><img src="${p.image}" alt="" loading="lazy"><span>${p.name}</span></a>`;
  $('mv-a').innerHTML = ARCHITECTURAL_PRODUCTS.filter(p => p.division === 'tiles').map(card).join('');
  $('mv-b').innerHTML = ARCHITECTURAL_PRODUCTS.filter(p => p.division === 'building' || p.division === 'sandstone').map(card).join('');
  const rows = [...document.querySelectorAll('.mv')];

  /* ---------- 8. Enquiry form: opens WhatsApp with the message written ---------- */
  $('form-line').innerHTML = LINES.map(l => `<option>${l.name}</option>`).join('') + '<option>Other</option>';
  $('stone-list').innerHTML = STONES.map(s => `<option value="${s.name}">`).join('');
  $('inquiry-form').addEventListener('submit', e => {
    e.preventDefault();
    const v = k => $(`form-${k}`).value.trim(), err = $('form-error');
    const missing = [['name', 'your name'], ['contact', 'a phone number or email'], ['message', 'your requirement details']].filter(([k]) => !v(k));
    err.hidden = !missing.length;
    if (missing.length) { err.textContent = `Please add ${missing.map(m => m[1]).join(', ')}.`; $(`form-${missing[0][0]}`).focus(); return; }
    open(tektonWhatsApp(`Hello Tekton International, I would like a quote.\nName: ${v('name')}\nContact: ${v('contact')}\nProduct: ${v('line')}${v('stone') ? `\nStone: ${v('stone')}` : ''}\nDetails: ${v('message')}`), '_blank', 'noopener');
    toast('WhatsApp is opening. Press send there to deliver your message.');
  });

  /* ---------- Scroll engine: one frame loop for every scene ---------- */
  const scenes = [[$('lines'), drawLines], [$('process'), drawStory], [$('book'), drawBook]];
  const loose = [[$('samples'), drawTray]];
  const still = [drawBook];      // shown finished when reduced motion is on
  // these run by themselves, but only while on screen
  if (!calm) {
    const run = (el, set) => new IntersectionObserver(([e]) => set(e.isIntersecting), { rootMargin: '80px' }).observe(el);
    run($('names'), v => { if (v && !namesOn) { namesOn = true; lastT = performance.now(); lastScroll = scrollY; requestAnimationFrame(namesTick); } namesOn = v; });
    run(stage, v => { if (v && !finOn) { finOn = true; requestAnimationFrame(finTick); } finOn = v; });
    run($('yard'), v => { if (v && !ringOn) { ringOn = true; requestAnimationFrame(ringTick); } ringOn = v; });
  }
  let queued = false;
  function frame() {
    queued = false;
    const vh = innerHeight, y = scrollY, max = document.documentElement.scrollHeight - vh;
    $('scroll-progress').style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    $('site-header').classList.toggle('scrolled', y > 24);
    const wasOn = rackOn;
    rackOn = y < vh;
    if (rackOn && !calm) {
      spread = clamp(y / vh);
      $('hero').style.setProperty('--out', innerWidth > 800 ? spread : 0);
      drawRack();
      if (!wasOn) wake();
    }
    for (const [el, draw] of scenes) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) continue;
      if (calm && still.includes(draw)) continue;
      draw(clamp(-r.top / Math.max(1, r.height - vh)));
    }
    if (!calm) for (const [el, draw] of loose) { const r = el.getBoundingClientRect(); if (r.bottom > -vh && r.top < vh * 1.5) draw(); }
    if (!calm) for (const m of rows) {
      const r = m.getBoundingClientRect();
      if (r.bottom > -200 && r.top < vh + 200) m.firstChild.style.transform = `translate3d(${m.dataset.dir * (1 - (r.top + r.height) / (vh + r.height)) * 760}px,0,0)`;
    }
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('load', queue);
  scenes.forEach(([, draw]) => draw(calm && still.includes(draw) ? 1 : 0));
  if (calm) { $('lid').hidden = true; $('tray').classList.add('open'); } else drawTray();
  frame();

  const reveal = document.querySelectorAll('.room-ui > *, .f-ui > :not(h2), .book-text > :not(h2), .yard .head p, .sbox-text > :not(h2), .faq details, .ask-text > :not(h2), .ask form');
  if (!calm && 'IntersectionObserver' in window) {
    reveal.forEach(el => el.classList.add('rv'));
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
    reveal.forEach(el => io.observe(el));
  }
})();
