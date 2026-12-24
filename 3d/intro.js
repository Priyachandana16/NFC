import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BufferGeometry, Float32BufferAttribute,
  MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, ShaderMaterial, PlaneGeometry,
  CanvasTexture, Color, Vector2, Vector3, Quaternion, Euler, DirectionalLight, PointLight,
  PMREMGenerator, WebGLRenderTarget, SRGBColorSpace, NeutralToneMapping, PCFSoftShadowMap,
  DoubleSide, BackSide, BoxGeometry, ExtrudeGeometry, Shape, HalfFloatType,
} from 'three';
import art from './art.json';

const BLUE = '#0b4fdc';
const END = 5.8; // seconds

/* ---------- maths ---------- */
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
// quintic: speed and acceleration are zero at both ends, so nothing ever jerks
const ease = (t, a, b) => { const x = clamp((t - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };
// quick start, long soft landing
const land = (t, a, b) => { const x = clamp((t - a) / (b - a)); return ease(Math.pow(x, 0.62), 0, 1); };

/* ---------- artwork ---------- */
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
// logo box in its own units: x 85..1300, y 70..936
function logo(g, cx, cy, width, color, fold) {
  const k = width / 1215;
  g.save(); g.translate(cx, cy); g.scale(k, k); g.translate(-692, -503);
  g.fillStyle = g.strokeStyle = color; g.lineCap = g.lineJoin = 'round';
  const n = new Path2D(art.N); g.fill(n);
  if (fold) {
    g.save(); g.clip(n);
    let f = g.createLinearGradient(515, 645, 395, 720); f.addColorStop(0, fold); f.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = f; g.fill(new Path2D('M515 645 C470 575 400 535 310 562 L200 903 L420 903 Z'));
    f = g.createLinearGradient(960, 780, 1020, 730); f.addColorStop(0, fold); f.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = f; g.fill(new Path2D('M893 738 C930 785 970 815 1020 822 L1200 700 L1130 590 Z'));
    g.restore(); g.fillStyle = color;
  }
  g.lineWidth = 59; art.arcs.forEach(a => g.stroke(new Path2D(a)));
  const s = new Path2D(art.star); g.fill(s); g.lineWidth = 44; g.stroke(s);
  g.restore();
}
function name(g, cx, base, width, color, path = art.text, pw = art.textW) {
  const k = width / pw; g.save(); g.translate(cx - width / 2, base); g.scale(k, k); g.fillStyle = color; g.fill(new Path2D(path)); g.restore();
}
function tex(c, r) { const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = Math.min(8, r.capabilities.getMaxAnisotropy()); return t; }

export function cardArt() {
  const [c, g] = canvas(1536, 969); g.scale(1536 / 856, 1536 / 856);
  let f = g.createLinearGradient(0, 0, 856, 540); f.addColorStop(0, '#0a48d2'); f.addColorStop(.5, '#083bbd'); f.addColorStop(1, '#0a46cf');
  g.fillStyle = f; g.fillRect(0, 0, 856, 540);
  const wave = (d, x0, y0, x1, y1, a, b, line) => {
    const p = new Path2D(d), l = g.createLinearGradient(x0, y0, x1, y1); l.addColorStop(0, a); l.addColorStop(1, b);
    g.fillStyle = l; g.fill(p); g.strokeStyle = line; g.lineWidth = 1.2; g.stroke(p);
  };
  wave('M-5 -5 L350 -5 C290 75 235 105 160 135 C85 165 35 205 -5 275 Z', 0, 0, 230, 190, '#0d57e6', '#0a49d3', 'rgba(110,175,255,.35)');
  wave('M-5 -5 L245 -5 C205 60 160 90 105 118 C55 143 25 175 -5 228 Z', 0, 30, 190, 120, '#2f93ff', '#0c55e4', 'rgba(140,200,255,.45)');
  wave('M861 545 L375 545 C440 470 510 445 600 420 C700 392 790 365 861 305 Z', 840, 520, 540, 380, '#0d57e6', '#0a49d3', 'rgba(110,175,255,.35)');
  wave('M861 545 L560 545 C610 480 670 455 730 430 C785 405 830 385 861 348 Z', 850, 400, 640, 545, '#2f93ff', '#0c55e4', 'rgba(140,200,255,.45)');
  logo(g, 428, 232, 286, '#ffffff', 'rgba(40,80,160,.16)');
  name(g, 428, 398, 268, '#ffffff');
  g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineWidth = 7;
  [16, 32, 48, 64].forEach(r => { g.beginPath(); g.arc(735, 72, r, -.62, .62); g.stroke(); });
  return c;
}
export function stickerArt() {
  const [c, g] = canvas(768, 768);
  g.fillStyle = BLUE; g.fillRect(0, 0, 768, 768);
  g.fillStyle = '#fff'; g.beginPath(); g.arc(384, 384, 334, 0, 7); g.fill();
  logo(g, 388, 384, 440, BLUE, 'rgba(0,20,90,.28)');
  return c;
}
function packArt() { // matte paper, front of the sticker pack
  const [c, g] = canvas(1376, 976);
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 1376, 976);
  logo(g, 688, 500, 400, BLUE, 'rgba(0,20,90,.28)');
  name(g, 688, 800, 520, BLUE, art.st, art.stW);
  return c;
}
function radial(stops) {
  const [c, g] = canvas(256, 256); const f = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  stops.forEach(([o, s]) => f.addColorStop(o, s)); g.fillStyle = f; g.fillRect(0, 0, 256, 256); return c;
}
function decal(w, h, draw) { const [c, g] = canvas(w, h); draw(g); return c; }

/* ---------- shapes ---------- */
// One seamless open box: a rounded profile swept around a rounded rectangle.
function openBox(w, d, h, r, t) {
  const b = .022, prof = [], q = 4;
  const arc = (cx, cy, a0, a1) => { for (let i = 0; i <= q; i++) { const a = lerp(a0, a1, i / q); prof.push([cx + Math.cos(a) * b, cy + Math.sin(a) * b]); } };
  // [distance in from the outside face, height]
  arc(b, b, Math.PI * 1.5, Math.PI);            // outer bottom edge
  prof.push([0, h * .5]);
  arc(b, h - b, Math.PI, Math.PI * .5);         // rim, outside
  arc(t - b, h - b, Math.PI * .5, 0);           // rim, inside
  prof.push([t, h * .5]); prof.push([t, t + .02]); prof.push([t + .02, t]);
  const ring = [], cs = 7;
  [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([sx, sz, i]) => {
    for (let j = 0; j <= cs; j++) { const a = (i + j / cs) * Math.PI / 2; ring.push([sx * (w / 2 - r), sz * (d / 2 - r), Math.cos(a), Math.sin(a)]); }
  });
  const n = ring.length, pos = [], idx = [];
  prof.forEach(([o, y]) => ring.forEach(([cx, cz, x, z]) => pos.push(cx + x * (r - o), y, cz + z * (r - o))));
  for (let p = 0; p < prof.length - 1; p++) for (let i = 0; i < n; i++) {
    const a = p * n + i, c = p * n + (i + 1) % n; idx.push(a, a + n, c, c, a + n, c + n);
  }
  const c0 = pos.length / 3; pos.push(0, 0, 0, 0, t, 0); const l = (prof.length - 1) * n;
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; idx.push(c0, i, j, c0 + 1, l + j, l + i); }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function plate(w, h, r, t) { // thin card or sticker, artwork on the front
  const s = new Shape(), x = -w / 2, y = -h / 2;
  if (r * 2 >= w) s.absarc(0, 0, w / 2, 0, Math.PI * 2);
  else {
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
    s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
    s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
    s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  }
  const g = new ExtrudeGeometry(s, { depth: t, bevelEnabled: true, bevelSize: .004, bevelOffset: -.004, bevelThickness: .004, bevelSegments: 2, curveSegments: r * 2 >= w ? 72 : 14 });
  g.translate(0, 0, -t / 2);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  return g;
}

/* ---------- white paper pack with a blue tear strip ---------- */
const SW = 1.72, SH = 1.22, TEAR = .84; // tear line height, 0..1
const jag = u => .006 * Math.sin(u * 61) + .0045 * Math.sin(u * 137 + 1) + .003 * Math.sin(u * 263 + 2);
const hash = (x, y) => { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h); };
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b);
  return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v);
}
function crease(u, v, s) { // almost flat: paper only waves a little
  return s * (noise(u * 2.2 + (s > 0 ? 0 : 40), v * 1.8) - .5) * .012 * clamp(Math.min(u, 1 - u) * 6);
}
function puff(u, v) {
  return .036 * Math.pow(Math.max(0, Math.sin(Math.PI * u)), .5) * Math.pow(Math.max(0, Math.sin(Math.PI * clamp(v / .97))), .3);
}
class Sheet {
  constructor(nu, nv, v0, v1, side, mat) {
    Object.assign(this, { nu, nv, v0, v1, side });
    const idx = [], uv = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) uv.push(i / nu, 0);
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
      side > 0 ? idx.push(a, b, c, b, d, c) : idx.push(a, c, b, b, c, d);
    }
    this.g = new BufferGeometry();
    this.g.setAttribute('position', new Float32BufferAttribute(new Float32Array(uv.length / 2 * 3), 3));
    this.g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); this.g.setIndex(idx);
    this.mesh = new Mesh(this.g, mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
    const U = this.g.attributes.uv;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) U.setY(j * (nu + 1) + i, this.v(i / nu, j / nv));
  }
  v(u, k) { // rows follow the ragged tear line where they touch it
    const a = this.v0 === TEAR ? TEAR + jag(u) : this.v0, b = this.v1 === TEAR ? TEAR + jag(u) : this.v1; return lerp(a, b, k);
  }
  shape(fn, base) {
    const P = this.g.attributes.position, { nu, nv } = this; let n = 0;
    if (!this.z) { this.z = new Float32Array(P.count); this.vv = new Float32Array(P.count); for (let j = 0, q = 0; j <= nv; j++) for (let i = 0; i <= nu; i++, q++) { this.vv[q] = this.v(i / nu, j / nv); this.z[q] = base(i / nu, this.vv[q], this.side); } }
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu; fn(P.array, n, u, this.vv[n / 3], this.side, this.z[n / 3]); n += 3; }
    P.needsUpdate = true; this.g.computeVertexNormals();
  }
}
class Sachet {
  constructor(mats) {
    this.group = new Group(); this.strip = new Group(); this.last = '';
    this.body = [new Sheet(60, 60, 0, TEAR, 1, mats[0]), new Sheet(60, 60, 0, TEAR, -1, mats[1])];
    this.top = [new Sheet(60, 6, TEAR, 1, 1, mats[2]), new Sheet(60, 6, TEAR, 1, -1, mats[2])];
    this.body.forEach(s => this.group.add(s.mesh)); this.top.forEach(s => this.strip.add(s.mesh)); this.group.add(this.strip);
  }
  // p: tear progress 0..1, o: mouth opening 0..1
  update(p, o) {
    const key = p.toFixed(4) + o.toFixed(4); if (key === this.last) return; this.last = key;
    const base = (u, v, s) => s * (puff(u, v) + .003) + crease(u, v, s) * clamp(Math.min(v, 1 - v) * 12);
    this.body.forEach(b => b.shape((A, n, u, v, s, z) => {
      const near = clamp((v - .42) / (TEAR - .42)), m = near * near * o * Math.pow(Math.max(0, Math.sin(Math.PI * u)), .8);
      A[n] = (u - .5) * SW * (1 - .05 * o * near);
      A[n + 1] = (v - .5) * SH - .02 * m;
      A[n + 2] = z + s * m * (s > 0 ? .17 : .07);
    }, base));
    const R = .34, px = p * 1.0; // hinge position across the width
    this.top.forEach(b => b.shape((A, n, u, v, s, z) => {
      const d = Math.max(0, (px - u) * SW), a = d / R;
      if (d > 0) { // torn part curls up and towards the viewer
        const up = (1 - Math.cos(Math.min(a, 2.6))) * R + Math.max(0, a - 2.6) * R * Math.sin(2.6);
        const back = Math.sin(Math.min(a, 2.6)) * R + Math.max(0, a - 2.6) * R * Math.cos(2.6);
        A[n] = (px - .5) * SW - back; A[n + 1] = (v - .5) * SH + up * .62; A[n + 2] = z + up * .75;
      } else { A[n] = (u - .5) * SW; A[n + 1] = (v - .5) * SH; A[n + 2] = z; }
    }, base));
  }
}

