// tunnel.js — WebGL tunnel home. Scroll progress (0..1) is driven by
// scroll.js; this module only renders the scene for a given progress.
let THREE = null; // loaded dynamically so a CDN failure never breaks the site

let progress = 0;
let targetProgress = 0;
let renderer = null;
let scene = null;
let camera = null;
let titleMesh = null;
let rafId = null;
let homeActive = true;
let failed = false;
let autoTween = null;

export function getTunnelProgress() { return targetProgress; }

export function setTunnelProgress(p) {
  autoTween = null;
  targetProgress = Math.max(0, Math.min(1, p));
  document.body.classList.toggle('tunnel-done', targetProgress > 0.82);
  const cue = document.getElementById('tunnel-cue');
  if (cue) cue.style.opacity = String(Math.max(0, 1 - targetProgress * 3));
  const fade = document.getElementById('tunnel-fade');
  if (fade) fade.style.opacity = String(Math.max(0, (targetProgress - 0.86) / 0.14));
}

// Auto-advance: after a small scroll the tunnel glides to its end by
// itself, so the visitor does not have to keep scrolling. Any manual
// setTunnelProgress call cancels it (scrolling back up takes control).
export function autoAdvanceTunnel(onDone) {
  if (autoTween || targetProgress >= 1) return false;
  autoTween = { from: targetProgress, start: performance.now(), dur: 2300, onDone };
  startLoop();
  return true;
}
export function isAutoAdvancing() { return autoTween !== null; }
export function cancelAutoAdvance() { autoTween = null; }

export function setTunnelActive(active) {
  homeActive = active;
  if (active) startLoop(); else stopLoop();
}

function makeTitleTexture() {
  const c = document.createElement('canvas');
  c.width = 2048; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // Soft blur baked into the texture: draw several offset passes.
  ctx.font = '500 250px "Bodoni Moda", "Playfair Display", Georgia, serif';
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    ctx.fillStyle = 'rgba(210,205,200,0.055)';
    ctx.fillText('BagusFp', c.width / 2 + Math.cos(a) * 7, c.height / 2 + Math.sin(a) * 7);
  }
  ctx.fillStyle = 'rgba(232,226,220,0.55)';
  ctx.fillText('BagusFp', c.width / 2, c.height / 2);
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

function buildScene(canvas) {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030304);
  scene.fog = new THREE.FogExp2(0x030304, 0.026);
  camera = new THREE.PerspectiveCamera(62, 1, 0.1, 120);
  camera.position.set(0, 0, 8);

  const W = 15, H = 8.6, LEN = 90;
  const wallMat = new THREE.MeshPhongMaterial({ color: 0x2e2f38, shininess: 10, emissive: 0x0e0e13, side: THREE.DoubleSide });
  const floorMat = new THREE.MeshPhongMaterial({ color: 0x222329, shininess: 48, specular: 0x3a3a46, emissive: 0x0a0a0e, side: THREE.DoubleSide });
  const frameMat = new THREE.MeshPhongMaterial({ color: 0x3f404c, shininess: 55, specular: 0x4a4a58, emissive: 0x111118 });

  const mkPlane = (w, h, mat, x, y, z, rx, ry) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 32, 32), mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, 0); scene.add(m); return m;
  };
  mkPlane(W, LEN, floorMat, 0, -H / 2, -LEN / 2 + 8, -Math.PI / 2, 0);          // floor
  mkPlane(W, LEN, wallMat, 0, H / 2, -LEN / 2 + 8, Math.PI / 2, 0);            // ceiling
  mkPlane(LEN, H, wallMat, -W / 2, 0, -LEN / 2 + 8, 0, Math.PI / 2);           // left
  mkPlane(LEN, H, wallMat, W / 2, 0, -LEN / 2 + 8, 0, -Math.PI / 2);           // right
  mkPlane(W, H, new THREE.MeshBasicMaterial({ color: 0x000000 }), 0, 0, -LEN + 8, 0, 0); // end cap

  // Thick rectangular frames receding into the dark.
  const beam = 0.55, depth = 0.8;
  const topGeo = new THREE.BoxGeometry(W + beam, beam, depth);
  const sideGeo = new THREE.BoxGeometry(beam, H + beam, depth);
  for (let i = 0; i < 16; i++) {
    const z = -1 - i * 5.2;
    const g = new THREE.Group();
    const t = new THREE.Mesh(topGeo, frameMat); t.position.y = H / 2;
    const b = new THREE.Mesh(topGeo, frameMat); b.position.y = -H / 2;
    const l = new THREE.Mesh(sideGeo, frameMat); l.position.x = -W / 2;
    const r = new THREE.Mesh(sideGeo, frameMat); r.position.x = W / 2;
    g.add(t, b, l, r); g.position.z = z; scene.add(g);
  }

  // Dim ambient so shapes barely read; red light does the revealing.
  scene.add(new THREE.AmbientLight(0x6a707e, 1.35));
  scene.add(new THREE.HemisphereLight(0x9aa2b5, 0x1a1a1e, 0.65));

  // Horror-game red spotlight aimed at the name.
  const spot = new THREE.SpotLight(0xff3524, 300, 80, 0.42, 0.95, 1.4);
  spot.position.set(1.1, 1.9, 3);
  scene.add(spot);
  scene.add(spot.target);
  spot.target.position.set(0, 0, -16);

  // Faint red pools deeper in, like distant lamps. Light only, no lines.
  for (let i = 0; i < 4; i++) {
    const p = new THREE.PointLight(0xd81f14, 26, 28, 1.7);
    p.position.set(i % 2 ? -4.6 : 4.6, 2.6, -14 - i * 17);
    scene.add(p);
  }
  // Cool faint fill from behind camera so near frames have form.
  const fill = new THREE.PointLight(0x8b93a7, 30, 36, 1.8);
  fill.position.set(0, 1.5, 9);
  scene.add(fill);

  // The name: transparent, blurred, standing in the tunnel.
  const titleMat = new THREE.MeshPhongMaterial({
    map: makeTitleTexture(), transparent: true, depthWrite: false,
    shininess: 10, emissive: 0x2a2a2a, alphaTest: 0.02,
  });
  titleMesh = new THREE.Mesh(new THREE.PlaneGeometry(13, 3.25), titleMat);
  titleMesh.position.set(0, 0.1, -16);
  scene.add(titleMesh);
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => { titleMat.map = makeTitleTexture(); titleMat.needsUpdate = true; });
  }

  resize();
}

