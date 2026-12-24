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
  rack.innerHTML = RACK.map(n => `<div class="slab" style="--img:${cssUrl(getTektonSwatchSrc(n))}"><i class="drop"></i><i class="face"></i><i class="edge"></i></div>`).join('');
  const slabs = [...rack.children];
  let target = 0, pos = calm ? 0 : -3.2, spread = 0, tilt = 0, tiltTo = 0, rackOn = true, touched = false, raf = 0;
  function drawRack() {
    const w = slabs[0].offsetWidth;
    slabs.forEach((el, i) => {
      let r = (((i - pos) % N) + N) % N;
      if (r > N - 1.5) r -= N;                       // slab leaving on the left
      const x = r < 0 ? r * w * 1.1 : r * w * (0.52 + spread * 0.22);
      const turn = r < 0 ? -34 + r * 40 : -34 + spread * 14;
      el.style.transform = `translate3d(${x}px,0,${-Math.max(r, 0) * 150 - (r < 0 ? r * 60 : 0)}px) rotateY(${turn + tilt}deg)`;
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
  items.forEach((li, i) => li.firstChild.addEventListener('click', () => {
    const s = $('lines'), room = s.offsetHeight - innerHeight;
    scrollTo({ top: s.offsetTop + room * clamp((i + 0.15) / (LINES.length - 0.35)), behavior: calm ? 'auto' : 'smooth' });
  }));

  /* ---------- 3. Block to crate ---------- */
  const STEPS = [
    ['The block', 'Chosen at the quarry for colour, pattern and soundness.'],
    ['The saw', 'Cut into slabs at the thickness you order.'],
    ['The finish', 'Polished, honed, leathered or flamed.'],
    ['The crate', 'Packed upright in timber, ready for the container.']
  ];
  $('story-steps').innerHTML = STEPS.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('');
  const steps = [...$('story-steps').children], block = $('block');
  const S = 7, T = 40, H = 270, D = 420, texture = getTektonSwatchSrc('Red Multicolor');
  // Each slab is a thin box; only the three faces the camera sees are built.
  const box = (cls, x, y, w, h, t) => `<${cls} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform-origin:${-x}px ${-y}px;transform:${t}"></${cls}>`;
  const faces = [
    [-T / 2, -H / 2, T, H, `translateZ(${D / 2}px)`],
    [-D / 2, -H / 2, D, H, `rotateY(90deg) translateZ(${T / 2}px)`],
    [-T / 2, -D / 2, T, D, `rotateX(90deg) translateZ(${H / 2}px)`]
  ];
  block.style.setProperty('--tex', cssUrl(texture));
  block.innerHTML = Array.from({ length: S }, () => `<div class="bs">${faces.map((f, k) => {
    const st = `left:${f[0]}px;top:${f[1]}px;width:${f[2]}px;height:${f[3]}px;transform:${f[4]}`;
    return `<i style="${st};background-image:url(${texture})">${k === 1 ? '<u></u>' : ''}</i><b style="${st}"></b>`;
  }).join('')}</div>`).join('') + `<div class="saws">${Array.from({ length: S - 1 }, (_, i) => box('em', -D / 2 - 70, -150, D + 140, 300, `translateX(${(i + 1 - S / 2) * T}px) rotateY(90deg)`)).join('')}</div>` + (() => {
    const W = S * T + 70, HH = H + 60, DD = D + 60, b = 20; let s = '';
    const front = `translateZ(${DD / 2}px)`, side = `rotateY(90deg) translateZ(${W / 2}px)`, top = `rotateX(90deg) translateZ(${HH / 2}px)`;
    for (const y of [-HH / 2, -b / 2, HH / 2 - b]) { s += box('s', -W / 2, y, W, b, front) + box('s', -DD / 2, y, DD, b, side); }
    for (const x of [-W / 2, W / 2 - b]) s += box('s', x, -HH / 2, b, HH, front);
    for (const x of [-DD / 2, -b / 2, DD / 2 - b]) s += box('s', x, -HH / 2, b, HH, side);
    for (const y of [-DD / 2, -b / 2, DD / 2 - b]) s += box('s', -W / 2, y, W, b, top);
    for (const x of [-W / 2, W / 2 - b]) s += box('s', x, -DD / 2, b, DD, top);
    return `<div class="crate">${s}</div>`;
  })();
  const bs = [...block.querySelectorAll('.bs')], saws = block.querySelector('.saws'), crate = block.querySelector('.crate');
  function drawStory(p) {
    const open = part(p, 0.3, 0.52), pol = part(p, 0.5, 0.72), close = part(p, 0.72, 0.84), lid = part(p, 0.8, 0.95);
    const gap = 50 * open * (1 - close), z = parseFloat(getComputedStyle(block).getPropertyValue('--z')) || 1;
    block.style.transform = `scale3d(${z},${z},${z}) rotateX(${-20 + 5 * open}deg) rotateY(${-34 - 16 * p - 8 * open * (1 - close)}deg)`;
    bs.forEach((el, i) => {
      const k = i - (S - 1) / 2;
      el.style.transform = `translate3d(${k * (T + 0.5 + gap)}px,${-Math.sin(clamp(pol * 1.6 - i * 0.09) * Math.PI) * 16}px,0)`;
      el.style.setProperty('--rough', String(1 - clamp(pol * 1.7 - i * 0.1)));
      el.style.setProperty('--sheen', `${120 - 140 * clamp(pol * 1.4 - i * 0.05)}%`);
    });
    // gang saw: six blades drop through the block, then lift away as the slabs part
    const down = part(p, 0.1, 0.3), up = part(p, 0.31, 0.38);
    saws.style.transform = `translateY(${-H / 2 - 560 + down * 550 - up * 550}px)`;
    saws.style.opacity = String(clamp(down * 5) * (1 - up));
    crate.style.transform = `translateY(${-(1 - lid) * 420}px)`;
    crate.style.opacity = String(clamp(lid * 2.2));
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

  /* ---------- Quarry window ---------- */
  function drawQuarry(p) {
    const k = part(p, .06, .72), phone = innerWidth <= 800;
    $('q-win').style.clipPath = `inset(${(1 - k) * 24}% ${(1 - k) * (phone ? 14 : 34)}% ${(1 - k) * 24}% ${(1 - k) * (phone ? 14 : 34)}%)`;
    $('q-win').firstElementChild.style.transform = `scale(${1.5 - .42 * p})`;
    $('quarry').style.setProperty('--gap', (1 - k) * .1);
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

  /* ---------- Wall of 81 ---------- */
  const ORDER = ['marble-33', 'marble-32', 'marble-31', 'viscont-white', 'aspen-white', 'moon-white', 'marble-01', 'marble-09', 'new-kashmir-white', 'marble-23', 'marble-02', 'p-white', 'marble-05', 'marble-07', 'blue-dunes', 'marble-30', 'marble-03', 'marble-24', 'marble-19', 'alaska-white', 'surf-green', 'marble-21', 'aristo-white', 'marble-13', 'marble-18', 'monte-cristo', 'marble-04', 'golden-dunes', 'marble-25', 'marble-14', 'marble-17', 'marble-10', 'rosy-pink', 'new-kashmir-gold', 'ivory-brown', 'astoria-pink', 'astoria-ivory', 'marble-26', 'crystal-yellow', 'chima-pink', 'marble-27', 'ocean-brown', 'colonial-gold', 'imperial-gold', 'aspen-gold', 'colombo-juprana', 'marble-28', 'marble-29', 'volcanic-red', 'new-himalayan', 'red-multicolor', 'new-imperial-red', 'marble-06', 'marble-16', 'coral-black', 'marble-12', 'marble-11', 'marble-20', 'magic-black', 'marble-22', 'marble-15', 'atlantico', 'paradiso-classic', 'black-marquino', 'new-sapphire', 'marble-08', 'hassan-green', 'black-impala', 'tiger-black', 'bash-paradiso', 'ash-black', 'tan-black', 'bengal-black', 'steel-grey', 'tan-brown', 'absolute-black-med', 'black-forest', 'pearl-black', 'absolute-black', 'absolute-black-w', 'black-galaxy'];
  const file = s => s.img.split('/').pop().replace('.webp', '');
  const wallStones = ORDER.map(f => STONES.find(s => file(s) === f)).filter(Boolean);
  $('wall-grid').innerHTML = wallStones.map(s => `<button type="button" tabindex="-1" aria-hidden="true" data-n="${s.name}" style="background-image:url(assets/thumbs/${file(s)}.webp)"></button>`).join('');
  const bits = [...$('wall-grid').children];
  let seedN = 11; const rnd = () => (seedN = (seedN * 16807) % 2147483647) / 2147483647 - .5;
  const from = bits.map(() => [rnd() * 1.7, rnd() * 1.7, rnd() * 900 - 250, rnd() * 320, rnd() * 260, rnd()]);
  function drawWall(p) {
    const w = innerWidth, h = innerHeight, cols = w <= 800 ? 9 : 27; let landed = 0;
    bits.forEach((b, i) => {
      const f = from[i], k = part(p, .04 + (i % cols) / cols * .34 + f[5] * .06, .4 + (i % cols) / cols * .34 + f[5] * .06), q = 1 - k;
      if (k > .97) landed++;
      b.style.transform = k === 1 ? 'none' : `translate3d(${f[0] * w * q}px,${f[1] * h * q}px,${f[2] * q}px) rotateX(${f[3] * q}deg) rotateY(${f[4] * q}deg)`;
      b.style.opacity = clamp(.25 + k * 1.4);
    });
    $('wall-n').textContent = calm ? 81 : landed;
  }
  $('wall-grid').addEventListener('click', e => { const b = e.target.closest('button'); if (b) openStone(byName(b.dataset.n)); });
  $('wall-grid').addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b) $('wall-name').textContent = b.dataset.n; });
  $('wall-grid').addEventListener('pointerleave', () => { $('wall-name').textContent = ''; });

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

  /* ---------- Uses: stacking cards ---------- */
  const USES = [
    ['Kitchens', 'Granite shrugs off hot pans and daily knocks. Marble brings bold veins to an island.', 'granite-island', 'granite'],
    ['Floors', 'Large polished marble slabs reflect light and make a room feel wider.', 'marble-floor', 'marble'],
    ['Walls', 'Marble-look and onyx-look tiles cover a wall with very few joints.', 'marble-wall', 'tiles'],
    ['Gardens', 'Sandstone paving stays warm in colour and grips well underfoot.', 'sandstone-garden', 'sandstone'],
    ['Steps and streets', 'Granite steps, kerbs and setts are made for years of feet and wheels.', 'granite-steps', 'building']
  ];
  $('use-cards').innerHTML = USES.map(([t, d, ph, line], i) => `<article class="use" style="--i:${i}"><div class="use-in"><div class="use-pic"><img src="assets/photos/${ph}.webp" alt="" loading="lazy"></div><div class="use-txt"><h3>${t}</h3><p>${d}</p><a class="btn" href="products.html?line=${line}">See ${LINES.find(l => l.id === line).name.toLowerCase()}</a></div></div></article>`).join('');
  const uses = [...$('use-cards').children];
  function drawUses() {
    const top = 76;
    uses.forEach((u, i) => {
      const next = uses[i + 1], r = u.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const over = next ? clamp(1 - (next.getBoundingClientRect().top - top - 20) / r.height) : 0;
      u.firstChild.style.transform = `scale(${1 - over * .07})`;
      u.firstChild.style.filter = `brightness(${1 - over * .35})`;
      u.querySelector('img').style.transform = `translateY(${clamp((r.top - top) / innerHeight, -1, 1) * -9}%) scale(1.2)`;
    });
  }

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

  /* ---------- 4. Library ---------- */
  let mat = 'granite', colour = 'all', query = '', all = false;
  function drawFilters() {
    const set = STONES.filter(s => s.mat === mat);
    const ids = Object.keys(COLOURS).filter(c => set.some(s => s.color === c));
    $('stone-filters').innerHTML = [['all', 'All colours'], ...ids.map(c => [c, COLOURS[c][0]])].map(([id, l]) =>
      `<button type="button" data-c="${id}" aria-pressed="${id === colour}">${id === 'all' ? '' : `<i style="--c:${COLOURS[id][1]}"></i>`}${l}</button>`).join('');
  }
  function drawGrid() {
    const q = query.trim().toLowerCase();
    const found = STONES.filter(s => s.mat === mat && (colour === 'all' || s.color === colour) && s.name.toLowerCase().includes(q));
    const cap = innerWidth <= 800 ? 8 : 12;
    const show = all ? found : found.slice(0, cap);
    $('stone-count').textContent = found.length ? `Showing ${show.length} of ${found.length}` : `No ${mat} matches. Try another name or colour.`;
    $('stone-grid').innerHTML = show.map((s, i) => `<button type="button" class="stone" style="--i:${i % 24}" data-name="${s.name}"><span><img src="${s.img}" alt="" loading="lazy" width="560" height="840"></span><b>${s.name}</b></button>`).join('');
    $('stone-more').hidden = $('stone-more').parentNode.hidden = show.length === found.length;
    $('stone-more').textContent = `Show all ${found.length}`;
  }
  $('mat-tabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    mat = b.dataset.mat; colour = 'all'; all = false; press($('mat-tabs'), b); drawFilters(); drawGrid();
  });
  $('stone-filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    colour = b.dataset.c; all = false; press($('stone-filters'), b); drawGrid();
  });
  $('stone-search').addEventListener('input', e => { query = e.target.value; all = false; drawGrid(); });
  $('stone-more').addEventListener('click', () => { all = true; drawGrid(); });
  $('stone-grid').addEventListener('click', e => { const b = e.target.closest('.stone'); if (b) openStone(byName(b.dataset.name)); });
  drawFilters(); drawGrid();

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
  let surface = 'island';
  function drawRoom() {
    for (const k in roomPick) $('room-scene').style.setProperty(`--${k}`, cssUrl(roomPick[k].img));
    $('room-swatches').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.name === roomPick[surface].name)));
    $('room-now').textContent = `Island in ${roomPick.island.name}, floor in ${roomPick.floor.name}, wall in ${roomPick.wall.name}`;
    $('room-ask').href = tektonWhatsApp(`Hello Tekton International, please quote for: island in ${roomPick.island.name}, floor in ${roomPick.floor.name}, wall in ${roomPick.wall.name}.`);
  }
  function setSurface(stone) { roomPick[surface] = stone; drawRoom(); }
  $('room-swatches').innerHTML = ROOM.map(n => `<button type="button" data-name="${n}" title="${n}" aria-label="${n}" style="--img:${cssUrl(byName(n).img)}"></button>`).join('');
  $('room-swatches').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setSurface(byName(b.dataset.name)); });
  $('room-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { surface = b.dataset.surface; press($('room-tabs'), b); drawRoom(); } });
  drawRoom();

  /* ---------- 6 and 7. Sideways monuments, opposing rows ---------- */
  const track = $('monu-track');
  function drawMonu(p) { track.style.transform = `translate3d(${-p * Math.max(0, track.scrollWidth - innerWidth)}px,0,0)`; }
  const card = p => `<a href="products.html?line=${p.division}"><img src="${p.image}" alt="" loading="lazy"><span>${p.name}</span></a>`;
  $('mv-a').innerHTML = ARCHITECTURAL_PRODUCTS.filter(p => p.division === 'tiles').map(card).join('');
  $('mv-b').innerHTML = ARCHITECTURAL_PRODUCTS.filter(p => p.division === 'building' || p.division === 'sandstone').map(card).join('');
  const rows = [...document.querySelectorAll('.mv')];

  /* ---------- 8. Enquiry form: opens WhatsApp with the message written ---------- */
  $('form-line').innerHTML = LINES.map(l => `<option>${l.name}</option>`).join('');
  $('stone-list').innerHTML = STONES.map(s => `<option value="${s.name}">`).join('');
  $('inquiry-form').addEventListener('submit', e => {
    e.preventDefault();
    const v = k => $(`form-${k}`).value.trim(), err = $('form-error');
    const missing = [['name', 'your name'], ['contact', 'a phone number or email'], ['message', 'the size and quantity']].filter(([k]) => !v(k));
    err.hidden = !missing.length;
    if (missing.length) { err.textContent = `Please add ${missing.map(m => m[1]).join(', ')}.`; $(`form-${missing[0][0]}`).focus(); return; }
    open(tektonWhatsApp(`Hello Tekton International, I would like a quote.\nName: ${v('name')}\nContact: ${v('contact')}\nProduct: ${v('line')}${v('stone') ? `\nStone: ${v('stone')}` : ''}\nDetails: ${v('message')}`), '_blank', 'noopener');
    toast('WhatsApp is opening. Press send there to deliver your message.');
  });

  /* ---------- Scroll engine: one frame loop for every scene ---------- */
  const scenes = [[$('lines'), drawLines], [$('process'), drawStory], [$('monuments'), drawMonu], [$('quarry'), drawQuarry], [$('wall'), drawWall], [$('book'), drawBook]];
  const loose = [[$('uses'), drawUses], [$('samples'), drawTray]];
  const still = [drawQuarry, drawWall, drawBook];      // shown finished when reduced motion is on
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

  const reveal = document.querySelectorAll('.stones .head, .filters, .room-ui > *, .f-ui > :not(h2), .book-text > :not(h2), .yard .head p, .sbox-text > :not(h2), .faq details, .ask-text > :not(h2), .ask form');
  if (!calm && 'IntersectionObserver' in window) {
    reveal.forEach(el => el.classList.add('rv'));
    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
    reveal.forEach(el => io.observe(el));
  }
})();
