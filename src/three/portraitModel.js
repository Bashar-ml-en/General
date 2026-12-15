// Stylised, procedural head-and-shoulders likeness of Mahgoub Abdelrahim, built in code from his
// portrait photo (img2threejs, `character` profile). It is an approximate likeness: one frontal
// photo cannot show the back or sides of the head, so those are inferred by symmetry.
//
// THREE is passed in (no top-level import) so this module stays inside the lazy 3D chunk.
// Units are metres. +Y up, +Z faces the camera, the sitter's own left is +X. The chin sits at y = 0.
//
// Structure (named nodes, so parts stay clickable/explodable):
//   portrait
//   ├─ torso        jacket shell with lapel relief; shirt V, lapel edge and pocket welt are painted
//   ├─ shirtCollar  collar band + two collar wings
//   ├─ tie          knot + blade conforming to the chest
//   ├─ lapelPin
//   ├─ neck
//   └─ head         cranium/face sculpt, ears, eyes + lids, hair shell, glasses

// ---------------------------------------------------------------------------------------------
// small math helpers
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
const gauss = (u, v) => Math.exp(-(u * u + v * v));

// Deterministic 3D value noise (seeded), used for the hair coil texture and tonal variation.
function makeNoise(seed) {
  const hash = (x, y, z) => {
    let h = (x * 374761393 + y * 668265263 + z * 2147483647 + seed * 144665) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h ^= h >>> 16;
    return (h & 0xffff) / 0xffff;
  };
  return (x, y, z) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = x - xi, yf = y - yi, zf = z - zi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
    const c = (dx, dy, dz) => hash(xi + dx, yi + dy, zi + dz);
    const x00 = lerp(c(0, 0, 0), c(1, 0, 0), u), x10 = lerp(c(0, 1, 0), c(1, 1, 0), u);
    const x01 = lerp(c(0, 0, 1), c(1, 0, 1), u), x11 = lerp(c(0, 1, 1), c(1, 1, 1), u);
    return lerp(lerp(x00, x10, v), lerp(x01, x11, v), w);
  };
}

// ---------------------------------------------------------------------------------------------
// Palette (sRGB hex). Skin and suit were sampled from the photo and white-balanced against the
// shirt, which reads blue-grey under the overcast sky.
const PALETTE = {
  skin: 0x82655f,
  skinShade: 0x654b47,
  lips: 0x553838,
  beard: 0x231917,
  brow: 0x17110f,
  hair: 0x151113,
  suit: 0x2a2f3b,
  suitEdge: 0x3c4250,
  shirt: 0xdcdfe6,
  tie: 0x46517a,
  frame: 0x85878d,
  lens: 0xe6eef4,
  sclera: 0xbcafa5,
  iris: 0x1a100c,
  pin: 0xcfd2d8,
};

// ---------------------------------------------------------------------------------------------
// Torso: superellipse rings lofted from the bust cut up over the shoulders to the neck.
// [y, halfWidth, halfDepth, zCentre, exponent]
const TORSO_RINGS = [
  [-0.5, 0.262, 0.12, 0.0, 2.9],
  [-0.36, 0.27, 0.124, 0.0, 3.0],
  [-0.24, 0.276, 0.12, 0.0, 3.0],
  [-0.16, 0.268, 0.116, -0.002, 3.0],
  [-0.11, 0.25, 0.11, -0.004, 3.0],
  [-0.08, 0.215, 0.1, -0.006, 2.8],
  [-0.058, 0.165, 0.088, -0.009, 2.6],
  [-0.04, 0.12, 0.077, -0.012, 2.4],
  [-0.026, 0.095, 0.07, -0.014, 2.2],
  [-0.014, 0.068, 0.066, -0.015, 2.0],
];

function catmull(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}

// Ring parameters at a continuous index s in [0, rings-1].
function ringAt(s) {
  const n = TORSO_RINGS.length;
  const i = clamp(Math.floor(s), 0, n - 2);
  const t = s - i;
  const R = (k) => TORSO_RINGS[clamp(k, 0, n - 1)];
  return [0, 1, 2, 3, 4].map((c) => catmull(R(i - 1)[c], R(i)[c], R(i + 1)[c], R(i + 2)[c], t));
}

