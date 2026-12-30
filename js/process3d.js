/* Block-to-crate scene (WebGL). app.js loads three.js, then this file, and calls draw(p) with the scroll progress. */
window.tektonProcess3D = function (stage, textureSrc, rawSrc) {
  const T3 = window.THREE;
  const N = 7, T = .38, H = 2.2, D = 3.4, W = N * T;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const part = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };

  const renderer = new T3.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = T3.SRGBColorSpace;
  renderer.toneMapping = T3.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T3.PCFSoftShadowMap;
  stage.appendChild(renderer.domElement);

  const scene = new T3.Scene(), camera = new T3.PerspectiveCamera(26, 1, .1, 100);

  // A small photo studio, rendered once, gives polished stone and steel something to reflect
  const studio = new T3.Scene();
  studio.background = new T3.Color(0x6f6c68);
  const panel = (w, h, x, y, z, power) => {
    const m = new T3.Mesh(new T3.PlaneGeometry(w, h), new T3.MeshBasicMaterial({ color: new T3.Color(power, power, power), side: T3.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m);
  };
  panel(10, 4, 0, 8, 2, 5); panel(2, 8, -8, 2, 4, 3); panel(3, 8, 8, 3, 1, 2); panel(8, 3, 2, 1, 9, 1.4);
  scene.environment = new T3.PMREMGenerator(renderer).fromScene(studio, .03).texture;

  const sun = new T3.DirectionalLight(0xfff4e6, 2.4);
  sun.position.set(3, 7, 5); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; sun.shadow.bias = -.0005;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
  scene.add(sun, new T3.HemisphereLight(0xffffff, 0x8d8578, .5));

  const floor = new T3.Mesh(new T3.PlaneGeometry(30, 30), new T3.ShadowMaterial({ opacity: .22 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -H / 2 - .2; floor.receiveShadow = true;
  scene.add(floor);

  const world = new T3.Group(); scene.add(world);

  /* ----- textures ----- */
  let render = () => {};
  const loader = new T3.TextureLoader();
  const load = src => {
    const t = loader.load(src, () => render());
    t.colorSpace = T3.SRGBColorSpace; t.wrapS = t.wrapT = T3.MirroredRepeatWrapping;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  };
  const stone = load(textureSrc), raw = load(rawSrc);

  /* ----- slabs: rough outside (quarry face), flat once trimmed ----- */
  const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, y, z) => {
    const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z);
    const f = [x - i, y - j, z - k].map(t => t * t * (3 - 2 * t));
    const mix = (a, b, t) => a + (b - a) * t;
    const row = (dy, dz) => mix(hash(i, j + dy, k + dz), hash(i + 1, j + dy, k + dz), f[0]);
    return mix(mix(row(0, 0), row(1, 0), f[1]), mix(row(0, 1), row(1, 1), f[1]), f[2]) - .5;
  };
  const rough = (x, y, z) => noise(x * 1.6, y * 1.6, z * 1.6) * .2 + noise(x * 5, y * 5, z * 5) * .07 + noise(x * 13, y * 13, z * 13) * .025;

  function slabGeometry(i) {
    const g = new T3.BoxGeometry(T, H, D, 5, 30, 46).toNonIndexed();
    const pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv;
    const cx = (i - (N - 1) / 2) * T;
    const flat = pos.array.slice(), bumpy = pos.array.slice();
    for (let v = 0; v < pos.count; v++) {
      const x = pos.getX(v) + cx, y = pos.getY(v), z = pos.getZ(v);
      // one continuous pattern through the whole block, so neighbouring slabs match
      const nx = Math.abs(nor.getX(v)), ny = Math.abs(nor.getY(v));
      if (nx > .5) uv.setXY(v, z / D + .5 + i * .012, y / H + .5);
      else if (ny > .5) uv.setXY(v, z / D + .5, x / W + .5);
      else uv.setXY(v, x / W + .5, y / H + .5);
      // push only the outside of the block; sawn faces stay flat
      const ex = Math.abs(Math.abs(x) - W / 2) < 1e-4, ey = Math.abs(Math.abs(y) - H / 2) < 1e-4, ez = Math.abs(Math.abs(z) - D / 2) < 1e-4;
      const d = rough(x, y, z);
      if (ex) bumpy[v * 3] += Math.sign(x) * d;
      if (ey) bumpy[v * 3 + 1] += Math.sign(y) * (y > 0 ? d : d * .2);
      if (ez) bumpy[v * 3 + 2] += Math.sign(z) * d;
    }
    const make = arr => { const t = g.clone(); t.setAttribute('position', new T3.BufferAttribute(arr, 3)); t.computeVertexNormals(); return t; };
    const a = make(bumpy), b = make(flat);
    a.morphAttributes.position = [b.attributes.position];
    a.morphAttributes.normal = [b.attributes.normal];
    return a;
  }

  const slabs = Array.from({ length: N }, (_, i) => {
    const sawn = () => new T3.MeshPhysicalMaterial({ map: stone, roughness: .85, envMapIntensity: .5, clearcoat: 0, clearcoatRoughness: .04 });
    const skin = () => new T3.MeshStandardMaterial({ map: raw, color: new T3.Color(2.3, 1.95, 1.75), bumpMap: raw, bumpScale: 3, roughness: .95, envMapIntensity: .4, flatShading: true });
    const faces = [sawn(), sawn(), skin(), skin(), skin(), skin()];   // +x -x +y -y +z -z
    if (i === 0) faces[1] = skin();
    if (i === N - 1) faces[0] = skin();
    const mesh = new T3.Mesh(slabGeometry(i), faces);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    world.add(mesh);
    return mesh;
  });

  /* ----- gang saw ----- */
  const steel = new T3.MeshStandardMaterial({ color: 0xc4cad4, metalness: .9, roughness: .3 });
  const paint = new T3.MeshStandardMaterial({ color: 0x1d3a66, metalness: .4, roughness: .45 });
  const solid = (group, mat, w, h, d, x, y, z) => {
    const m = new T3.Mesh(new T3.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.castShadow = true; group.add(m); return m;
  };
  const saw = new T3.Group(); world.add(saw);
  for (let i = 1; i < N; i++) solid(saw, steel, .018, .22, D + 1, (i - N / 2) * T, 0, 0);
  for (const z of [-1, 1]) solid(saw, paint, W + .5, .34, .16, 0, 0, z * (D / 2 + .55));

  /* ----- timber crate ----- */
  const grain = document.createElement('canvas'); grain.width = 512; grain.height = 64;
  const c = grain.getContext('2d');
  c.fillStyle = '#c3955f'; c.fillRect(0, 0, 512, 64);
  for (let i = 0; i < 90; i++) {
    c.strokeStyle = `rgba(${90 + hash(i, 1, 0) * 50}, 56, 22, ${.12 + hash(i, 2, 0) * .3})`;
    c.lineWidth = .5 + hash(i, 3, 0) * 2;
    const y = hash(i, 4, 0) * 64;
    c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(170, y + hash(i, 5, 0) * 8 - 4, 340, y + hash(i, 6, 0) * 8 - 4, 512, y); c.stroke();
  }
  const woodMap = new T3.CanvasTexture(grain); woodMap.colorSpace = T3.SRGBColorSpace;
  const wood = new T3.MeshStandardMaterial({ map: woodMap, roughness: .8, envMapIntensity: .4 });
  const crate = new T3.Group(); world.add(crate);
  const beam = (w, h, d, x, y, z) => {
    const long = Math.max(w, h, d), m = solid(crate, wood, long, w === long ? h : w, d === long ? h : d, x, y, z);
    if (h === long) m.rotation.z = Math.PI / 2;
    else if (d === long) m.rotation.y = Math.PI / 2;
    return m;
  };
  const CW = W + N * .07 + .3, CD = D + .34, b = .14, top = H / 2 + .14, base = -H / 2 - .09;
  for (const x of [-CW / 2, 0, CW / 2]) beam(b, b, CD + b, x, base - .04, 0);
  for (const z of [-CD / 2, CD / 2]) {
    beam(CW + b, b, b, 0, base + .08, z);
    beam(CW + b, b, b, 0, top, z);
    for (const x of [-CW / 2, CW / 2]) beam(b, top - base, b, x, (top + base) / 2, z);
  }
  for (const x of [-CW / 2, CW / 2]) {
    beam(b, b, CD, x, top, 0);
    beam(b, b, CD, x, 0, 0);
    beam(b, top - base, b, x, (top + base) / 2, 0);
  }

  /* ----- animation ----- */
  let p = 0;
  function pose() {
    const down = part(p, .1, .31), away = part(p, .31, .39), open = part(p, .36, .52), pol = part(p, .5, .72);
    const pack = part(p, .72, .84), lid = part(p, .8, .95);
    const gap = .42 * open * (1 - pack) + .07 * pack;
    slabs.forEach((mesh, i) => {
      const k = i - (N - 1) / 2, shine = clamp(pol * 1.7 - i * .1), trim = clamp(pol * 2 - i * .12);
      mesh.position.set(k * (T + .004 + gap), Math.sin(shine * Math.PI) * .14, 0);
      mesh.morphTargetInfluences[0] = trim;
      mesh.material.forEach(m => {
        if (m.isMeshPhysicalMaterial) {
          m.roughness = .85 - .7 * shine; m.clearcoat = shine; m.envMapIntensity = .5 + .7 * shine;
        } else {
          const done = trim > .5;
          m.map = done ? stone : raw; done ? m.color.setRGB(1, 1, 1) : m.color.setRGB(2.3, 1.95, 1.75);
          m.bumpScale = done ? 0 : 3; m.roughness = done ? .4 : .95; m.flatShading = !done;
          if (m.userData.done !== done) { m.userData.done = done; m.needsUpdate = true; }
        }
      });
    });
    saw.visible = down > 0 && away < 1;
    saw.position.set(0, H / 2 + 1.3 - down * (H + 1.15) + away * (H + 1.6), Math.sin(p * 420) * .22 * (1 - away));
    crate.visible = lid > 0;
    crate.position.y = (1 - lid) * 4;

    const yaw = -.62 - .42 * open * (1 - pack) - .25 * p;
    world.rotation.y = yaw;
    const spread = (N - 1) * gap + W;
    // pull the camera back as far as the widest thing on screen needs
    const reach = Math.max(spread * Math.abs(Math.sin(yaw)) + D * Math.abs(Math.cos(yaw)) * .35 + D * .65, spread * .85 + 1.6);
    const half = Math.tan(camera.fov * Math.PI / 360);
    const dist = Math.max(reach / 2 / (half * camera.aspect), (H + 1.7) / 2 / half) * 1.08 + 1.2;
    const lift = .36;
    camera.position.set(0, Math.sin(lift) * dist, Math.cos(lift) * dist);
    camera.lookAt(0, .05, 0);
  }

  render = () => { pose(); renderer.render(scene, camera); };
  new ResizeObserver(() => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    render();
  }).observe(stage);

  return q => { p = q; render(); };
};
