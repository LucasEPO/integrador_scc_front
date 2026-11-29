import * as THREE from 'three';

type Basic = THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
type Edges = THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>;

interface Card {
  g: THREE.Group;
  fill: Basic;
  edge: Edges;
  bar: Basic;
  a: Basic;
  b: Basic;
  dot: Basic;
  speed: number;
  phase: number;
  amp: number;
  y0: number;
}

const SPAN = 11;
const COUNT = 44;

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function createRenderer(canvas: HTMLCanvasElement): THREE.WebGLRenderer | null {
  try {
    return new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    return null;
  }
}

export function createTicketFlowScene(
  canvas: HTMLCanvasElement,
  hero: HTMLElement,
  reduceMotion: boolean,
): () => void {
  const renderer = createRenderer(canvas);
  if (!renderer) return () => {};

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  const world = new THREE.Group();
  scene.add(world);
  let baseZ = 15;

  const C = {
    lilac: new THREE.Color(0xe9e0fd),
    violet: new THREE.Color(0x6a3de8),
    ok: new THREE.Color(0x117650),
    gray: new THREE.Color(0xc9c0e0),
    white: new THREE.Color(0xffffff),
    tint: new THREE.Color(0xf3eefd),
  };

  const cardGeo = new THREE.PlaneGeometry(2, 1.25);
  const edgeGeo = new THREE.EdgesGeometry(cardGeo);
  const barGeo = new THREE.PlaneGeometry(0.75, 0.13);
  const l1Geo = new THREE.PlaneGeometry(1.4, 0.07);
  const l2Geo = new THREE.PlaneGeometry(0.95, 0.07);
  const dotGeo = new THREE.CircleGeometry(0.1, 18);

  const mk = (geo: THREE.BufferGeometry, color: number): Basic =>
    new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({ color, transparent: true, side: THREE.DoubleSide }),
    );

  const cards: Card[] = [];
  for (let i = 0; i < COUNT; i++) {
    const g = new THREE.Group();
    const fill = mk(cardGeo, 0xffffff);
    const edge: Edges = new THREE.LineSegments(
      edgeGeo,
      new THREE.LineBasicMaterial({ color: 0x6a3de8, transparent: true }),
    );
    const bar = mk(barGeo, 0xe9e0fd);
    bar.position.set(-0.55, 0.4, 0.012);
    const a = mk(l1Geo, 0xd9ccf7);
    a.position.set(-0.3, 0.08, 0.012);
    const b = mk(l2Geo, 0xd9ccf7);
    b.position.set(-0.52, -0.1, 0.012);
    const dot = mk(dotGeo, 0xc9c0e0);
    dot.position.set(0.78, -0.42, 0.012);

    g.add(fill, edge, bar, a, b, dot);
    g.position.set(rnd(-SPAN, SPAN), rnd(-4.2, 4.2), rnd(-7, 2));
    g.rotation.set(rnd(-0.15, 0.15), rnd(-0.35, 0.35), rnd(-0.08, 0.08));
    g.scale.setScalar(rnd(0.8, 1.25));
    world.add(g);

    cards.push({
      g, fill, edge, bar, a, b, dot,
      speed: rnd(0.35, 0.7),
      phase: rnd(0, Math.PI * 2),
      amp: rnd(0.1, 0.3),
      y0: g.position.y,
    });
  }

  function paint(c: Card) {
    const p = (c.g.position.x + SPAN) / (2 * SPAN);
    const fade = Math.min(1, p / 0.1, (1 - p) / 0.1);
    c.fill.material.opacity = fade * 0.9;
    c.fill.material.color.copy(C.white).lerp(C.tint, smooth(0.55, 0.9, p));
    c.edge.material.opacity = fade * (0.3 + 0.45 * p);
    c.bar.material.color.copy(C.lilac).lerp(C.violet, smooth(0.3, 0.45, p));
    c.bar.material.opacity = fade;
    c.a.material.opacity = fade;
    c.b.material.opacity = fade;
    c.dot.material.color
      .copy(C.gray)
      .lerp(C.violet, smooth(0.3, 0.45, p))
      .lerp(C.ok, smooth(0.78, 0.88, p));
    c.dot.material.opacity = fade;
  }

  function update(t: number, dt: number) {
    for (const c of cards) {
      c.g.position.x += c.speed * dt;
      if (c.g.position.x > SPAN) c.g.position.x = -SPAN;
      c.g.position.y = c.y0 + Math.sin(t * 0.0006 + c.phase) * c.amp;
      paint(c);
    }
  }

  function resize() {
    const w = hero.clientWidth;
    const h = hero.clientHeight;
    if (!w || !h) return;
    renderer!.setSize(w, h, false);
    camera.aspect = w / h;
    baseZ = 15 + (camera.aspect < 1 ? (1 - camera.aspect) * 12 : 0);
    camera.updateProjectionMatrix();
    if (reduceMotion) drawOnce();
  }

  let mx = 0;
  let my = 0;
  let visible = true;
  let raf = 0;
  let last = performance.now();

  const onPointerMove = (e: PointerEvent) => {
    const r = hero.getBoundingClientRect();
    mx = ((e.clientX - r.left) / r.width) * 2 - 1;
    my = ((e.clientY - r.top) / r.height) * 2 - 1;
  };
  hero.addEventListener('pointermove', onPointerMove);

  function drawOnce() {
    camera.position.set(0, 0, baseZ);
    camera.lookAt(0, 0, 0);
    renderer!.render(scene, camera);
  }

  function frame(now: number) {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(now, dt);

    const s = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight || 1)));
    world.rotation.y = s * 0.5;
    camera.position.x += (mx * 1.2 - camera.position.x) * 0.04;
    camera.position.y += (-my * 0.8 - s * 1.2 - camera.position.y) * 0.04;
    camera.position.z = baseZ + s * 5;
    camera.lookAt(0, 0, 0);
    renderer!.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf || reduceMotion) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  for (const c of cards) paint(c);
  resize();

  const ro = new ResizeObserver(resize);
  ro.observe(hero);

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start();
    },
    { threshold: 0 },
  );
  io.observe(hero);

  document.addEventListener('visibilitychange', start);

  if (reduceMotion) drawOnce();
  else start();

  return () => {
    if (raf) cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    document.removeEventListener('visibilitychange', start);
    hero.removeEventListener('pointermove', onPointerMove);
    world.traverse((obj) => {
      const m = (obj as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(m)) m.forEach((x) => x.dispose());
      else if (m) m.dispose();
    });
    [cardGeo, edgeGeo, barGeo, l1Geo, l2Geo, dotGeo].forEach((g) => g.dispose());
    renderer.dispose();
  };
}