// Ring parameters at height y (inverts the loft by bisection on s; y is monotonic).
function ringAtY(y) {
  let lo = 0, hi = TORSO_RINGS.length - 1;
  for (let k = 0; k < 30; k++) {
    const mid = (lo + hi) / 2;
    if (ringAt(mid)[0] < y) lo = mid;
    else hi = mid;
  }
  return ringAt((lo + hi) / 2);
}

// The shirt V opening and the lapel band, both as half-widths at height y.
const vHalf = (y) => (y > -0.035 ? 0.062 : y > -0.337 ? lerp(0.064, 0.029, (-0.035 - y) / 0.302) : lerp(0.029, 0.0, clamp((-0.337 - y) / 0.076, 0, 1)));
const lapelOuter = (y) =>
  y > -0.09 ? lerp(0.08, 0.125, clamp((-0.03 - y) / 0.06, 0, 1)) : y > -0.3 ? lerp(0.125, 0.08, (-0.09 - y) / 0.21) : lerp(0.08, 0.03, clamp((-0.3 - y) / 0.12, 0, 1));

// Signed relief applied to the front of the jacket: lapels stand proud, the shirt V sits back.
function torsoRelief(x, y) {
  const d = Math.abs(x);
  const v = vHalf(y);
  const lo = lapelOuter(y);
  if (y > -0.02) return 0;
  const inShirt = 1 - smooth(v - 0.004, v + 0.002, d);
  const inLapel = smooth(v - 0.002, v + 0.004, d) * (1 - smooth(lo - 0.006, lo + 0.002, d));
  return inLapel * 0.006 - inShirt * 0.004;
}

// Front surface z of the jacket (including relief) at (x, y); used to seat the tie and collar.
function torsoFrontZ(x, y) {
  const [, hw, hd, zc, n] = ringAtY(y);
  const ax = clamp(Math.abs(x) / hw, 0, 0.999);
  const z = zc + hd * Math.pow(1 - Math.pow(ax, n), 1 / n);
  return z + torsoRelief(x, y);
}

function buildTorsoGeometry(THREE, radial = 144, rows = 64) {
  const pos = [];
  const idx = [];
  const nR = TORSO_RINGS.length - 1;
  for (let j = 0; j <= rows; j++) {
    const s = (j / rows) * nR;
    const [y, hw, hd, zc, n] = ringAt(s);
    for (let i = 0; i <= radial; i++) {
      const th = (i / radial) * Math.PI * 2;
      const c = Math.cos(th), sn = Math.sin(th);
      const x = hw * Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
      let z = zc + hd * Math.sign(sn) * Math.pow(Math.abs(sn), 2 / n);
      if (sn > 0) z += torsoRelief(x, y) * smooth(0.2, 0.6, sn);
      pos.push(x, y, z);
    }
  }
  const W = radial + 1;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < radial; i++) {
      const a = j * W + i, b = a + 1, c = a + W, d = c + 1;
      idx.push(a, d, b, a, c, d);
    }
  }
  // flat cap at the bust cut (hidden below the frame, closes the shell when rotated)
  const centre = pos.length / 3;
  const [y0, , , zc0] = ringAt(0);
  pos.push(0, y0, zc0);
  for (let i = 0; i < radial; i++) idx.push(centre, i, i + 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------------------------------------
// Object-space painting. Flat colour regions (shirt V, lips, beard, brows) are identity
// features, so they are drawn from analytic shapes in the fragment shader rather than textures.
const GLSL_NOISE = `
float p3dHash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float p3dNoise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(p3dHash(i), p3dHash(i + vec3(1,0,0)), f.x), mix(p3dHash(i + vec3(0,1,0)), p3dHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(p3dHash(i + vec3(0,0,1)), p3dHash(i + vec3(1,0,1)), f.x), mix(p3dHash(i + vec3(0,1,1)), p3dHash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;

function paintMaterial(THREE, mat, key, colours, body) {
  const uniforms = {};
  for (const [name, hex] of Object.entries(colours)) uniforms[name] = { value: new THREE.Color(hex) };
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vP3dObj;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvP3dObj = position;');
    const decl = Object.keys(colours).map((n) => `uniform vec3 ${n};`).join('\n');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vP3dObj;\n${decl}\n${GLSL_NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n{ vec3 p = vP3dObj; vec3 col = diffuseColor.rgb;\n${body}\n diffuseColor.rgb = col; }`);
  };
  mat.customProgramCacheKey = () => `p3d-${key}`;
  return mat;
}

