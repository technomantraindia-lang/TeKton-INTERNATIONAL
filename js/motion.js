/* Tekton International: movement shared by every page (styles in css/motion.css).
   Loaded in <head> so the page-change slabs are in place before the first paint. */
(function () {
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hover = matchMedia('(hover: hover)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t * t * (3 - 2 * t);
  const $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const stone = n => `assets/thumbs/${n}.webp`;
  if (!calm) root.classList.add('mo');

  /* ---------- Start animation: one slab, with a light that travels up it ---------- */
  const SLAB = 'assets/fx/intro-slab.webp';
  function cover(open) {
    const c = document.createElement('div');
    c.className = 'mo-cover' + (open ? ' open' : '');
    c.setAttribute('aria-hidden', 'true');
    c.style.backgroundImage = `url(${SLAB})`;
    root.appendChild(c);
    return c;
  }
  let intro = false;   // true while the slab is over a page that has just opened
  if (!calm) {
    try {
      // on the first page of a visit, and on every page reached by a link
      if (sessionStorage.getItem('tk-wipe') || !sessionStorage.getItem('tk-seen')) {
        sessionStorage.removeItem('tk-wipe');
        sessionStorage.setItem('tk-seen', '1');
        const c = cover(true);
        intro = true;
        setTimeout(() => { c.remove(); intro = false; }, 1800);
      }
    } catch (e) {}
    new Image().src = SLAB;   // ready before the next click
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
      const to = new URL(a.href), here = location;
      if (to.protocol !== here.protocol || to.host !== here.host || (to.pathname === here.pathname && to.search === here.search)) return;
      e.preventDefault();
      try { sessionStorage.setItem('tk-wipe', '1'); } catch (x) {}
      cover(false);
      setTimeout(() => { location.href = a.href; }, 500);
    });
    addEventListener('pageshow', e => { if (e.persisted) $$('.mo-cover').forEach(c => c.remove()); });
  }

  /* ---------- Frame loop: draws only the scenes that are on screen ---------- */
  const scenes = [];
  let queued = false, speed = 0, lastY = 0, ribbon = null;
  function frame() {
    queued = false;
    const vh = innerHeight;
    for (const s of scenes) {
      const r = s.el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) continue;
      s.draw(s.pin ? clamp(-(r.top - 76) / Math.max(1, r.height - vh + 76)) : clamp((vh - r.top) / (vh + r.height)), r);
    }
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  // with reduced motion a scene is drawn once, at rest, and never again
  const scene = (el, draw, pin, rest = 1) => { if (el) { if (!calm) scenes.push({ el, draw, pin }); draw(calm ? rest : 0, el.getBoundingClientRect()); } };
  const seen = (els, fn, opt) => { const io = new IntersectionObserver(es => { let k = 0; es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target, k++); } }); }, opt); els.forEach(e => io.observe(e)); return io; };
  // runs fn every frame while el is on screen
  function always(el, fn) {
    let on = false, id = 0, last = 0;
    const tick = t => { fn(Math.min(50, t - last)); last = t; id = on ? requestAnimationFrame(tick) : 0; };
    new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); } }, { rootMargin: '60px' }).observe(el);
  }

  /* ---------- Text ---------- */
  function split(el, wrap) {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (walk.nextNode()) nodes.push(walk.currentNode);
    let n = 0;
    for (const t of nodes) {
      const f = document.createDocumentFragment();
      for (const w of t.textContent.split(/(\s+)/)) {
        if (!w) continue;
        if (/^\s+$/.test(w)) f.append(' '); else f.append(wrap(w, n++));
      }
      t.replaceWith(f);
    }
    return n;
  }
  const make = (cls, text) => { const s = document.createElement('span'); if (cls) s.className = cls; if (text) s.textContent = text; return s; };

  function headings() {
    const hs = $$('main h2').filter(h => !h.id && !h.closest('dialog, .lines-panel, [data-still]') && !h.querySelector('[id]'));
    hs.forEach(h => {
      split(h, (w, n) => { const o = make('mw'), i = make('', w); i.style.setProperty('--w', n); o.append(i); return o; });
      h.classList.add('mo-words');
    });
    seen(hs, h => setTimeout(() => h.classList.add('go'), intro ? 1100 : 0), { threshold: .35 });
  }
  function litText() {
    $$('[data-lit]').forEach(p => {
      split(p, w => make('lw', w));
      p.classList.add('mo-lit');
      const words = $$('.lw', p);
      scene(p, (_, r) => {
        const k = clamp((innerHeight * .92 - r.top) / (innerHeight * .5));
        words.forEach((w, i) => w.style.setProperty('--l', clamp(k * (words.length + 6) - i, 0, 6) / 6));
      });
    });
  }

  /* ---------- Cards that come in, including grids the page redraws ---------- */
  function enter(els, kind) {
    els.forEach(e => e.classList.add('mo-wait'));
    seen(els, (e, k) => {
      e.style.setProperty('--d', Math.min(k, 9));
      e.classList.replace('mo-wait', 'mo-in');
      if (kind) e.classList.add(kind);
      e.addEventListener('animationend', x => { if (x.target === e) { e.classList.remove('mo-in'); if (kind) e.classList.remove(kind); } });
    }, { rootMargin: '0px 0px -5% 0px' });
  }
  function watch(id, kind) {
    const g = document.getElementById(id);
    if (!g) return;
    let had = new Set();
    const key = c => { const i = c.querySelector('img'); return i ? i.getAttribute('src') + c.textContent.trim().slice(0, 12) : c.textContent.trim().slice(0, 40); };
    const run = () => {
      const kids = [...g.children], keys = kids.map(key);
      enter(kids.filter((c, i) => !had.has(keys[i])), kind);   // cards already on show stay still
      had = new Set(keys);
    };
    run();
    new MutationObserver(run).observe(g, { childList: true });
  }
  function panels() {
    const busy = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-blur, .reveal-clip, .mo-wait, .mo-in';
    enter($$('.tk-inner main .hairline-all').filter(e => e.offsetWidth > 240 && e.offsetHeight < 1300 && !e.closest(busy) && !e.querySelector(busy) && !e.parentElement.closest('.hairline-all') && !e.closest('#products-grid, #granite-gallery-grid, #sb-quick-grid, .fixed')));
  }

  /* ---------- Photos drift inside their frames ---------- */
  function photos() {
    $$('.tk-inner main section img').filter(i => i.offsetWidth > 280 && i.offsetHeight > 200 && !i.closest('#products-grid, #granite-gallery-grid, #sb-quick-grid, .mo-belt, .mo-walk') && getComputedStyle(i.parentElement).overflow !== 'visible').forEach(i => {
      i.style.scale = '1.16';
      scene(i.parentElement, p => { i.style.translate = `0 ${((p - .5) * 13).toFixed(2)}%`; });
    });
  }

  /* ---------- Pointer: cards tip, buttons lean ---------- */
  function pointer() {
    const cards = '#products-grid > *, #granite-gallery-grid > *, #sb-quick-grid > *, .stone';
    let card = null, glare = null, btn = null;
    const drop = () => { if (card) { card.classList.remove('mo-tip'); glare && glare.remove(); card = glare = null; } };
    document.addEventListener('pointermove', e => {
      const c = e.target.closest ? e.target.closest(cards) : null;
      if (c !== card) {
        drop();
        if (c && !c.classList.contains('mo-in') && !c.classList.contains('mo-wait')) {
          card = c; c.classList.add('mo-tip');
          const im = c.querySelector('img');
          if (im) { glare = make('mo-glare'); im.parentElement.append(glare); if (getComputedStyle(im.parentElement).position === 'static') im.parentElement.style.position = 'relative'; }
        }
      }
      if (card) {
        const r = card.getBoundingClientRect(), x = clamp((e.clientX - r.left) / r.width), y = clamp((e.clientY - r.top) / r.height);
        card.style.setProperty('--ry', `${(x - .5) * 11}deg`); card.style.setProperty('--rx', `${(.5 - y) * 9}deg`);
        if (glare) { glare.style.setProperty('--gx', x * 100 + '%'); glare.style.setProperty('--gy', y * 100 + '%'); }
      }
      const b = e.target.closest ? e.target.closest('.btn, .tk-call') : null;
      if (btn && btn !== b) { btn.style.translate = ''; btn = null; }
      if (b) { const r = b.getBoundingClientRect(); btn = b; b.style.translate = `${(e.clientX - r.left - r.width / 2) * .12}px ${(e.clientY - r.top - r.height / 2) * .2}px`; }
    }, { passive: true });
    document.addEventListener('pointerleave', drop);
  }

  /* ---------- A sample flies to the header when the count goes up ---------- */
  function fly() {
    const badge = document.getElementById('header-tray-count');
    if (!badge) return;
    let from = null, was = +badge.textContent || 0;
    document.addEventListener('click', e => {
      const box = e.target.closest && e.target.closest('article, dialog, .hairline-all, .mo-hand button, .box-cell');
      const im = box && (box.querySelector('img, i[style]') || box);
      from = im ? { r: im.getBoundingClientRect(), src: im.currentSrc || (getComputedStyle(im).backgroundImage.match(/url\("(.+?)"\)/) || [])[1], t: performance.now() } : null;
    }, true);
    new MutationObserver(() => {
      const now = +badge.textContent || 0, up = now > was;
      was = now;
      if (!up) return;
      const to = badge.getBoundingClientRect();
      badge.classList.remove('mo-bump'); void badge.offsetWidth;
      if (!from || !from.src || performance.now() - from.t > 600 || !to.width) { badge.classList.add('mo-bump'); return; }
      const im = new Image(), r = from.r;
      im.src = from.src; im.className = 'mo-fly'; im.alt = '';
      im.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
      (document.querySelector('dialog[open]') || document.body).append(im);
      const s = 26 / r.width, dx = to.left + to.width / 2 - r.left - r.width / 2, dy = to.top + to.height / 2 - r.top - r.height / 2;
      im.animate([{ transform: 'none' }, { transform: `translate(${dx * .35}px,${dy * .35 - 60}px) scale(.5) rotate(-9deg)`, offset: .45 }, { transform: `translate(${dx}px,${dy}px) scale(${s}) rotate(8deg)`, opacity: .7 }], { duration: 760, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => { im.remove(); badge.classList.add('mo-bump'); };
    }).observe(badge, { childList: true, characterData: true, subtree: true });
  }

  /* ---------- Stone ribbon above the footer ---------- */
  function ribbonIn() {
    const foot = document.querySelector('.tk-foot');
    if (!foot) return;
    const S = ['black-galaxy', 'imperial-gold', 'marble-15', 'viscont-white', 'new-imperial-red', 'marble-05', 'hassan-green', 'colombo-juprana', 'marble-08', 'rosy-pink', 'atlantico', 'marble-28', 'monte-cristo', 'marble-03', 'steel-grey', 'red-multicolor', 'marble-30', 'tan-brown', 'surf-green', 'marble-20', 'crystal-yellow', 'marble-04'];
    const el = document.createElement('div');
    el.className = 'mo-ribbon'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<div>${[...S, ...S].map(s => `<i style="background-image:url(${stone(s)})"></i>`).join('')}</div>`;
    foot.before(el);
    if (calm) return;
    const row = el.firstChild;
    let x = 0;
    always(el, dt => {
      x -= (dt * .045 + Math.abs(speed) * .5);
      const w = row.scrollWidth / 2;
      if (-x > w) x += w;
      row.style.transform = `translate3d(${x}px,0,0)`;
      el.style.setProperty('--lean', `${clamp(speed * -.7, -24, 24)}deg`);
    });
  }

  /* ---------- Products: slabs glide past ---------- */
  function belt(el) {
    const cards = $$('a', el), n = cards.length;
    let pos = 0, push = 0, drag = null, hot = false;
    const draw = () => {
      const w = cards[0].offsetWidth;
      cards.forEach((c, i) => {
        let r = ((i - pos) % n + n) % n; if (r > n / 2) r -= n;
        const k = clamp(r, -1, 1);
        c.style.transform = `translate3d(${r * w * .66 + k * w * .42}px,0,${-Math.abs(k) * 170}px) rotateY(${-k * 56}deg)`;
        c.style.zIndex = 50 - Math.round(Math.abs(r) * 5);
        c.style.visibility = Math.abs(r) > 5.4 ? 'hidden' : 'visible';
      });
    };
    draw();
    addEventListener('resize', draw);
    el.addEventListener('pointerenter', () => { hot = true; }); el.addEventListener('pointerleave', () => { hot = false; });
    el.addEventListener('pointerdown', e => { drag = { x: e.clientX, moved: 0 }; });
    addEventListener('pointermove', e => { if (!drag) return; const d = e.clientX - drag.x; drag.x = e.clientX; drag.moved += Math.abs(d); pos -= d / (cards[0].offsetWidth * .7); push = -d * .004; if (calm) draw(); });
    ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { if (drag) setTimeout(() => { drag = null; }, 0); }));
    el.addEventListener('click', e => { if (drag && drag.moved > 8) { e.preventDefault(); e.stopPropagation(); } }, true);
    el.addEventListener('dragstart', e => e.preventDefault());
    if (!calm) always(el, dt => { if (!drag) { pos += dt * (hot ? .00006 : .00034) + push + speed * .0012; push *= .94; } draw(); });
  }

  /* ---------- Gallery: walk down the aisle ---------- */
  function walk(el) {
    const world = el.querySelector('.mo-world'), n = 16, gap = 470;
    world.innerHTML = Array.from({ length: n }, (_, i) => `<img src="assets/photos/yard-${String(i + 1).padStart(2, '0')}.webp" alt="" ${i > 5 ? 'loading="lazy"' : ''}>`).join('');
    const shots = [...world.children], text = el.querySelector('.mo-walk-text');
    scene(el, p => {
      const side = Math.min(470, innerWidth * .46), z = p * (n * gap - 500);
      shots.forEach((im, i) => {
        const s = i % 2 ? 1 : -1, d = -i * gap - 700 + z;
        im.style.transform = `translate3d(${s * side}px,0,${d}px) rotateY(${-s * 58}deg)`;
        im.style.opacity = clamp((d + 2900) / 1500) * clamp((640 - d) / 240);
        im.style.visibility = d > 660 || d < -2900 ? 'hidden' : 'visible';
      });
      const out = clamp(p * 5) * clamp((.86 - p) * 9);
      text.style.opacity = 1 - out;
      text.style.visibility = out > .98 ? 'hidden' : 'visible';
      text.style.transform = `scale(${1 + clamp(p * 5) * .25 - clamp((p - .8) * 5) * .25})`;
    }, true, 0);
  }

  /* ---------- Sample box: a hand of stone ---------- */
  function hand(el) {
    const S = ['Black Galaxy', 'Imperial Gold', 'Hassan Green', 'Viscont White', 'New Imperial Red', 'Colombo Juprana', 'Moon White', 'Atlantico', 'Rosy Pink', 'Surf Green', 'Red Multicolor'];
    const label = el.querySelector('p'), say = label.textContent, mid = (S.length - 1) / 2;
    el.insertAdjacentHTML('beforeend', S.map((s, i) => `<button type="button" data-s="${s}" aria-label="${s} sample" style="--a:${(i - mid) * 8.5};background-image:url(assets/stones/${s.toLowerCase().replace(/ /g, '-')}.webp)"></button>`).join(''));
    const cards = $$('button', el);
    const mark = () => { let b = null; try { b = JSON.parse(localStorage.getItem('tekton_sample_box')); } catch (e) {} b = b || ['Black Galaxy', 'Viscont White']; cards.forEach(c => c.setAttribute('aria-pressed', String(b.some(x => (x.name || x) === c.dataset.s)))); };
    cards.forEach(c => {
      const on = () => { label.textContent = c.dataset.s; }, off = () => { label.textContent = say; };
      c.addEventListener('pointerenter', on); c.addEventListener('focus', on); c.addEventListener('pointerleave', off); c.addEventListener('blur', off);
      c.addEventListener('click', () => { el.dispatchEvent(new CustomEvent('tk-sample', { bubbles: true, detail: c.dataset.s })); mark(); });
    });
    mark();
    const badge = document.getElementById('header-tray-count');
    if (badge) new MutationObserver(() => setTimeout(mark)).observe(badge, { childList: true });
    scene(el, p => el.style.setProperty('--s', calm ? 1 : .08 + 1.02 * ease(clamp((p - .12) / .42))));
  }

  /* ---------- Export: ship ---------- */
  function sea(el) {
    const S = ['imperial-gold', 'hassan-green', 'marble-31', 'new-imperial-red', 'atlantico', 'marble-05', 'black-galaxy', 'marble-28', 'viscont-white', 'marble-15', 'red-multicolor', 'steel-grey', 'marble-03', 'colombo-juprana', 'marble-08', 'moon-white', 'tan-brown', 'marble-04', 'surf-green', 'rosy-pink', 'marble-30'];
    const cargo = el.querySelector('.mo-cargo'), ship = el.querySelector('.mo-ship'), waves = $$('.mo-wave', el);
    cargo.innerHTML = S.map(s => `<i style="background-image:url(${stone(s)})"></i>`).join('');
    const box = [...cargo.children];
    scene(el, p => {
      const w = innerWidth - ship.offsetWidth;
      const sail = ease(clamp((p - .34) / .6)), load = clamp((p - .1) / .36);
      ship.style.transform = `translate3d(${w * (.04 + sail * .92)}px,0,0)`;
      box.forEach((b, i) => { const row = 2 - Math.floor(i / 7), k = clamp(load * 30 - row * 7 - i % 7, 0, 4) / 4; b.style.setProperty('--drop', `${-(1 - ease(k)) * 120}px`); b.style.setProperty('--o', clamp(k * 3)); });
      waves.forEach((v, i) => { v.style.transform = `translate3d(${((p * 900 * (i % 2 ? .6 : -1)) % 240) * .4}px,0,0)`; });
    });
    if (calm) return;
    let t = 0;
    always(el, dt => { t += dt; waves.forEach((v, i) => { v.style.backgroundPositionX = `${(t * (.012 + i * .008) * (i % 2 ? 1 : -1)) % 240}px`; }); });
  }

  /* ---------- Contact: number cut into granite ---------- */
  function engrave(el) {
    const b = el.querySelector('b'), text = b.textContent;
    b.setAttribute('aria-label', text);
    b.innerHTML = [...text].map(c => `<i aria-hidden="true">${c === ' ' ? '&nbsp;' : c}</i>`).join('');
    const chars = [...b.children];
    if (calm) return;
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--gx', (e.clientX - r.left) / r.width * 100 + '%'); el.style.setProperty('--gy', (e.clientY - r.top) / r.height * 100 + '%'); });
    const cv = document.createElement('canvas'), cx = cv.getContext('2d'), dust = [];
    el.append(cv);
    let k = 0, tip = null, old = 0;
    scene(el, (p, r) => { k = clamp((innerHeight * .96 - r.top) / (innerHeight * .62)) * chars.length; chars.forEach((c, i) => c.style.setProperty('--c', clamp(k - i))); });
    always(el, () => {
      const r = el.getBoundingClientRect();
      if (cv.width !== Math.round(r.width) || cv.height !== Math.round(r.height)) { cv.width = r.width; cv.height = r.height; }
      const c = chars[Math.min(chars.length - 1, Math.floor(k))].getBoundingClientRect();
      tip = { x: c.left - r.left + c.width * clamp(k % 1), y: c.top - r.top + c.height * (.25 + Math.random() * .5) };
      if (Math.abs(k - old) > .004 && k < chars.length) for (let i = 0; i < 7; i++) dust.push({ x: tip.x, y: tip.y, vx: (Math.random() - .3) * 5, vy: -Math.random() * 4 - 1, l: 1, s: 1 + Math.random() * 2.4 });
      old = k;
      cx.clearRect(0, 0, cv.width, cv.height);
      for (let i = dust.length - 1; i >= 0; i--) { const d = dust[i]; d.x += d.vx; d.y += d.vy; d.vy += .22; d.l -= .022; if (d.l <= 0) { dust.splice(i, 1); continue; } cx.fillStyle = `rgba(236,232,222,${d.l})`; cx.fillRect(d.x, d.y, d.s, d.s); }
    });
  }

  /* ---------- About: six lines dropped one on another ---------- */
  function core(el) {
    const holder = el.querySelector('.mo-stack > div'), items = $$('li', el);
    const T = ['assets/stones/imperial-gold.webp', 'assets/marble/marble-04.webp', 'assets/photos/sandstone-wall.webp', 'assets/photos/tile-onyx.webp', 'assets/photos/stacked-stone.webp', 'assets/stones/black-galaxy.webp'];
    const W = 430, D = 340, H = 50;
    holder.innerHTML = T.map(t => { const u = new URL(t, document.baseURI); return `<b style="--t:url('${u}')"><i style="left:${-W / 2}px;top:${-H / 2}px;width:${W}px;height:${H}px;transform:translateZ(${D / 2}px);background-size:${W}px;filter:brightness(.86)"></i><i style="left:${-D / 2}px;top:${-H / 2}px;width:${D}px;height:${H}px;transform:rotateY(90deg) translateZ(${W / 2}px);background-size:${W}px;filter:brightness(.6)"></i><i style="left:${-W / 2}px;top:${-D / 2}px;width:${W}px;height:${D}px;transform:rotateX(90deg) translateZ(${H / 2}px)"></i></b>`; }).join('');
    const plates = [...holder.children], n = plates.length;
    scene(el, p => {
      const t = calm ? n : .35 + p * (n + .1), z = getComputedStyle(holder).getPropertyValue('--z') || 1;
      holder.style.transform = `scale3d(${z},${z},${z}) rotateX(-27deg) rotateY(${-32 - p * 62}deg)`;
      plates.forEach((b, i) => {
        const k = clamp((t - i) / .75), fall = 1 - k * k, land = k >= 1 ? 0 : 0;
        b.style.transform = `translate3d(0,${150 - i * (H + 5) - fall * 620 + land}px,0) rotateY(${(1 - ease(k)) * (i % 2 ? 50 : -50) + (i % 2 ? 2.5 : -2)}deg)`;
        b.style.opacity = clamp(k * 5);
      });
      const on = clamp(Math.floor(t - .3), 0, n - 1);
      items.forEach((li, i) => li.classList.toggle('on', i === on));
    }, true);
  }

  /* ---------- Start ---------- */
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  if (!calm) (function pace() { const y = scrollY; speed += (clamp(y - lastY, -90, 90) - speed) * .16; if (Math.abs(speed) < .02) speed = 0; lastY = y; requestAnimationFrame(pace); })();
  function start() {
    lastY = scrollY;
    const each = (sel, fn) => { const e = document.querySelector(sel); if (e) fn(e); };
    const safe = f => { try { f(); } catch (e) { console.error('motion:', e); } };
    [() => each('.mo-belt', belt), () => each('.mo-walk', walk), () => each('.mo-hand', hand), () => each('.mo-sea', sea), () => each('.mo-cut', engrave), () => each('.mo-core', core), ribbonIn].forEach(safe);
    if (!calm) [headings, litText, () => watch('products-grid', 'saw'), () => watch('granite-gallery-grid', 'stand'), () => watch('sb-quick-grid', 'deal'), panels, photos, fly, () => hover && pointer()].forEach(safe);
    queue();
  }
  // after the page's own scripts have drawn their grids
  document.addEventListener('DOMContentLoaded', () => setTimeout(start));
  addEventListener('load', queue);
})();

/* Side menu: a click outside it, or Escape, closes it. */
(() => {
  const openButton = () => document.querySelector('#mobile-menu-btn[aria-expanded="true"]');
  document.addEventListener('click', e => {
    const b = openButton();
    if (!b || e.target.closest('#site-header')) return;
    e.preventDefault();
    e.stopPropagation();
    b.click();
  }, true);
  document.addEventListener('keydown', e => {
    const b = openButton();
    if (b && e.key === 'Escape') { b.click(); b.focus(); }
  });
})();