/* ---------- main ---------- */
export function create(el, opt = {}) {
  const cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .35s'; el.appendChild(cv);
  const R = new WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' });
  R.toneMapping = NeutralToneMapping; R.toneMappingExposure = 1.0; R.shadowMap.enabled = true; R.shadowMap.type = PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  R.setClearColor(0, 0);

  const scene = new Scene(), world = new Group(), cam = new PerspectiveCamera(26, 1, .5, 60); scene.add(world);

  // showroom lighting: long white tubes in a pale blue room
  { const s = new Scene(), m = (c, k) => new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k), side: BackSide });
    s.add(new Mesh(new BoxGeometry(24, 14, 24), [m('#cfe0fa', .75), m('#cfe0fa', .75), m('#eef4ff', 1), m('#dfe9fb', .55), m('#e6effd', .8), m('#d5e3fa', .6)]));
    const box = (w, h, d, x, y, z, k, ry = 0) => { const b = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(1, 1, 1).multiplyScalar(k) })); b.position.set(x, y, z); b.rotation.y = ry; s.add(b); };
    box(1.1, .1, 16, -4, 6.4, 0, 9); box(1.1, .1, 16, 4, 6.4, 0, 9); box(.1, 7, 2.2, -11, 1.5, 4, 5); box(.1, 7, 1.4, 11, 1.5, 2, 6); box(7, 1.6, .1, 0, 5, 11, 3.5);
    const pm = new PMREMGenerator(R); scene.environment = pm.fromScene(s, .02).texture; scene.environmentIntensity = 1.02; pm.dispose(); }
  const sun = new DirectionalLight('#ffffff', 1.9); sun.position.set(-3.5, 9, 6.5); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 6, bottom: -4, near: 1, far: 22 }); scene.add(sun, sun.target); sun.target.position.set(0, 1.5, 0);

  const add = (g, m, parent) => { const x = new Mesh(g, m); x.castShadow = x.receiveShadow = true; parent.add(x); return x; };
  const T = c => tex(c, R);

  // box
  const paper = new MeshStandardMaterial({ color: '#003ec6', roughness: .52 });
  const BW = 2.3, BD = 1.9, BH = 1.36, LH = .42;
  const box = new Group(), lid = new Group(); world.add(box, lid);
  add(openBox(BW, BD, BH, .07, .05), paper, box);
  const lidMesh = add(openBox(BW + .07, BD + .07, LH, .075, .045), paper, lid); lidMesh.rotation.x = Math.PI; lidMesh.position.y = LH;
  const mark = new Mesh(new PlaneGeometry(.6, .6), new MeshStandardMaterial({ emissive: '#ffffff', emissiveIntensity: .22, map: T(decal(512, 512, g => logo(g, 256, 256, 470, '#fff', 'rgba(40,80,160,.16)'))), transparent: true, roughness: .45, polygonOffset: true, polygonOffsetFactor: -2 }));
  mark.position.set(0, .54, BD / 2 + .002); mark.receiveShadow = true; box.add(mark);

  // light inside the box
  const glow = new PointLight(new Color(0, 1, .5), 0, 1.8, 1.2); glow.position.set(0, .75, 0); box.add(glow);
  const pool = new MeshBasicMaterial({ map: T(radial([[0, 'rgba(235,248,255,1)'], [.45, 'rgba(120,195,255,.85)'], [1, 'rgba(20,100,240,0)']])), transparent: true, depthWrite: false, opacity: 0, toneMapped: false });
  const poolM = new Mesh(new PlaneGeometry(BW * 1.02, BD * 1.02), pool); poolM.rotation.x = -Math.PI / 2; poolM.position.y = .35; box.add(poolM);

  const lidGlow = new MeshBasicMaterial({ map: T(radial([[0, 'rgba(120,200,255,.95)'], [.55, 'rgba(40,130,250,.6)'], [1, 'rgba(0,70,220,0)']])), transparent: true, depthWrite: false, opacity: 0, toneMapped: false });
  const lidG = new Mesh(new PlaneGeometry(BW * 1.1, BD * 1.1), lidGlow); lidG.rotation.x = Math.PI / 2; lidG.position.y = LH - .05; lid.add(lidG);

  // a short message that rises from deep inside the box, one line after the other, once the box is empty
  const msg = art.msg.map(([d, w], i) => {
    const m = new Mesh(new PlaneGeometry(2.04, .34), new MeshBasicMaterial({ map: T(decal(1536, 256, g => name(g, 768, 170, w * .155, '#ffffff', d, w))), transparent: true, depthWrite: false, opacity: 0, toneMapped: false }));
    m.userData.y = 1.1 - i * .265; m.renderOrder = 2; box.add(m); return m;
  });

  // a quiet winter line on the front, with a slow gleam passing over it
  const winter = new ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, uniforms: { m: { value: T(decal(1024, 128, g => name(g, 512, 84, 940, '#fff', ...art.winter))) }, on: { value: 0 }, p: { value: -1 } },
    vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform sampler2D m; uniform float on; uniform float p; varying vec2 u;
      void main(){ float a=texture2D(m,u,-.6).a, d=(u.x+u.y*.12-p)/.13; gl_FragColor=vec4(mix(vec3(.62,.76,1.),vec3(1.),exp(-d*d)),a*on*(.62+.38*exp(-d*d)));
      #include <colorspace_fragment>
      }` });
  const winterM = new Mesh(new PlaneGeometry(.78, .0975), winter); winterM.position.set(0, .165, BD / 2 + .003); box.add(winterM);

  // cards (PVC, real card proportions)
  const cardG = plate(1.95, 1.23, .075, .012);
  const cardFace = new MeshPhysicalMaterial({ map: T(cardArt()), color: '#e2e6ec', roughness: .46, clearcoat: .35, clearcoatRoughness: .22 });
  const cardEdge = new MeshStandardMaterial({ color: '#0a45cc', roughness: .5 });
  const cards = [0, 1, 2].map(() => add(cardG, [cardFace, cardEdge], world));

  // sachet and stickers
  const paperW = o => new MeshStandardMaterial({ color: '#ffffff', roughness: .8, side: DoubleSide, ...o });
  const sachet = new Sachet([paperW({ map: T(packArt()) }), paperW(), paperW({ color: '#003ec6', roughness: .55 })]); world.add(sachet.group);
  const stG = plate(.88, .88, .44, .01), stFace = new MeshPhysicalMaterial({ map: T(stickerArt()), roughness: .4, clearcoat: .4, clearcoatRoughness: .2 }), stEdge = new MeshStandardMaterial({ color: '#f4f7fd', roughness: .5 });
  const stickers = [0, 1, 2].map(() => add(stG, [stFace, stEdge], world));

  // floor: soft contact shadow and a blurred mirror
  const shadeT = T(radial([[0, 'rgba(10,35,95,.62)'], [.35, 'rgba(10,35,95,.36)'], [.7, 'rgba(10,35,95,.09)'], [1, 'rgba(10,35,95,0)']]));
  const shade = () => { const m = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: shadeT, transparent: true, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.y = .002; m.renderOrder = -1; scene.add(m); return m; };
  const boxShade = shade(), bagShade = shade();
  const rt = new WebGLRenderTarget(4, 4, { type: HalfFloatType });
  const floor = new Mesh(new PlaneGeometry(40, 16), new ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { m: { value: rt.texture }, res: { value: new Vector2(1, 1) }, k: { value: .26 } },
    vertexShader: 'varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }',
    fragmentShader: `uniform sampler2D m; uniform vec2 res; uniform float k; varying vec3 w;
      void main(){ vec2 uv=gl_FragCoord.xy/res; float b=mix(.002,.016,smoothstep(.9,3.4,w.z)); vec2 s=vec2(b*res.y/res.x,b*1.6); vec4 c=vec4(0.); float t=0.;
        for(int i=-2;i<=2;i++) for(int j=-2;j<=2;j++){ float g=exp(-float(i*i+j*j)*.28); c+=texture2D(m,uv+vec2(float(i),float(j))*s)*g; t+=g; }
        c/=t; float a=c.a*k*(1.-smoothstep(1.,4.2,w.z)); gl_FragColor=vec4(c.rgb/max(c.a,.001),a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
  floor.rotation.x = -Math.PI / 2; floor.renderOrder = -2; scene.add(floor);

  /* ---------- choreography ---------- */
  const Q = (x, y, z) => new Quaternion().setFromEuler(new Euler(x, y, z, 'YXZ')), V = (x, y, z) => new Vector3(x, y, z);
  let L, W = 1, H = 1;
  // desktop: box in the middle, cards left, stickers right, same size and height
  const wide = {
    start: [6.4, 4.8],
    go: [.12, 0, .24], need: [10.9, 6.1], look: [0, 1.86], box: V(0, .26, 0),
    lid: [V(0, 2.72, -1.0), Q(-.42, 0, 0)],
    cards: [[V(-2.74, 2.62, .1), Q(-.03, .2, .07)], [V(-2.63, 2.04, .5), Q(-.03, .2, .07)], [V(-2.52, 1.44, .9), Q(-.03, .2, .07)]],
    bag: [V(2.5, 1.34, .8), Q(.08, -.2, -.05)],
    st: [[V(1.7, 2.56, .8), Q(-.04, -.08, .06)], [V(2.53, 2.74, .7), Q(-.04, -.16, 0)], [V(3.36, 2.56, .8), Q(-.04, -.24, -.06)]],
  };
  // phone: everything on one centre line
  const tall = {
    start: [4, 5.4],
    go: [0, .3, .6], need: [4.75, 8.1], look: [0, 2.95], box: V(0, .3, 0),
    lid: [V(0, 10.5, -1.7), Q(-.9, 0, 0)],
    cards: [[V(-1.2, 3.86, .1), Q(-.03, .1, .06)], [V(-1.13, 3.42, .4), Q(-.03, .1, .06)], [V(-1.06, 2.95, .7), Q(-.03, .1, .06)]],
    bag: [V(1.14, 3.2, .5), Q(.06, -.1, -.05)],
    st: [[V(-1.32, 5.5, .5), Q(.04, .12, .07)], [V(0, 5.72, .5), Q(.04, 0, 0)], [V(1.32, 5.5, .5), Q(.04, -.12, -.07)]],
  };
  const boxQ0 = Q(0, 0, 0), boxQ1 = Q(.36, 0, 0), lidQ0 = Q(0, 0, 0), inBag = [], tmp = new Vector3(), tq = new Quaternion(), up = new Vector3(0, 1, 0);
  const spin = new Quaternion(), ptr = { x: 0, y: 0, sx: 0, sy: 0 };

  // leave a container along its own up direction, then drift to the target
  function emerge(obj, holder, local, lift, rise, go, target, q) {
    tmp.set(local.x, local.y + lift * rise, local.z).multiply(holder.scale).applyQuaternion(holder.quaternion).add(holder.position);
    obj.position.copy(tmp).lerp(target, go); obj.quaternion.copy(holder.quaternion).slerp(q, go);
  }
  function pose(t, clock) {
    const f = ease(t, END - 1.6, END + .6), bob = (a, s) => Math.sin(clock * s + a) * .035 * f;
    // box: a small breath, then it lifts and tilts
    const b = ease(t, .35, 1.75), side = ease(t, 1.5, 3.2);
    box.position.set(L.box.x * side, L.box.y * b + .10 * Math.sin(Math.PI * ease(t, .3, 1.7)) + bob(0, .9) * .6, 0); box.quaternion.copy(boxQ0).slerp(boxQ1, b);
    // lid: straight up first, then away
    const lr = ease(t, .55, 1.35), lg = ease(t, .8, 2.1);
    tmp.set(0, BH - LH + .035 + lr * 1.1, 0).applyQuaternion(box.quaternion).add(box.position);
    lid.position.copy(tmp).lerp(L.lid[0], lg); lid.position.y += bob(2, .8); lid.quaternion.copy(box.quaternion).slerp(L.lid[1], lg);
    // light
    const gl = ease(t, .6, 1.4); glow.intensity = 17 * gl; pool.opacity = .95 * gl; lidGlow.opacity = .9 * gl;
    msg.forEach((m, i) => {
      const s = 3.35 + i * .28, k = ease(t, s, s + 1.5);
      m.position.set(0, lerp(.12, m.userData.y, k), lerp(.25, -BD / 2 + .06, k)); m.rotation.x = lerp(-.7, 0, k); m.material.opacity = ease(t, s, s + .8);
    });
    winter.uniforms.on.value = ease(t, 4.3, 5.5); winter.uniforms.p.value = ((clock + 1) % 7) / 2.2 * 1.6 - .3;
    // cards, one after another
    cards.forEach((c, i) => {
      const d = (2 - i) * .13, s = 1.02 + d; // front card leads
      emerge(c, box, tmp2[i], 1.75, ease(t, s, s + 1.15), ease(t, s + .35, s + 1.75), L.cards[i][0], L.cards[i][1]);
      c.position.y += bob(i * .6 + 1, 1.0);
      spin.setFromAxisAngle(up, Math.sin(Math.PI * ease(t, s + .3, s + 1.8)) * -.35); c.quaternion.multiply(spin);
    });
    // sachet
    const s0 = 1.95; sachet.group.visible = t > .5;
    emerge(sachet.group, box, bagHome, 1.95, ease(t, s0, s0 + 1.15), ease(t, s0 + .35, s0 + 1.65), L.bag[0], L.bag[1]);
    sachet.group.position.z += 1.5 * Math.sin(Math.PI * ease(t, s0 + .3, s0 + 1.75)); // swings in front of the cards
    sachet.group.position.y += bob(4, .85); sachet.group.scale.setScalar(lerp(1, 1.14, ease(t, s0 + .5, s0 + 1.7)));
    const p = ease(t, 3.2, 4.15), o = ease(t, 3.55, 4.6); sachet.update(p * 1.02, o);
    // torn strip drifts off
    const a = ease(t, 3.95, 5.1); sachet.strip.visible = a < .999;
    sachet.strip.position.set(1.0 * a, .75 * a - .3 * a * a, .5 * a); sachet.strip.rotation.set(-.6 * a, .5 * a, -1.3 * a); sachet.strip.scale.setScalar(1 - ease(t, 4.35, 5.1) * .999);
    // stickers
    sachet.group.updateMatrixWorld();
    stickers.forEach((m, i) => {
      const s = 3.8 + L.go[i]; m.visible = t > 3.3;
      emerge(m, sachet.group, stHome[i], 1.05, ease(t, s, s + .95), ease(t, s + .28, s + 1.45), L.st[i][0], L.st[i][1]);
      m.position.y += bob(i + 5, 1.1); m.scale.setScalar(lerp(.86, .9, ease(t, s + .3, s + 1.4)));
      spin.setFromAxisAngle(up, Math.sin(Math.PI * ease(t, s + .25, s + 1.5)) * [.5, -.3, -.5][i]); m.quaternion.multiply(spin);
    });
    // shadows on the floor
    const h = box.position.y; boxShade.position.x = box.position.x; boxShade.position.z = .05;
    boxShade.scale.set(BW * (1.42 + h * .5), BD * (1.5 + h * .5), 1); boxShade.material.opacity = 1 - clamp(h * .9, 0, .5);
    const near = clamp(1 - (sachet.group.position.y - .7) / 1.6) * ease(t, 2.5, 3.4); bagShade.position.set(sachet.group.position.x, .002, sachet.group.position.z); bagShade.scale.set(2.4, .9, 1); bagShade.material.opacity = .55 * near;
    // camera eases back as things appear
    const z = ease(t, .4, 2.9), fit = (w, h2) => Math.max(h2 / 2, w / 2 / cam.aspect) / Math.tan(cam.fov * Math.PI / 360);
    const d0 = fit(...L.start), d1 = fit(...L.need), dist = lerp(d0, d1, z), ly = lerp(1.15, L.look[1], z);
    cam.position.set(ptr.sx * .35, ly + dist * .06 - ptr.sy * .2, dist); cam.lookAt(0, ly, 0);
  }
  const tmp2 = [V(0, .72, -.45), V(0, .72, -.25), V(0, .72, -.05)], bagHome = V(0, .69, .4), stHome = [V(0, -.08, -.012), V(0, -.08, 0), V(0, -.08, .012)];

  let scale = Math.min(devicePixelRatio || 1, 2);
  function size() {
    W = el.clientWidth || 1; H = el.clientHeight || 1; R.setPixelRatio(scale); R.setSize(W, H, false);
    cam.aspect = W / H; cam.updateProjectionMatrix(); L = W / H > 1.05 ? wide : tall;
    const w = Math.round(W * scale), h = Math.round(H * scale); rt.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2)); floor.material.uniforms.res.value.set(w, h);
  }
  function draw() {
    R.shadowMap.needsUpdate = true;
    // mirror: the same objects upside down, drawn small, then blurred by the floor
    floor.visible = boxShade.visible = bagShade.visible = false; world.scale.y = -1; R.setRenderTarget(rt); R.clear(); R.shadowMap.needsUpdate = false; R.render(scene, cam);
    world.scale.y = 1; floor.visible = boxShade.visible = bagShade.visible = true; R.setRenderTarget(null); R.shadowMap.needsUpdate = true; R.render(scene, cam);
  }

  let t = 0, clock = 0, last = 0, raf = 0, on = false, seen = true, held = false, slow = 0, done = false; const api = { frames: [], end: END };
  const still = opt.still ?? matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick(now) {
    raf = 0; if (!on || !seen || held) return; raf = requestAnimationFrame(tick);
    const real = last ? now - last : 16.7; last = now; api.frames.push(real); if (api.frames.length > 900) api.frames.shift();
    const dt = Math.min(real, 34) / 1000; t += dt; clock += dt; // a busy phone slows slightly, it never skips
    if (real > 24 && real < 200) slow++; else slow = Math.max(0, slow - .5);
    if (slow > 14 && scale > Math.min(devicePixelRatio || 1, 1.5)) { scale = Math.max(Math.min(devicePixelRatio || 1, 1.5), scale - .5); slow = 0; size(); }
    const k = 1 - Math.exp(-dt * 4); ptr.sx += (ptr.x - ptr.sx) * k; ptr.sy += (ptr.y - ptr.sy) * k;
    pose(t, clock); draw();
    if (!done && t >= END) { done = true; el.dispatchEvent(new CustomEvent('intro:done', { bubbles: true })); }
  }
  const go = () => { if (!raf && on && seen && !held && !still) { last = 0; raf = requestAnimationFrame(tick); } };
  api.replay = () => { if (still) return; t = 0; done = false; held = false; go(); };
  api.seek = s => { held = true; t = s; pose(s, s); draw(); };
  new ResizeObserver(() => { size(); if (on) { pose(t, clock); draw(); } }).observe(el);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; go(); }).observe(el);
  document.addEventListener('visibilitychange', () => { last = 0; });
  if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });

  if (opt.expose) opt.expose({ R, scene, world, cam, box, lid, cards, sachet, stickers, floor, boxShade, bagShade, pose, size, Q, cv });
  // prepare everything before the first visible frame so nothing stutters later
  size(); pose(4.1, 0);
  api.ready = R.compileAsync(scene, cam).then(() => {
    draw(); pose(END + 1, 0); draw(); t = still ? END + 1 : 0; pose(t, 0); draw(); on = true; cv.style.opacity = 1; setTimeout(go, 250);
  });
  api.info = () => R.info; return api;
}

export { plate, canvas, tex, ease, clamp, lerp, logo, radial, BLUE };