// ---------------------------------------------------------------------------------------------
// Head sculpt. A unit sphere is reshaped (jaw taper, flatter face plane, rounder occiput), scaled
// to measured proportions, then feature masses are added as smooth gaussian displacements.
const HEAD = { cx: 0, cy: 0.1125, cz: -0.01, a: 0.08, b: 0.1125, c: 0.098 };

// Face landmarks, y relative to head centre (measured in head heights from the photo).
const LM = { eye: 0.006, brow: 0.024, noseBase: -0.031, mouth: -0.0575, chin: -0.1, eyeX: 0.034 };

function headShape(ux, uy, uz) {
  let x = ux, y = uy, z = uz;
  const jaw = smooth(0.05, -0.95, y);
  x *= 1 - 0.13 * jaw;
  if (z < 0) z *= 1 - 0.22 * jaw;
  if (z > 0) z *= 1 - 0.1 * smooth(0.35, 1.0, z);
  y *= 1 - 0.035 * smooth(0.6, 1.0, y);
  z += 0.05 * Math.exp(-(((y + 0.85) / 0.16) ** 2)) * Math.max(z, 0);
  z += 0.07 * Math.exp(-(((y - 0.45) / 0.3) ** 2)) * smooth(0.2, 0.8, uz); // forehead fullness
  let X = x * HEAD.a, Y = y * HEAD.b, Z = z * HEAD.c;
  // features (front only)
  const f = smooth(0.25, 0.7, uz);
  if (f > 0) {
    const ax = Math.abs(X);
    let dz = 0;
    dz += 0.012 * gauss(X / 0.0085, (Y - LM.noseBase - 0.03) / 0.022); // nasal bridge
    dz += 0.0205 * gauss(X / 0.0145, (Y - LM.noseBase - 0.007) / 0.0115); // nose tip + alae
    dz += 0.006 * gauss(X / 0.022, (Y - LM.noseBase - 0.002) / 0.007); // wide alae
    dz -= 0.0075 * gauss((ax - LM.eyeX) / 0.0135, (Y - LM.eye) / 0.0095); // eye sockets
    dz += 0.0055 * gauss(X / 0.045, (Y - LM.brow) / 0.0085); // brow ridge
    dz += 0.0035 * gauss((ax - 0.046) / 0.015, (Y + 0.012) / 0.014); // cheekbones
    dz += 0.0036 * gauss(X / 0.025, (Y - LM.mouth - 0.005) / 0.005); // upper lip
    dz += 0.0038 * gauss(X / 0.023, (Y - LM.mouth + 0.0058) / 0.0055); // lower lip
    dz -= 0.0012 * gauss(X / 0.025, (Y - LM.mouth) / 0.0012); // mouth line
    dz += 0.0068 * gauss(X / 0.023, (Y - LM.chin + 0.01) / 0.016); // chin pad (fills the lip-chin step)
    Z += dz * f;
    X *= 1 + 0.025 * gauss((ax - 0.05) / 0.02, (Y + 0.01) / 0.02) * f; // cheek width
  }
  return [X, Y, Z];
}

function buildHeadGeometry(THREE, ws = 80, hs = 64) {
  const g = new THREE.SphereGeometry(1, ws, hs);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [X, Y, Z] = headShape(p.getX(i), p.getY(i), p.getZ(i));
    p.setXYZ(i, X, Y, Z);
  }
  g.computeVertexNormals();
  return g;
}

// Highest z of the head surface near (x, y) in head-local coordinates.
function makeFrontZ(geom) {
  const p = geom.attributes.position;
  return (x, y, r = 0.004) => {
    let best = -Infinity;
    for (let i = 0; i < p.count; i++) {
      if (Math.abs(p.getX(i) - x) < r && Math.abs(p.getY(i) - y) < r) best = Math.max(best, p.getZ(i));
    }
    return best;
  };
}

