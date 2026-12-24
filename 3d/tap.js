// The card taps the phone and the phone opens something.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial,
  PlaneGeometry, CanvasTexture, Color, Vector3, Quaternion, Euler, DirectionalLight, PMREMGenerator, SRGBColorSpace,
  NeutralToneMapping, PCFSoftShadowMap, BackSide, BoxGeometry, ExtrudeGeometry, ShapeGeometry, Shape, AdditiveBlending,
} from 'three';
import { plate, tex, ease, clamp, lerp, radial, cardArt, canvas } from './intro.js';
import { screen, setFonts, ids, SW, SH } from './screens.js';

const PW = 1.5, PH = 3.12, HIT = .62, DUR = 1.75; // phone size, moment of contact, length of one tap

function rounded(w, h, r) {
  const s = new Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s;
}
function face(w, h, r) { // flat rounded plane with 0..1 uv
  const g = new ShapeGeometry(rounded(w, h, r), 16), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return g;
}

export function createTap(el, opt = {}) {
  const css = getComputedStyle(document.documentElement), fam = v => css.getPropertyValue(v).trim() || 'sans-serif';
  setFonts(fam('--font-clash'), fam('--font-satoshi'));
  const cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;display:block;pointer-events:none;opacity:0;transition:opacity .5s'; el.appendChild(cv);
  const R = new WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' });
  R.toneMapping = NeutralToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = PCFSoftShadowMap; R.setClearColor(0, 0);
  const scene = new Scene(), cam = new PerspectiveCamera(24, 1, .5, 60);

  { const s = new Scene(), m = (c, k) => new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k), side: BackSide });
    s.add(new Mesh(new BoxGeometry(24, 14, 24), [m('#cfe0fa', .75), m('#cfe0fa', .75), m('#eef4ff', 1), m('#dfe9fb', .55), m('#e6effd', .7), m('#d5e3fa', .6)]));
    const box = (w, h, d, x, y, z, k) => { const b = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(1, 1, 1).multiplyScalar(k) })); b.position.set(x, y, z); s.add(b); };
    box(1.1, .1, 16, -4, 6.4, 0, 8); box(1.1, .1, 16, 4, 6.4, 0, 8); box(.1, 9, 2.2, -11, 0, 4, 6); box(.1, 9, 1.4, 11, 0, 2, 7);
    const pm = new PMREMGenerator(R); scene.environment = pm.fromScene(s, .02).texture; pm.dispose(); }
  const sun = new DirectionalLight('#ffffff', 1.6); sun.position.set(-3, 5, 7); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 6; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02;
  Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 16 }); scene.add(sun);

  // read pictures one step sharper than the default when they are shown small
  const crisp = m => { m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'diffuseColor *= texture2D( map, vMapUv, -.8 );'); }; return m; };

  // phone
  const phone = new Group(); scene.add(phone);
  const bev = .045, bodyG = new ExtrudeGeometry(rounded(PW, PH, .235), { depth: .16 - bev * 2, bevelEnabled: true, bevelSize: bev, bevelOffset: -bev, bevelThickness: bev, bevelSegments: 6, curveSegments: 20 }); bodyG.translate(0, 0, -(.16 - bev * 2) / 2);
  const metal = new MeshStandardMaterial({ color: '#3a63b8', metalness: 1, roughness: .27 });
  const body = new Mesh(bodyG, metal); body.castShadow = body.receiveShadow = true; phone.add(body);
  [[PW / 2 + .004, .62, .34], [-PW / 2 - .004, .78, .2], [-PW / 2 - .004, .46, .2]].forEach(([x, y, h]) => { const b = new Mesh(new BoxGeometry(.022, h, .05), metal); b.position.set(x, y, 0); phone.add(b); });
  const glass = new Mesh(face(PW - .035, PH - .035, .22), new MeshStandardMaterial({ color: '#04070f', roughness: .2 })); glass.position.z = .081; phone.add(glass);
  const DW = PW - .11, DH = DW * SH / SW, [sc, sg] = canvas(SW, SH), st = new CanvasTexture(sc); st.colorSpace = SRGBColorSpace; st.anisotropy = 8;
  const display = new Mesh(face(DW, DH, .185), crisp(new MeshBasicMaterial({ map: st, toneMapped: false }))); display.position.z = .0835; phone.add(display);
  // reflections only, on top of the screen; also catches the shadow of the card
  const shine = new Mesh(face(PW - .035, PH - .035, .22), new MeshStandardMaterial({ color: '#000000', roughness: .16, transparent: true, opacity: .55, blending: AdditiveBlending, depthWrite: false })); shine.position.z = .085; phone.add(shine);

  // card
  const cardM = new Mesh(plate(1.78, 1.123, .07, .014), [crisp(new MeshPhysicalMaterial({ map: tex(cardArt(), R), color: '#e8ecf2', roughness: .42, clearcoat: .4, clearcoatRoughness: .2 })), new MeshStandardMaterial({ color: '#0a45cc', roughness: .5 })]);
  cardM.castShadow = cardM.receiveShadow = true; scene.add(cardM);

  // soft shadow under everything and rings of light at the contact
  const soft = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: tex(radial([[0, 'rgba(10,35,95,.5)'], [.4, 'rgba(10,35,95,.22)'], [1, 'rgba(10,35,95,0)']]), R), transparent: true, depthWrite: false, toneMapped: false })); scene.add(soft);
  const ringT = tex(radial([[0, 'rgba(18,98,232,0)'], [.8, 'rgba(18,98,232,0)'], [.93, 'rgba(18,98,232,.9)'], [1, 'rgba(18,98,232,0)']]), R);
  const rings = [0, 1, 2].map(() => { const m = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: ringT, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 })); m.position.set(0, PH / 2 - .1, -.1); phone.add(m); return m; });

  /* ---------- screen ---------- */
  const cache = {}, get = id => cache[id] || (cache[id] = screen(id));
  let cur = opt.start && ids.includes(opt.start) ? opt.start : 'contact', prev = null, painted = '';
  function paint(p) { // p: 0 old screen, 1 new screen
    const key = cur + (prev && p < 1 ? p.toFixed(3) : ''); if (key === painted) return; painted = key;
    if (!prev || p >= 1) { sg.globalAlpha = 1; sg.drawImage(get(cur), 0, 0); st.needsUpdate = true; return; }
    const e = ease(p, 0, 1), rad = 60 + e * 1500;
    sg.drawImage(get(prev), 0, 0);
    sg.save(); sg.beginPath(); sg.arc(SW / 2, 0, rad, 0, 7); sg.clip(); sg.drawImage(get(cur), 0, (1 - e) * 90); sg.restore();
    for (let i = 0; i < 3; i++) { sg.strokeStyle = `rgba(91,155,255,${(.75 - i * .22) * (1 - e)})`; sg.lineWidth = 14 - i * 4; sg.beginPath(); sg.arc(SW / 2, 0, rad + i * 46, 0, 7); sg.stroke(); }
    st.needsUpdate = true;
  }

  /* ---------- movement ---------- */
  const Q = (x, y, z) => new Quaternion().setFromEuler(new Euler(x, y, z, 'YXZ')), V = (x, y, z) => new Vector3(x, y, z);
  let L, W = 1, H = 1;
  const wide = { need: [5.0, 4.3], phone: V(-.55, 0, 0), yaw: .34, rest: [V(1.42, -.62, .5), Q(-.1, -.38, -.13)], mid: V(.75, 1.2, 1.3), hit: [V(-.22, 1.42, .42), Q(-.5, .1, -.06)] };
  const tall = { need: [3.75, 3.7], phone: V(-.62, 0, 0), yaw: .3, rest: [V(.84, -.52, .1), Q(-.1, -.42, -.13)], mid: V(.2, .95, 1.1), hit: [V(-.3, 1.42, .42), Q(-.5, .1, -.06)] };
  const a = V(), b = V(), ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  function curve(k, out) { a.copy(L.rest[0]).lerp(L.mid, k); b.copy(L.mid).lerp(L.hit[0], k); return out.copy(a).lerp(b, k); }
  let t = DUR, clock = 0;
  function pose() {
    const go = ease(t, 0, HIT), back = ease(t, HIT + .08, DUR), k = go * (1 - back), calm = 1 - k;
    curve(k, cardM.position); cardM.quaternion.copy(L.rest[1]).slerp(L.hit[1], k);
    cardM.position.y += Math.sin(clock * 1.05) * .035 * calm;
    // the phone gives a little when it is touched
    const h = clamp((t - HIT + .05) / .7), nudge = t < DUR ? Math.sin(h * Math.PI) * Math.pow(1 - h, 1.2) : 0;
    phone.position.copy(L.phone); phone.position.y += Math.sin(clock * .9 + 1) * .03 - nudge * .07;
    phone.rotation.set(-.05 + ptr.sy * .05 - nudge * .07, L.yaw + ptr.sx * .13, -.02);
    rings.forEach((m, i) => { const r = clamp((t - HIT - i * .11) / .8), s = lerp(.3, 1.9, 1 - Math.pow(1 - r, 2.4)); m.scale.setScalar(s); m.material.opacity = r > 0 && r < 1 ? (1 - r) * .75 : 0; });
    soft.position.set(L.phone.x + .3, -PH / 2 - .22, -.6); soft.scale.set(3.1, .42, 1);
    paint(t >= DUR ? 1 : clamp((t - HIT) / .8));
  }

  // Drawn with more detail than the screen shows, so small text stays crisp. Never below the screen's own sharpness.
  const full = () => Math.min(2, Math.max(1.5, devicePixelRatio || 1)), least = () => Math.min(2, Math.max(1, devicePixelRatio || 1));
  let scale = full();
  function size() {
    W = el.clientWidth || 1; H = el.clientHeight || 1; L = W / H > 1.05 ? wide : tall;
    // The canvas is larger than its box, so the card is never cut off while it moves. Sizes in the scene stay the same.
    const px = L === wide ? 1.24 : 1, py = 1.44, cw = Math.round(W * px), ch = Math.round(H * py);
    Object.assign(cv.style, { width: cw + 'px', height: ch + 'px', left: (W - cw) / 2 + 'px', top: (H - ch) / 2 + 'px' }); R.setPixelRatio(scale); R.setSize(cw, ch, false);
    const f = Math.tan(12 * Math.PI / 180), d = Math.max(L.need[1] / 2, L.need[0] / 2 / (W / H)) / f; cam.aspect = cw / ch; cam.fov = Math.atan(f * py) * 360 / Math.PI; cam.position.set(0, .12, d); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
  }
  const draw = () => R.render(scene, cam);
  const still = opt.still ?? matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0, last = 0, on = false, seen = true, held = false, slow = 0; const api = { ids, frames: [] };
  function tick(now) {
    raf = 0; if (!on || !seen || held) return; raf = requestAnimationFrame(tick);
    const real = last ? now - last : 16.7; last = now; api.frames.push(real); if (api.frames.length > 900) api.frames.shift();
    const dt = Math.min(real, 34) / 1000; clock += dt; t = Math.min(DUR, t + dt);
    if (real > 24 && real < 200) slow++; else slow = Math.max(0, slow - .5);
    if (slow > 14 && scale > least()) { scale = Math.max(least(), scale - .5); slow = 0; size(); }
    const k = 1 - Math.exp(-dt * 4); ptr.sx += (ptr.x - ptr.sx) * k; ptr.sy += (ptr.y - ptr.sy) * k;
    pose(); draw();
  }
  const go = () => { if (!raf && on && seen && !held && !still) { last = 0; raf = requestAnimationFrame(tick); } };
  api.play = id => { if (!ids.includes(id)) return; if (id !== cur) { prev = cur; cur = id; } else if (still) return; if (still) { prev = null; pose(); draw(); return; } get(id); t = 0; held = false; go(); };
  api.seek = (id, s) => { held = true; if (id !== cur) { prev = cur; cur = id; } t = s; clock = s; painted = ''; pose(); draw(); };
  const ro = new ResizeObserver(() => { size(); if (on) { pose(); draw(); } }); ro.observe(el);
  const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; go(); }); io.observe(el);
  const move = e => { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1; };
  if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', move, { passive: true });
  api.destroy = () => { on = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', move); R.dispose(); R.forceContextLoss(); cv.remove(); };

  size(); pose();
  api.ready = document.fonts.ready.then(() => R.compileAsync(scene, cam)).then(() => { for (const k in cache) delete cache[k]; painted = ''; pose(); draw(); on = true; cv.style.opacity = 1; go(); });
  return api;
}