function resize() {
  if (!renderer || !camera) return;
  const canvas = renderer.domElement;
  const w = canvas.clientWidth || window.innerWidth;
  const h = canvas.clientHeight || window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = camera.aspect < 0.8 ? 84 : camera.aspect < 1.2 ? 72 : 62;
  camera.updateProjectionMatrix();
  if (scene) {
    if (camera.aspect < 0.8) scene.scale.set(0.52, 1.45, 1);
    else scene.scale.set(1, 1, 1);
  }
}

function render() {
  rafId = null;
  if (!renderer || failed) return;
  if (autoTween) {
    const t = Math.min(1, (performance.now() - autoTween.start) / autoTween.dur);
    const eased = 1 - Math.pow(1 - t, 3);
    const from = autoTween.from;
    targetProgress = from + (1 - from) * eased;
    document.body.classList.toggle('tunnel-done', targetProgress > 0.82);
    const cue = document.getElementById('tunnel-cue');
    if (cue) cue.style.opacity = String(Math.max(0, 1 - targetProgress * 3));
    const fade = document.getElementById('tunnel-fade');
    if (fade) fade.style.opacity = String(Math.max(0, (targetProgress - 0.86) / 0.14));
    if (t >= 1) { const done = autoTween.onDone; autoTween = null; if (done) done(); }
  }
  // Ease toward target so wheel steps feel like gliding in.
  progress += (targetProgress - progress) * 0.085;
  if (Math.abs(targetProgress - progress) < 0.0004) progress = targetProgress;
  const p = progress;
  camera.position.z = 8 - p * 30;
  camera.position.x = Math.sin(p * Math.PI * 0.7) * 0.55;
  camera.position.y = Math.sin(p * Math.PI) * 0.3;
  camera.rotation.z = -p * 0.085; // slight clockwise roll while entering
  camera.rotation.y = Math.sin(p * Math.PI * 0.7) * -0.045;
  if (titleMesh) {
    // Name grows as camera nears, then passes.
    const base = camera.aspect < 0.8 ? 0.58 : 1;
    const s = base * (1 + Math.max(0, p - 0.45) * 0.9);
    titleMesh.scale.set(s / (camera.aspect < 0.8 ? 0.52 : 1), s / (camera.aspect < 0.8 ? 1.45 : 1), 1);
    titleMesh.material.opacity = p > 0.8 ? Math.max(0, 1 - (p - 0.8) / 0.16) : 1;
  }
  renderer.render(scene, camera);
  if (homeActive && (autoTween || Math.abs(targetProgress - progress) > 0.0004 || p < 1)) {
    rafId = requestAnimationFrame(render);
  }
}

function startLoop() {
  if (renderer && !failed && rafId === null && homeActive) rafId = requestAnimationFrame(render);
}
function stopLoop() {
  if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
}

export async function initTunnel() {
  const canvas = document.getElementById('tunnel-canvas');
  if (!canvas) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    THREE = await import('./vendor/three.module.min.js');
    buildScene(canvas);
  } catch (e) {
    failed = true;
    document.body.classList.add('tunnel-fallback');
    return;
  }
  if (reduced) { setTunnelProgress(0.35); progress = 0.35; }
  window.addEventListener('resize', () => { resize(); startLoop(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop(); else startLoop();
  });
  setTunnelProgress(0);
  startLoop();
  // Idle drift: keep a very slow render cadence while home is visible so
  // the spotlight feels alive without burning battery.
  setInterval(() => { if (homeActive && !document.hidden) startLoop(); }, 4000);
}