// ---------------------------------------------------------------------------------------------
// Hair: one conforming shell over the scalp (short coily hair, high-top). Its base sits a fixed
// clearance above the head surface everywhere (standProud), so no bald patches can open up.
const HAIRLINE = [
  // [|azimuth| radians from the front, lowest unit-sphere y the hair reaches]
  [0.0, 0.53],
  [0.55, 0.5],
  [0.95, 0.38],
  [1.35, 0.27],
  [1.62, 0.26],
  [2.05, 0.02],
  [2.5, -0.32],
  [Math.PI, -0.45],
];
function hairlineAt(az) {
  const a = Math.abs(az);
  for (let i = 0; i < HAIRLINE.length - 1; i++) {
    const [a0, y0] = HAIRLINE[i], [a1, y1] = HAIRLINE[i + 1];
    if (a <= a1) return lerp(y0, y1, smooth(0, 1, (a - a0) / (a1 - a0)));
  }
  return HAIRLINE[HAIRLINE.length - 1][1];
}

function buildHairGeometry(THREE, noise, ws = 104, hs = 72) {
  const g = new THREE.SphereGeometry(1, ws, hs);
  const p = g.attributes.position;
  const keep = new Uint8Array(p.count);
  const colours = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const ux = p.getX(i), uy = p.getY(i), uz = p.getZ(i);
    const az = Math.atan2(ux, uz);
    const yb = hairlineAt(az);
    keep[i] = uy > yb - 0.18 ? 1 : 0;
    const [X, Y, Z] = headShape(ux, uy, uz);
    const len = Math.hypot(X / HEAD.a, Y / HEAD.b, Z / HEAD.c) || 1;
    // outward direction ~ ellipsoid normal
    let nx = X / (HEAD.a * HEAD.a), ny = Y / (HEAD.b * HEAD.b), nz = Z / (HEAD.c * HEAD.c);
    const nl = Math.hypot(nx, ny, nz) / len || 1;
    nx /= nl; ny /= nl; nz /= nl;
    const nn = Math.hypot(nx, ny, nz) || 1;
    nx /= nn; ny /= nn; nz /= nn;
    const edge = smooth(yb, yb + 0.1, uy);
    const crown = smooth(0.25, 0.92, uy);
    const front = smooth(-0.6, 0.4, uz);
    // base bulk + high-top crown volume (taller, squarer top, fuller over the forehead)
    let bulk = 0.003 + 0.003 * smooth(-0.3, 0.3, uy) + crown * (0.022 + 0.008 * front);
    bulk += 0.004 * smooth(0.45, 0.8, uy) * Math.abs(ux); // squarer upper corners
    const coil = (noise(X * 260, Y * 260, Z * 260) - 0.5) * 0.0032 + (noise(X * 90, Y * 90, Z * 90) - 0.5) * 0.002;
    const thick = uy < yb ? lerp(0.0022, -0.006, smooth(yb, yb - 0.05, uy)) : 0.0022 + edge * (bulk + coil);
    let px = X + nx * thick, py = Y + ny * thick, pz = Z + nz * thick;
    // flatten the very top slightly (high-top reads flat-topped)
    if (py > 0.13) py = 0.13 + (py - 0.13) * 0.72;
    p.setXYZ(i, px, py, pz);
    const tone = 0.82 + 0.36 * noise(X * 140 + 7, Y * 140, Z * 140);
    colours[i * 3] = tone; colours[i * 3 + 1] = tone; colours[i * 3 + 2] = tone;
  }
  // keep only triangles inside the hair boundary
  const src = g.index.array;
  const out = [];
  for (let t = 0; t < src.length; t += 3) {
    const a = src[t], b = src[t + 1], c = src[t + 2];
    if (keep[a] && keep[b] && keep[c]) out.push(a, b, c);
  }
  g.setIndex(out);
  g.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------------------------------------
