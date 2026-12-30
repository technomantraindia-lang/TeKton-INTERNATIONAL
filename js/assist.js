/* "Need help?" pop-up: shows once per visit after the visitor has scrolled one screen (one or two scrolls). */
(function () {
  const KEY = 'tekton_assist_seen';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  let ctx;
  function chime() {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    ctx = ctx || new A();
    const play = () => [[880, 0], [1318.5, .13]].forEach(([f, d]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + d;
      o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.18, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .5);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .55);
    });
    // browsers keep sound off until the visitor has clicked, tapped or pressed a key
    if (ctx.state === 'running') return play();
    const unlock = () => { removeEventListener('pointerdown', unlock); removeEventListener('keydown', unlock); ctx.resume().then(play); };
    if (navigator.userActivation && navigator.userActivation.hasBeenActive) return unlock();
    addEventListener('pointerdown', unlock); addEventListener('keydown', unlock);
  }
  function show() {
    removeEventListener('scroll', check);
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    const box = document.createElement('div');
    box.setAttribute('role', 'status');
    box.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:200;width:min(320px,calc(100vw - 32px));background:#fff;color:#17203a;padding:18px 44px 18px 18px;border-radius:14px;box-shadow:0 18px 50px -12px rgba(0,0,0,.45);font:600 16px/1.4 inherit;font-family:inherit';
    box.innerHTML = '<p style="margin:0 0 12px">We are here if you need any assistance.</p>'
      + '<a href="https://wa.me/917573950702?text=Hello%20Tekton%20International%2C%20I%20need%20some%20assistance." target="_blank" rel="noopener" style="display:inline-block;background:#0f7a3d;color:#fff;padding:10px 16px;border-radius:30px;text-decoration:none;font-size:15px">Chat on WhatsApp</a>'
      + '<button type="button" aria-label="Close" style="position:absolute;top:6px;right:8px;width:34px;height:34px;border:0;background:none;color:inherit;font-size:24px;cursor:pointer">&times;</button>';
    box.querySelector('button').addEventListener('click', () => box.remove());
    document.body.appendChild(box);
    if (box.animate) box.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 400, easing: 'ease-out' });
    chime();
    setTimeout(() => box.remove(), 12000);
  }
  function check() { if (scrollY > innerHeight * .8) show(); }
  addEventListener('scroll', check, { passive: true });
})();
