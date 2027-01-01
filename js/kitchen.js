/* Kitchen preview: a drawn kitchen whose worktop, wall and floor take a slab photograph. */
(() => {
  // Rename a stone here. The files are in assets/kitchen (slab-01.jpg and slab-01-thumb.jpg, and so on).
  const NAMES = ['Black with White Veins', 'Light Grey Speckled', 'Blue Grey Linear', 'Pink Beige Flow', 'Blue Brown Waves', 'Pale Blue Waves', 'Black with White Flecks', 'Green Grey Speckled', 'Golden Yellow', 'Cream with Gold Veins', 'Charcoal Waves', 'Beige with Dark Stripes', 'Black Sparkle', 'Plain Cream', 'White with Grey Veins', 'Grey Sparkle'];
  const SLABS = NAMES.map((name, i) => {
    const file = `assets/kitchen/slab-${String(i + 1).padStart(2, '0')}`;
    return { name, img: `${file}.jpg`, thumb: `${file}-thumb.jpg` };
  });

  // Tall slabs for the wall, in assets/wall (wall-01.jpg and wall-01-thumb.jpg, and so on).
  // panels = how many slabs stand side by side. Each second one is mirrored (bookmatched)
  // unless mirror is false, for a photograph that already shows a bookmatched pair.
  const WALLS = [
    { name: 'Grey Green with Black Patches', panels: 4 },
    { name: 'Grey with Pink Patches', panels: 4 },
    { name: 'Dark Green with Gold Veins', panels: 6 },
    { name: 'Textured White Grey', panels: 4 },
    { name: 'Soft Green with Fine Veins', panels: 4 },
    { name: 'Fluted Taupe Bookmatch', panels: 3, mirror: false },
  ].map((w, i) => {
    const file = `assets/wall/wall-${String(i + 1).padStart(2, '0')}`;
    return { ...w, img: `${file}.jpg`, thumb: `${file}-thumb.jpg` };
  });

  // Floor slabs, in assets/floor (floor-01.jpg and floor-01-thumb.jpg, and so on)
  const FLOORS = ['White with Gold Veins', 'White with Fine Grey Veins', 'Beige with Brown Veins', 'Soft White Cloud', 'Grey Linear', 'Brown Blue Flow'].map((name, i) => {
    const file = `assets/floor/floor-${String(i + 1).padStart(2, '0')}`;
    return { name, img: `${file}.jpg`, thumb: `${file}-thumb.jpg` };
  });

  const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const poly = (pts, fill, extra = '') => `<polygon points="${pts}" fill="${fill}" ${extra}/>`;
  const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const oval = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
  const line = (d, stroke, width) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shadow = (cx, cy, rx, ry = 5, opacity = .7) => oval(cx, cy, rx, ry, 'url(#k-soft)', `opacity="${opacity}"`);

  // A stone surface: the slab photograph cut to a shape
  let clips = 0;
  function stone(surface, pts, x, y, w, h, fit = 'xMidYMid slice') {
    const id = `k-clip-${clips++}`;
    return `<clipPath id="${id}"><polygon points="${pts}"/></clipPath><image data-s="${surface}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${fit}" clip-path="url(#${id})"/>`;
  }

  // The floor: large tiles in a straight grid, drawn on a canvas so that each slab
  // photograph recedes in true perspective. Eye level y = 310, eye height 1.5 m.
  const VIEW = { w: 1000, h: 780, horizon: 310, eye: 1.5, focal: 900, back: 540, tile: 1.2 };

  function drawFloor(canvas, img) {
    const { w, h, horizon, eye, focal, back, tile } = VIEW;
    const k = canvas.width / w, g = canvas.getContext('2d');
    const far = focal * eye / (back - horizon);                       // depth of the back wall in metres
    const scale = y => (y - horizon) / eye;                           // pixels per metre on screen row y
    const side = Math.min(img.naturalWidth, img.naturalHeight);       // square tiles, cut from the slab
    const spare = [img.naturalWidth - side, img.naturalHeight - side];
    g.clearRect(0, 0, canvas.width, canvas.height);
    for (let py = Math.floor(back * k); py < h * k; py++) {
      const y = (py + .5) / k, s = scale(y), depth = (far - focal / s) / tile;
      const row = Math.floor(depth), v = depth - row;
      const slice = Math.max(1, side / (tile * s * k) * (focal / s) / (tile * eye) * .9);
      for (let col = -5; col <= 4; col++) {
        const left = w / 2 + (col + .5) * tile * s, width = tile * s;
        if (left > w || left + width < 0) continue;
        const half = (col + row) & 1;                                 // neighbours show the other half
        const sx = half * spare[0], sy = half * spare[1] + Math.min(v * side, side - slice);
        g.drawImage(img, sx, sy, side, slice, left * k, py, width * k + .6, 1.6);
      }
    }
    // grout lines
    g.strokeStyle = 'rgba(70, 72, 82, .55)';
    g.lineWidth = 1.8 * k;
    g.beginPath();
    for (let col = -5; col <= 5; col++) {
      const x = (col + .5) * tile;
      g.moveTo((w / 2 + x * scale(back)) * k, back * k);
      g.lineTo((w / 2 + x * scale(h)) * k, h * k);
    }
    for (let z = far - tile; z > 0; z -= tile) {
      const y = horizon + focal * eye / z;
      if (y > h) break;
      g.moveTo(0, y * k);
      g.lineTo(w * k, y * k);
    }
    g.stroke();
  }

  // The back wall: slabs standing floor to ceiling, side by side
  function wall({ img, panels = 4, mirror = true }) {
    const w = VIEW.w / panels;
    let out = '';
    for (let i = 0; i < panels; i++) {
      const x = i * w, flip = mirror && i % 2 ? `transform="translate(${2 * x + w} 0) scale(-1 1)"` : '';
      out += `<image href="${img}" x="${x}" y="84" width="${w}" height="478" preserveAspectRatio="xMidYMid slice" ${flip}/>`;
      if (i) out += rect(x - .5, 84, 1, 478, '#141c33', 'opacity=".28"');
    }
    return out;
  }

  /* ---------- cabinets and appliances ---------- */
  const handle = (x, y, w, h) => rect(x, y + 2, w, h, '#000', 'rx="2" opacity=".35"') + rect(x, y, w, h, 'url(#k-brass)', 'rx="2"');
  const front = (x, y, w, h) => rect(x + 1.5, y + 1.5, w - 3, h - 3, 'url(#k-cab)', 'rx="2"') + rect(x + 7, y + 7, w - 14, h - 14, 'none', 'rx="2" stroke="#fff" stroke-opacity=".09"');
  const drawer = (x, y, w, h) => front(x, y, w, h) + handle(x + w / 2 - 20, y + 9, 40, 4);
  const door = (x, y, w, h, hx, hy = y + 14) => front(x, y, w, h) + handle(hx, hy, 4, 34);

  function tallUnit() {
    return shadow(98, 561, 100, 9) + rect(20, 196, 156, 364, '#121a31') +
      door(22, 198, 76, 72, 88, 226) + door(98, 198, 76, 72, 104, 226) +
      // microwave
      rect(24, 272, 148, 62, 'url(#k-steel)', 'rx="3"') + rect(30, 278, 104, 50, 'url(#k-glass)', 'rx="2"') +
      rect(140, 278, 26, 14, '#0b0f18') + `<text x="153" y="289" text-anchor="middle" font-size="9" fill="#7fe3d0" font-family="monospace">12:30</text>` +
      [300, 310, 320].map(y => rect(144, y, 18, 4, '#3a404c', 'rx="2"')).join('') +
      // oven
      rect(24, 338, 148, 108, 'url(#k-steel)', 'rx="3"') + [46, 66, 130, 150].map(x => oval(x, 349, 5, 5, '#2a2f3a')).join('') +
      rect(82, 344, 32, 10, '#0b0f18', 'rx="2"') + rect(32, 364, 132, 74, 'url(#k-glass)', 'rx="3"') +
      rect(40, 404, 116, 2, '#8a93a3', 'opacity=".45"') + rect(40, 420, 116, 2, '#8a93a3', 'opacity=".45"') +
      rect(36, 361, 124, 6, 'url(#k-brass)', 'rx="3"') +
      drawer(22, 448, 152, 50) + drawer(22, 498, 152, 50) + rect(26, 548, 144, 12, '#090d18');
  }

  function fridge() {
    return shadow(903, 561, 100, 9) + rect(824, 194, 158, 366, '#3c414c') +
      rect(828, 198, 74, 226, 'url(#k-steel)', 'rx="3"') + rect(904, 198, 74, 226, 'url(#k-steel)', 'rx="3"') +
      rect(828, 428, 150, 122, 'url(#k-steel)', 'rx="3"') +
      // ice and water
      rect(842, 272, 40, 66, '#1b202b', 'rx="5"') + rect(848, 278, 28, 12, '#7fe3d0', 'opacity=".55" rx="2"') +
      rect(858, 296, 8, 12, '#8a93a3') + rect(848, 328, 28, 4, '#8a93a3') +
      [891, 909].map(x => rect(x + 2, 240, 5, 140, '#000', 'opacity=".25" rx="2"') + rect(x, 238, 5, 140, '#e6e9ee', 'rx="2.5"')).join('') +
      rect(848, 442, 110, 6, '#e6e9ee', 'rx="3"') + rect(828, 550, 150, 10, '#141821');
  }

  function baseRun() {
    return shadow(500, 561, 340, 8, .6) + rect(175, 420, 650, 128, '#0f1526') +
      // three drawers
      drawer(176, 422, 130, 36) + drawer(176, 458, 130, 44) + drawer(176, 502, 130, 46) +
      door(306, 422, 110, 126, 402) +
      drawer(416, 422, 168, 60) + drawer(416, 482, 168, 66) +
      door(584, 422, 66, 126, 638) + door(650, 422, 66, 126, 658) +
      // dishwasher
      front(716, 422, 108, 126) + rect(720, 426, 100, 18, 'url(#k-steel)', 'rx="2"') +
      [732, 744, 756].map(x => oval(x, 435, 2.5, 2.5, '#2a2f3a')).join('') + rect(786, 430, 26, 9, '#0b0f18', 'rx="1"') +
      handle(736, 454, 68, 5) +
      rect(181, 548, 638, 12, '#090d18');
  }

  function worktop() {
    return stone('counter', '181,398 819,398 825,410 175,410', 175, 398, 650, 12, 'none') +
      stone('counter', '175,410 825,410 825,422 175,422', 175, 410, 650, 12) +
      rect(175, 410, 650, 12, '#000', 'opacity=".2"') + rect(175, 409, 650, 1.6, '#fff', 'opacity=".5"') +
      rect(175, 422, 650, 7, '#000', 'opacity=".3"');
  }

  // Everything that stands on the back worktop
  function counterItems() {
    return [
      // chopping boards leaning on the wall
      shadow(225, 405, 38), oval(240, 378, 24, 26, '#b07c4c'), rect(197, 340, 42, 65, 'url(#k-wood)', 'rx="8" transform="rotate(-4 218 372)"'), oval(217, 350, 4, 4, '#5a3b22'),
      // utensil crock with wooden spoons
      shadow(272, 406, 22), line('M263 374 L252 338 M272 374 L272 330 M280 374 L294 340', '#a8754a', 4),
      oval(251, 335, 6, 9, '#b98558'), oval(272, 326, 7, 10, '#a8754a'), oval(296, 336, 6, 9, '#c49265'),
      path('M256 370 h32 l-3 35 h-26 z', 'url(#k-ceramic)'),
      // kettle
      shadow(330, 406, 34), path('M309 405 q-2 -38 22 -40 q24 2 22 40 z', 'url(#k-steel)'), path('M311 384 l-15 -14 6 -5 14 12 z', 'url(#k-steel)'),
      line('M316 368 q15 -28 30 0', '#20242f', 5), oval(331, 364, 6, 4, '#20242f'), rect(308, 402, 46, 4, '#20242f', 'rx="2"'),
      // spice jars
      [364, 378, 392].map((x, i) => rect(x, 384, 12, 21, ['#b5462f', '#c9982f', '#5f7d3d'][i], 'rx="2"') + rect(x, 380, 12, 5, '#2a2f3a', 'rx="1"')).join(''),
      // gas hob, pot and frying pan
      poly('431,399 569,399 578,409 422,409', '#0b0d12'), [462, 540].map(x => oval(x, 404, 22, 3.5, 'none', 'stroke="#6b7280" stroke-width="2"')).join(''),
      path('M437 372 h50 v24 q0 7 -8 7 h-34 q-8 0 -8 -7 z', 'url(#k-steel)'), rect(434, 368, 56, 6, '#3a404c', 'rx="3"'), rect(454, 361, 16, 8, '#20242f', 'rx="3"'),
      line('M437 378 h-9 v8 h9 M487 378 h9 v8 h-9', '#3a404c', 4),
      path('M514 390 h56 q-2 13 -14 13 h-28 q-12 0 -14 -13 z', '#23262e'), line('M569 392 l30 -8', '#15171d', 6),
      // sink and tap
      poly('640,399 730,399 738,409 632,409', 'url(#k-steel)'), poly('646,401 724,401 729,407 641,407', '#1a1e28'),
      line('M694 400 V352 a20 20 0 0 0 -40 0 v12', 'url(#k-steel)', 7), line('M694 390 l14 -7', '#c9cdd3', 4),
      // soap bottle
      shadow(755, 406, 13), rect(747, 378, 17, 27, '#7a5236', 'rx="4"'), line('M755 378 v-9 h-8', '#20242f', 3),
      // toaster
      shadow(794, 406, 30), rect(772, 374, 46, 30, 'url(#k-steel)', 'rx="10"'), rect(780, 372, 12, 4, '#20242f'), rect(797, 372, 12, 4, '#20242f'), rect(814, 384, 6, 8, '#20242f', 'rx="2"'),
    ].join('');
  }

  function shelf(x, y, w) {
    return rect(x, y + 8, w, 16, 'url(#k-drop)') + rect(x, y, w, 9, 'url(#k-wood)', 'rx="1.5"') + rect(x + 2, y + 9, w - 4, 2, '#ffe9b8');
  }
  const jar = (x, y, w, h, fill) => rect(x, y - h, w, h, '#fff', 'rx="5" opacity=".45"') + rect(x + 3, y - h * .72, w - 6, h * .72 - 3, fill, 'rx="3"') +
    rect(x, y - h, w, h, 'none', 'rx="5" stroke="#fff" stroke-opacity=".8"') + rect(x + 2, y - h - 7, w - 4, 8, 'url(#k-wood)', 'rx="2"');
  const bottle = (x, y, fill) => path(`M${x} ${y} v-27 q0 -6 5 -9 v-10 h6 v10 q5 3 5 9 v27 z`, fill) + rect(x + 4, y - 50, 8, 5, '#2a2f3a', 'rx="1"') + rect(x + 2, y - 22, 12, 12, '#efe9dc');
  const mug = (x, y, fill) => rect(x, y - 20, 18, 20, fill, 'rx="3"') + line(`M${x + 18} ${y - 15} q9 5 0 11`, fill, 3);
  const plate = (x, y) => oval(x, y - 19, 6, 19, 'url(#k-ceramic)', 'stroke="#c9c2b4"');
  const bowls = (x, y) => [0, 8, 16].map(d => path(`M${x} ${y - d - 10} h34 q-3 10 -10 10 h-14 q-7 0 -10 -10 z`, 'url(#k-ceramic)', 'stroke="#b8b0a2" stroke-width=".8"')).join('');

  function shelves() {
    return shelf(196, 262, 178) + shelf(196, 328, 178) + shelf(626, 262, 178) +
      jar(208, 262, 30, 40, '#d9b56a') + jar(244, 262, 30, 48, '#c98b52') + jar(280, 262, 30, 34, '#8a6a48') + bowls(322, 262) +
      bottle(210, 328, '#5d6b2f') + bottle(232, 328, '#8a4a22') + [272, 284, 296].map(x => plate(x, 328)).join('') + mug(324, 328, '#c4563a') + mug(348, 328, '#efe9dc') +
      mug(640, 262, '#efe9dc') + mug(668, 262, '#1f2a4d') + jar(704, 262, 26, 36, '#6f8a4a') +
      // trailing plant
      path('M756 262 l-4 -24 h34 l-4 24 z', '#b8683f') + line('M770 240 q-26 -4 -34 14 q-6 14 -2 34 M772 240 q22 -2 24 18 q0 14 6 26', '#4d6b45', 2.5) +
      [[757, 229], [770, 222], [784, 231], [741, 245], [734, 262], [734, 282], [794, 250], [799, 270], [803, 284], [764, 236], [778, 238]]
        .map(([x, y], i) => oval(x, y, 9, 5.5, i % 2 ? '#4d6b45' : '#6a8b52', `transform="rotate(${(i * 47) % 90 - 45} ${x} ${y})"`)).join('') +
      // hanging rail
      '<g transform="translate(66 -8)">' + line('M634 322 H756', 'url(#k-brass)', 4) + [650, 680, 710, 738].map(x => line(`M${x} 322 v38`, '#c9cdd3', 3)).join('') +
      oval(650, 369, 9, 10, 'url(#k-steel)') + rect(673, 358, 14, 24, 'url(#k-steel)', 'rx="3"') +
      oval(710, 372, 7, 15, 'none', 'stroke="#c9cdd3" stroke-width="2"') + line('M710 358 v28', '#c9cdd3', 1.5) + rect(732, 356, 12, 28, '#a8754a', 'rx="5"') + '</g>';
  }

  function hood() {
    return rect(470, 86, 60, 166, 'url(#k-steel)') + poly('470,250 530,250 580,292 420,292', 'url(#k-steel)') +
      rect(420, 292, 160, 10, '#2a2f3a') + [455, 545].map(x => oval(x, 302, 14, 2.5, '#fff3cf') + oval(x, 340, 40, 44, 'url(#k-glow)')).join('');
  }

  function ceiling() {
    return rect(0, -10, 1000, 94, 'url(#k-ceil)') + rect(0, 84, 1000, 4, '#fff') + rect(0, 88, 1000, 16, 'url(#k-drop)') +
      [110, 300, 700, 890].map(x => oval(x, 58, 22, 6, '#c9c3b6') + oval(x, 59, 16, 4, '#fffbe8') + oval(x, 78, 55, 30, 'url(#k-glow)')).join('');
  }

  /* ---------- island, stools, lights ---------- */
  function island() {
    let flutes = '';
    for (let x = 332; x < 668; x += 14) flutes += rect(x, 476, 8, 206, 'url(#k-flute)');
    return rect(325, 476, 350, 206, '#7d593c') + flutes + rect(325, 682, 350, 8, '#1a120c') +
      stone('counter', '285,476 325,476 325,690 285,690', 285, 476, 40, 214) +
      stone('counter', '675,476 715,476 715,690 675,690', 675, 476, 40, 214) +
      rect(285, 476, 430, 214, 'url(#k-under)') + rect(325, 476, 4, 206, '#000', 'opacity=".3"') + rect(671, 476, 4, 206, '#000', 'opacity=".3"') +
      stone('counter', '325,434 675,434 715,462 285,462', 285, 434, 430, 28, 'none') + poly('325,434 675,434 715,462 285,462', 'url(#k-gloss)') +
      stone('counter', '285,462 715,462 715,476 285,476', 285, 448, 430, 42) + rect(285, 462, 430, 14, '#000', 'opacity=".14"') + rect(285, 461, 430, 1.8, '#fff', 'opacity=".6"');
  }

  function islandItems() {
    const fruit = (x, y, r, fill) => oval(x, y, r, r, fill) + oval(x - r * .35, y - r * .35, r * .3, r * .22, '#fff', 'opacity=".45"');
    const glass = x => shadow(x, 452, 13, 3) + oval(x, 452, 10, 2.5, '#fff', 'opacity=".75"') + line(`M${x} 451 v-18`, '#fff', 2) +
      path(`M${x - 12} 410 q-2 23 12 23 q14 0 12 -23 z`, '#fff', 'opacity=".32" stroke="#fff" stroke-width="1.4"') + path(`M${x - 11} 421 q2 11 11 11 q9 0 11 -11 z`, '#7c1f33', 'opacity=".9"');
    return [
      // vase with leafy branches
      shadow(358, 452, 30), line('M358 420 C354 390 338 372 326 356 M358 420 C360 388 372 366 392 352 M358 420 C356 392 358 368 354 342', '#5c4a30', 2.5),
      [[326, 356], [334, 372], [343, 386], [320, 370], [392, 352], [378, 364], [369, 384], [396, 369], [354, 340], [344, 356], [366, 358], [350, 374]]
        .map(([x, y], i) => oval(x, y, 11, 5.5, i % 3 ? '#54784a' : '#759a5e', `transform="rotate(${(i * 53) % 110 - 55} ${x} ${y})"`)).join(''),
      path('M346 416 h24 q16 18 6 36 h-36 q-10 -18 6 -36 z', 'url(#k-ceramic)'),
      // fruit bowl
      shadow(480, 453, 58), fruit(452, 432, 13, '#d99a2b'), fruit(474, 427, 14, '#c4563a'), fruit(498, 431, 13, '#8fa646'), fruit(514, 436, 11, '#e0b23a'), fruit(464, 438, 11, '#a9352c'),
      path('M432 436 h100 q-10 19 -50 19 t-50 -19 z', 'url(#k-ceramic)'),
      // board with lemons
      poly('544,443 606,443 612,454 540,454', 'url(#k-wood)'), fruit(562, 441, 8, '#e8c53d'), fruit(578, 444, 8, '#f0d04a'),
      glass(636), glass(664),
    ].join('');
  }

  const stool = x => shadow(x, 722, 60, 9) +
    line(`M${x - 34} 566 L${x - 47} 720 M${x + 34} 566 L${x + 47} 720`, 'url(#k-brass)', 6) +
    line(`M${x - 26} 566 L${x - 32} 706 M${x + 26} 566 L${x + 32} 706`, '#8f7545', 4) +
    line(`M${x - 43} 668 H${x + 43}`, 'url(#k-brass)', 5) +
    rect(x - 48, 548, 96, 22, 'url(#k-leather)', 'rx="11"') + rect(x - 40, 551, 80, 4, '#fff', 'opacity=".16" rx="2"');

  const pendant = x => rect(x - 1, 60, 2, 100, '#20242f') + rect(x - 7, 154, 14, 8, 'url(#k-brass)') +
    oval(x, 225, 85, 62, 'url(#k-glow)') + path(`M${x - 32} 192 a32 33 0 0 1 64 0 z`, 'url(#k-shade)') +
    rect(x - 32, 190, 64, 3, 'url(#k-brass)') + oval(x, 193, 29, 4, '#ffefc4');

  const gradient = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="k-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">` +
    stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('') + '</linearGradient>';
  const radial = (id, color, a) => `<radialGradient id="k-${id}"><stop offset="0" stop-color="${color}" stop-opacity="${a}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;

  function scene() {
    return `<svg viewBox="0 0 ${VIEW.w} ${VIEW.h}" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      ${gradient('cab', [[0, '#2a365f'], [1, '#192141']])}
      ${gradient('steel', [[0, '#7d848f'], [.18, '#c3c8cf'], [.34, '#eef0f3'], [.6, '#aab0b9'], [1, '#6f7682']], 1, 0)}
      ${gradient('brass', [[0, '#e6cd94'], [.5, '#c3a46b'], [1, '#8f7545']])}
      ${gradient('wood', [[0, '#b98558'], [.5, '#9c6c44'], [1, '#85593a']], 1, 1)}
      ${gradient('flute', [[0, '#5f422c'], [.45, '#b2845c'], [1, '#6d4c33']], 1, 0)}
      ${gradient('glass', [[0, '#2a3242'], [.45, '#0c1019'], [.55, '#1f2735'], [1, '#080b12']], 1, 1)}
      ${gradient('ceramic', [[0, '#d9d3c7'], [.4, '#fbf9f4'], [1, '#c4bdae']], 1, 0)}
      ${gradient('leather', [[0, '#3a4468'], [1, '#1c2240']])}
      ${gradient('shade', [[0, '#48506a'], [.4, '#262c40'], [1, '#141824']], 1, 0)}
      ${gradient('ceil', [[0, '#d9d4c9'], [1, '#f6f3ec']])}
      ${gradient('drop', [[0, '#0a0e1c', .35], [1, '#0a0e1c', 0]])}
      ${gradient('under', [[0, '#141c33', .4], [.3, '#141c33', 0]])}
      ${gradient('wallshade', [[0, '#141c33', .22], [.3, '#141c33', 0], [.7, '#141c33', 0], [1, '#141c33', .24]], 1, 0)}
      ${gradient('gloss', [[.2, '#fff', 0], [.45, '#fff', .26], [.7, '#fff', 0]], 1, 1)}
      ${gradient('sheen', [[0, '#fff', 0], [.5, '#fff', .26], [1, '#fff', 0]], 1, 0)}
      ${gradient('floorshade', [[0, '#141c33', .16], [.4, '#141c33', 0]])}
      ${radial('glow', '#ffeec8', .55)}
      ${radial('soft', '#0a0e1c', .65)}
      <linearGradient id="k-fade" gradientUnits="userSpaceOnUse" x1="0" y1="560" x2="0" y2="780"><stop offset="0" stop-color="#fff" stop-opacity=".36"/><stop offset="1" stop-color="#fff" stop-opacity=".08"/></linearGradient>
      <mask id="k-mirror" maskUnits="userSpaceOnUse" x="0" y="560" width="1000" height="220">${rect(0, 560, 1000, 220, 'url(#k-fade)')}</mask>
      <filter id="k-blur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.3"/></filter>
    </defs>

    <!-- everything standing at the back, grouped so the polished floor can reflect it -->
    <g id="k-back">
      <g data-wall></g>
      ${rect(0, 84, 1000, 478, 'url(#k-wallshade)')}
      ${ceiling()}
      ${hood()}
      ${shelves()}
      ${baseRun()}
      ${worktop()}
      ${counterItems()}
      ${tallUnit()}
      ${fridge()}
    </g>

    <!-- polished floor: shade, mirror images of what stands on it, light streaks -->
    ${rect(0, 560, 1000, 220, 'url(#k-floorshade)')}
    <g mask="url(#k-mirror)"><g filter="url(#k-blur)"><use href="#k-back" transform="translate(0 1120) scale(1 -1)"/></g></g>
    <g filter="url(#k-blur)">
      <use href="#k-island" transform="translate(0 1380) scale(1 -1)" opacity=".3"/>
      <use href="#k-stools" transform="translate(0 1440) scale(1 -1)" opacity=".3"/>
    </g>
    ${poly('95,560 175,560 20,780 -160,780', 'url(#k-sheen)')}
    ${poly('215,560 235,560 120,780 80,780', 'url(#k-sheen)')}
    ${poly('800,560 870,560 1040,780 900,780', 'url(#k-sheen)')}

    ${shadow(500, 690, 270, 26, .9)}
    <g id="k-island">${island()}</g>
    ${islandItems()}
    <g id="k-stools">${stool(392)}${stool(608)}</g>
    ${pendant(350)}${pendant(650)}
    </svg>`;
  }

  const photos = new Map();
  function paintFloor(canvas, src) {
    canvas.dataset.src = src;
    let img = photos.get(src);
    if (!img) { img = new Image(); img.src = src; photos.set(src, img); }
    const draw = () => { if (canvas.dataset.src === src) drawFloor(canvas, img); };
    if (img.complete && img.naturalWidth) draw(); else img.addEventListener('load', draw, { once: true });
  }

  window.TektonKitchen = {
    SLABS,
    WALLS,
    FLOORS,
    build(el) { el.innerHTML = `<canvas width="${VIEW.w * 2}" height="${VIEW.h * 2}"></canvas>${scene()}`; },
    paint(el, surface, slab) {
      if (surface === 'floor') paintFloor(el.querySelector('canvas'), slab.img);
      else if (surface === 'wall') el.querySelector('[data-wall]').innerHTML = wall(slab);
      else el.querySelectorAll(`image[data-s="${surface}"]`).forEach(i => i.setAttribute('href', slab.img));
    },
  };
})();