// A strip that follows a surface function, for the tie blade and collar wings.
function conformStrip(THREE, rows, halfWidthAt, yTop, yBot, surfaceZ, lift, cols = 6) {
  const pos = [];
  const idx = [];
  for (let j = 0; j <= rows; j++) {
    const y = lerp(yTop, yBot, j / rows);
    const hw = halfWidthAt(j / rows);
    for (let i = 0; i <= cols; i++) {
      const x = lerp(-hw, hw, i / cols);
      pos.push(x, y, surfaceZ(x, y) + lift);
    }
  }
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = j * (cols + 1) + i, b = a + 1, c = a + cols + 1, d = c + 1;
      idx.push(a, c, d, a, d, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function triangleOnSurface(THREE, pts, surfaceZ, lift) {
  const pos = [];
  for (const [x, y] of pts) pos.push(x, y, surfaceZ(x, y) + lift);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(pts.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]);
  g.computeVertexNormals();
  return g;
}

function roundedRect(THREE, w, h, r, ShapeType) {
  const s = new ShapeType();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

// ---------------------------------------------------------------------------------------------
export function buildPortrait(THREE, options = {}) {
  // options.stage: 'blockout' (masses only, grey), 'structural' (all parts, grey), default = finished
  const blockout = options.stage === 'blockout';
  const grey = blockout || options.stage === 'structural';
  const paint = (...args) => (grey ? args[1] : paintMaterial(...args));
  const noise = makeNoise(7);
  const std = (hex, rough, metal = 0, extra = {}) =>
    new THREE.MeshStandardMaterial({ color: grey ? 0x9a9590 : hex, roughness: rough, metalness: grey ? 0 : metal, ...extra });

  const root = new THREE.Group();
  root.name = 'portrait';
  const parts = {};
  const add = (parent, name, obj) => {
    obj.name = name;
    parent.add(obj);
    parts[name] = obj;
    return obj;
  };

  // --- torso / jacket -------------------------------------------------------------------------
  const suitMat = std(PALETTE.suit, 0.86);
  if (!blockout) {
    paint(THREE, suitMat, 'suit', { uShirt: PALETTE.shirt, uEdge: PALETTE.suitEdge }, `
      float y = p.y; float d = abs(p.x);
      float v = y > -0.035 ? 0.062 : (y > -0.337 ? mix(0.064, 0.029, (-0.035 - y) / 0.302) : mix(0.029, 0.0, clamp((-0.337 - y) / 0.076, 0.0, 1.0)));
      float lo = y > -0.09 ? mix(0.08, 0.125, clamp((-0.03 - y) / 0.06, 0.0, 1.0)) : (y > -0.3 ? mix(0.125, 0.08, (-0.09 - y) / 0.21) : mix(0.08, 0.03, clamp((-0.3 - y) / 0.12, 0.0, 1.0)));
      // lapel notch: a short gap in the edge line where collar meets lapel
      float notch = (1.0 - smoothstep(0.0015, 0.003, abs(y + 0.075 + (d - 0.1) * 0.6))) * step(0.088, d) * step(d, 0.122);
      float front = smoothstep(0.0, 0.03, p.z);
      float shirt = (1.0 - smoothstep(v - 0.0015, v + 0.0005, d)) * front * step(y, -0.01);
      float shade = smoothstep(v - 0.012, v, d);
      col = mix(col, uShirt * mix(1.0, 0.72, shade), shirt);
      float edge = (1.0 - smoothstep(0.0012, 0.0028, abs(d - lo))) * front * step(y, -0.04) * (1.0 - shirt);
      col = mix(col, uEdge, max(edge, notch * front) * 0.6);
      float pocket = (1.0 - smoothstep(0.0012, 0.0026, abs(y + 0.19 - (p.x - 0.13) * 0.05))) * step(0.13, p.x) * step(p.x, 0.215) * front;
      col = mix(col, uEdge, pocket * 0.9);
    `);
  }
  add(root, 'torso', new THREE.Mesh(buildTorsoGeometry(THREE), suitMat));

  // --- neck -----------------------------------------------------------------------------------
  const skinMat = std(PALETTE.skin, 0.6);
  const neckMat = std(PALETTE.skinShade, 0.62);
  const neck = add(root, 'neck', new THREE.Mesh(new THREE.CylinderGeometry(0.049, 0.055, 0.11, 40, 1, true), neckMat));
  neck.position.set(0, -0.005, -0.012);

  // --- shirt collar ---------------------------------------------------------------------------
  const shirtMat = std(PALETTE.shirt, 0.78, 0, { side: THREE.DoubleSide });
  const collar = add(root, 'shirtCollar', new THREE.Group());
  const wingMat = std(0xf6f7f9, 0.72, 0, { side: THREE.DoubleSide });
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.059, 0.063, 0.04, 48, 1, true), shirtMat);
  band.position.set(0, -0.012, -0.013);
  band.name = 'collarBand';
  collar.add(band);
  const collarZ = (x, y) => Math.max(torsoFrontZ(x, y), 0.048 + 0.3 * (-0.012 - y));
  if (!blockout) {
    for (const sx of [1, -1]) {
      const wing = new THREE.Mesh(
        triangleOnSurface(THREE, [[0.004 * sx, -0.03], [0.05 * sx, 0.004], [0.06 * sx, -0.02], [0.05 * sx, -0.075]], collarZ, 0.006),
        wingMat,
      );
      wing.name = sx > 0 ? 'collarWing-l' : 'collarWing-r';
      collar.add(wing);
    }
  }

  // --- tie ------------------------------------------------------------------------------------
  if (!blockout) {
    const tieMat = std(PALETTE.tie, 0.5, 0, { side: THREE.DoubleSide });
    paint(THREE, tieMat, 'tie', { uDot: 0x56618a }, `
      vec2 q = vec2(p.x + p.y * 0.4, p.y - p.x * 0.4) * 260.0;
      float dots = 1.0 - smoothstep(0.18, 0.3, length(fract(q) - 0.5));
      col = mix(col, uDot, dots * 0.35);
    `);
    const tie = add(root, 'tie', new THREE.Group());
    const blade = new THREE.Mesh(
      conformStrip(THREE, 40, (t) => lerp(0.011, 0.023, smooth(0, 1, t)), -0.05, -0.52, torsoFrontZ, 0.0055),
      tieMat,
    );
    blade.name = 'tieBlade';
    tie.add(blade);
    const knotGeo = new THREE.CylinderGeometry(0.016, 0.0105, 0.028, 16, 1);
    knotGeo.scale(1, 1, 0.55);
    const knot = new THREE.Mesh(knotGeo, tieMat);
    knot.name = 'tieKnot';
    knot.position.set(0, -0.036, collarZ(0, -0.036) + 0.002);
    knot.rotation.x = -0.32;
    tie.add(knot);

    // --- lapel pin (sitter's left lapel, +X) ---------------------------------------------------
    const pin = add(root, 'lapelPin', new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.009, 0.004), std(PALETTE.pin, 0.3, 0.9)));
    const pinX = lapelOuter(-0.125) + 0.03;
    pin.position.set(pinX, -0.125, torsoFrontZ(pinX, -0.125) + 0.002);
    pin.rotation.y = 0.25;
  }

  // --- head -----------------------------------------------------------------------------------
  const head = add(root, 'head', new THREE.Group());
  head.position.set(HEAD.cx, HEAD.cy, HEAD.cz);
  head.rotation.z = -0.03; // slight tilt toward his left, as in the photo
  const headGeo = buildHeadGeometry(THREE);
  const frontZ = makeFrontZ(headGeo);
  if (!blockout) {
    paint(THREE, skinMat, 'skin', { uLips: PALETTE.lips, uBeard: PALETTE.beard, uBrow: PALETTE.brow, uShade: PALETTE.skinShade }, `
      float front = smoothstep(0.03, 0.07, p.z);
      float ax = abs(p.x);
      // lips
      float lips = (1.0 - smoothstep(0.6, 1.0, length(vec2(p.x / 0.027, (p.y + 0.0575) / 0.0105)))) * front;
      col = mix(col, uLips, lips * 0.7);
      float crease = (1.0 - smoothstep(0.0006, 0.0014, abs(p.y + 0.0575 + 0.1 * p.x * p.x / 0.027))) * (1.0 - smoothstep(0.019, 0.025, abs(p.x))) * front;
      col = mix(col, uBrow, crease * 0.55);
      // moustache + chin beard (sparse, noise-masked)
      float n = 0.7 * p3dNoise(p * 380.0) + 0.3 * p3dNoise(p * 1100.0);
      float mous = (1.0 - smoothstep(0.6, 1.0, length(vec2(p.x / 0.027, (p.y + 0.0455) / 0.0045)))) * (1.0 - lips);
      float chin = (1.0 - smoothstep(0.5, 1.0, length(vec2(p.x / 0.034, (p.y + 0.09) / 0.024)))) * (1.0 - lips);
      float beard = max(mous * 0.5, chin * 0.5) * smoothstep(0.3, 0.85, n) * front;
      col = mix(col, uBeard, beard);
      // brows
      float by = 0.0215 + 0.004 * (1.0 - pow((ax - 0.031) / 0.024, 2.0));
      float brow = (1.0 - smoothstep(0.0018, 0.0032, abs(p.y - by))) * step(0.01, ax) * step(ax, 0.056) * front;
      col = mix(col, uBrow, brow * 0.9);
      // soft shading under the jaw and at the sides keeps the sculpt readable
      col = mix(col, uShade, smoothstep(-0.075, -0.11, p.y) * 0.35);
    `);
  }
  add(head, 'face', new THREE.Mesh(headGeo, skinMat));

  // ears
  for (const sx of [1, -1]) {
    const eg = new THREE.SphereGeometry(1, 20, 14);
    eg.scale(0.0095, 0.024, 0.015);
    const ear = add(head, sx > 0 ? 'ear-l' : 'ear-r', new THREE.Mesh(eg, skinMat));
    ear.position.set(sx * 0.075, -0.008, -0.012);
    ear.rotation.y = sx * 0.35;
  }

  if (!blockout) {
    // eyes, set into the sockets, with upper lids so they do not stare
    const scleraMat = std(PALETTE.sclera, 0.25);
    const irisMat = std(PALETTE.iris, 0.15);
    const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const lidMat = std(PALETTE.skinShade, 0.6);
    const r = 0.0106;
    for (const sx of [1, -1]) {
      const eye = add(head, sx > 0 ? 'eye-l' : 'eye-r', new THREE.Group());
      const ex = sx * LM.eyeX;
      eye.position.set(ex, LM.eye, frontZ(ex, LM.eye) - r + 0.0012);
      eye.rotation.y = sx * 0.06;
      eye.add(new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), scleraMat));
      const irisGeo = new THREE.SphereGeometry(r * 1.004, 24, 8, 0, Math.PI * 2, 0, 0.74);
      irisGeo.rotateX(Math.PI / 2);
      eye.add(new THREE.Mesh(irisGeo, irisMat));
      const glint = new THREE.Mesh(new THREE.SphereGeometry(0.0008, 8, 6), glintMat);
      glint.position.set(-0.0024, 0.0028, r * 0.98);
      eye.add(glint);
      const lidGeo = new THREE.SphereGeometry(r * 1.1, 24, 10, 0, Math.PI * 2, 0, 1.05);
      const lid = new THREE.Mesh(lidGeo, lidMat);
      lid.rotation.x = 0.17; // lid edge sits ~20° above the gaze axis, over the top of the iris
      eye.add(lid);
      const lowGeo = new THREE.SphereGeometry(r * 1.06, 24, 6, 0, Math.PI * 2, Math.PI - 0.95, 0.95);
      const low = new THREE.Mesh(lowGeo, lidMat);
      low.rotation.x = -0.19; // lower lid edge ~25° below the gaze axis
      eye.add(low);
    }

    // glasses
    const frameMat = std(PALETTE.frame, 0.32, 0.75);
    const lensMat = new THREE.MeshStandardMaterial({
      color: PALETTE.lens, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.1, depthWrite: false,
    });
    const glasses = add(head, 'glasses', new THREE.Group());
    const gy = LM.eye + 0.0015;
    const zRim = Math.max(frontZ(0, gy, 0.003), frontZ(LM.eyeX + 0.01, gy) + 0.011) + 0.0005;
    const lw = 0.058, lh = 0.031, lr = 0.007, rim = 0.0014;
    for (const sx of [1, -1]) {
      const outer = roundedRect(THREE, lw, lh, lr, THREE.Shape);
      outer.holes.push(roundedRect(THREE, lw - rim * 2, lh - rim * 2, lr - rim, THREE.Path));
      const rimGeo = new THREE.ExtrudeGeometry(outer, { depth: 0.0018, bevelEnabled: false, curveSegments: 6 });
      const rimMesh = new THREE.Mesh(rimGeo, frameMat);
      const cx = sx * (lw / 2 + 0.008);
      rimMesh.position.set(cx, gy, zRim - 0.0011 - Math.abs(cx) * 0.12);
      rimMesh.rotation.y = -sx * 0.12;
      rimMesh.name = sx > 0 ? 'rim-l' : 'rim-r';
      glasses.add(rimMesh);
      const lens = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(THREE, lw - rim * 2, lh - rim * 2, lr - rim, THREE.Shape)), lensMat);
      lens.position.copy(rimMesh.position);
      lens.position.z += 0.001;
      lens.rotation.copy(rimMesh.rotation);
      lens.name = sx > 0 ? 'lens-l' : 'lens-r';
      lens.renderOrder = 2;
      glasses.add(lens);
      // temple arm: from the outer hinge back to the ear
      const hx = sx * (lw + 0.008), hz = rimMesh.position.z - lw * 0.12;
      const start = new THREE.Vector3(hx, gy + 0.008, hz);
      const end = new THREE.Vector3(sx * 0.078, LM.eye - 0.004, -0.03);
      const len = start.distanceTo(end);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.0022, 0.0028, len), frameMat);
      arm.position.copy(start).add(end).multiplyScalar(0.5);
      arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), end.clone().sub(start).normalize());
      arm.name = sx > 0 ? 'temple-l' : 'temple-r';
      glasses.add(arm);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.017, 0.0022, 0.0022), frameMat);
    bridge.position.set(0, gy + 0.008, zRim + 0.0004);
    bridge.name = 'bridge';
    glasses.add(bridge);
  }

  // hair
  const hairMat = std(PALETTE.hair, 0.9, 0, { vertexColors: !grey, flatShading: !grey });
  add(head, 'hair', new THREE.Mesh(buildHairGeometry(THREE, noise), hairMat));

  root.userData.parts = parts;
  // Action-ready runtime: every named part is a selectable/explodable node; the head group pivots
  // at the top of the neck so it can nod or turn without moving the shoulders.
  root.userData.sculptRuntime = {
    nodes: parts,
    pivots: { root: [0, 0, 0], head: [HEAD.cx, HEAD.cy, HEAD.cz] },
    explode: { head: [0, 0.08, 0], tie: [0, 0, 0.05], lapelPin: [0, 0, 0.04], shirtCollar: [0, 0.03, 0] },
  };
  root.userData.likeness = 'approximate stylised likeness from one frontal photo';
  return root;
}

// Soft studio lighting in warm neutral tones. Shared by the site component and the review harness.
export function addPortraitLights(THREE, scene) {
  const lights = [
    new THREE.HemisphereLight(0xfbf6f1, 0xbfb5ab, 1.5),
    Object.assign(new THREE.DirectionalLight(0xfff2e6, 1.7), { name: 'key' }),
    Object.assign(new THREE.DirectionalLight(0xf0eeec, 1.25), { name: 'fill' }),
    Object.assign(new THREE.DirectionalLight(0xfff1e2, 1.4), { name: 'rim' }),
  ];
  lights[1].position.set(-0.9, 1.1, 1.4);
  lights[2].position.set(1.2, 0.3, 1.0);
  lights[3].position.set(0.4, 1.0, -1.4);
  lights.forEach((l) => scene.add(l));
  return lights;
}

// Camera framing used by the component and the harness: head and shoulders, bust cut off-frame.
export const PORTRAIT_VIEW = { fov: 24, target: [0, -0.04, 0], distance: 1.72 };

export function countTriangles(object) {
  let tris = 0;
  object.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry;
    tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
  });
  return Math.round(tris);
}
