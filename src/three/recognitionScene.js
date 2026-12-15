// Procedural framed-print gallery for the Recognition section.
//
// Built from an img2threejs sculpt spec (framed certificate, generic profile):
//   root > frame-moulding (profile swept around a rectangle, so the corners are true mitres)
//        > mat-board (passe-partout with a 45 degree bevelled window, white core)
//        > artwork-face (the existing webp file as the texture; nothing in it is modelled)
//        > glazing (one transparent plane with a soft sheen band)
//        > backing + sawtooth hanger, and a blurred shadow card behind it for the wall.
// The frame is designed rather than reconstructed, because the reference prints have no frame.
// Its colours come from the site's DESIGN.md tokens.
//
// THREE is passed in so this module stays inside the lazily loaded chunk.

const COLORS = {
  wood: 0x1c1a16, // ink
  fillet: 0x3d3a33, // ink-2
  mat: 0xfbf8f1, // card
  core: 0xffffff,
  kraft: 0x8a7458,
};

// Moulding profile as [inset from the outer edge, height above the back], both in scene units.
// The fillet step at the sight edge uses the fillet material.
const MOULDING = [
  [0.0, 0.0],
  [0.0, 0.034],
  [0.006, 0.045],
  [0.018, 0.052],
  [0.032, 0.055],
  [0.046, 0.051],
  [0.056, 0.043],
  [0.063, 0.036],
  [0.066, 0.031], // fillet starts
  [0.074, 0.031],
  [0.074, 0.02], // sight edge, down to the mat
];
const FILLET_FROM = 8; // segment index where the fillet material begins
const MOULD_W = 0.074;
const LIP = 0.008; // how far the moulding lip covers the mat edge
const MAT_BORDER = 0.1;
const MAT_Z = 0.02;
const MAT_BEVEL = 0.008;
const OVERLAP = 0.012; // mat window is smaller than the print on every side
const GLASS_Z = 0.029;

// Sweep a [inset, z] profile around a rectangle of half-size (hw, hh). Each ring is the
// rectangle offset inward by `inset`, so the four corners form 45 degree mitres. Non-indexed
// geometry with flat normals keeps every facet and mitre crisp.
function sweepRect(THREE, hw, hh, profile, materialFrom = -1) {
  const pos = [];
  const groups = [];
  const ring = (d, z) => [
    [-hw + d, -hh + d, z],
    [hw - d, -hh + d, z],
    [hw - d, hh - d, z],
    [-hw + d, hh - d, z],
  ];
  let start = 0;
  let current = 0;
  for (let i = 0; i < profile.length - 1; i++) {
    const a = ring(profile[i][0], profile[i][1]);
    const b = ring(profile[i + 1][0], profile[i + 1][1]);
    const mat = materialFrom >= 0 && i >= materialFrom ? 1 : 0;
    if (mat !== current) {
      groups.push([start, pos.length / 3 - start, current]);
      start = pos.length / 3;
      current = mat;
    }
    for (let s = 0; s < 4; s++) {
      const n = (s + 1) % 4;
      // two triangles per side, wound so the face points outward/upward
      pos.push(...a[s], ...a[n], ...b[n], ...a[s], ...b[n], ...b[s]);
    }
  }
  groups.push([start, pos.length / 3 - start, current]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  for (const [s, c, m] of groups) g.addGroup(s, c, m);
  return g;
}

function canvasTexture(THREE, size, draw) {
  const c = document.createElement('canvas');
  c.width = size[0];
  c.height = size[1];
  draw(c.getContext('2d'), size[0], size[1]);
  const t = new THREE.CanvasTexture(c);
  return t;
}

// Shared resources: one shadow texture, one sheen texture, the frame materials.
function createShared(THREE) {
  const shadowTex = canvasTexture(THREE, [128, 128], (ctx, w, h) => {
    ctx.fillStyle = '#000';
    ctx.shadowColor = 'rgba(0,0,0,1)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetX = w; // draw the rect off-canvas so only its blurred shadow lands
    ctx.fillRect(-w + 18, 18, w - 36, h - 36);
  });
  const sheenTex = canvasTexture(THREE, [256, 256], (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, h, w, 0);
    g.addColorStop(0.0, 'rgba(255,255,255,0)');
    g.addColorStop(0.3, 'rgba(255,255,255,0)');
    g.addColorStop(0.36, 'rgba(255,255,255,0.9)');
    g.addColorStop(0.4, 'rgba(255,255,255,0.25)');
    g.addColorStop(0.47, 'rgba(255,255,255,0)');
    g.addColorStop(1.0, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
  sheenTex.wrapS = sheenTex.wrapT = THREE.ClampToEdgeWrapping;
  return {
    textures: [shadowTex, sheenTex],
    shadowTex,
    sheenTex,
    wood: new THREE.MeshStandardMaterial({ color: COLORS.wood, roughness: 0.55, metalness: 0, flatShading: true }),
    fillet: new THREE.MeshStandardMaterial({ color: COLORS.fillet, roughness: 0.4, metalness: 0, flatShading: true }),
    mat: new THREE.MeshStandardMaterial({ color: COLORS.mat, roughness: 0.95, metalness: 0, flatShading: true }),
    core: new THREE.MeshStandardMaterial({ color: COLORS.core, roughness: 0.9, metalness: 0, emissive: 0x2a2823, flatShading: true }),
    kraft: new THREE.MeshStandardMaterial({ color: COLORS.kraft, roughness: 0.9, metalness: 0 }),
    shadow: new THREE.MeshBasicMaterial({ color: 0x1c1a16, alphaMap: shadowTex, transparent: true, opacity: 0.4, depthWrite: false }),
  };
}

// Print size: photos get the same area, certificates 1.25x so they lead the wall.
function printSize(item) {
  const r = item.w / item.h;
  const area = item.src.includes('/certificates/') ? 1.25 : 1.0;
  return [Math.sqrt(area * r), Math.sqrt(area / r)];
}

function buildFrame(THREE, shared, item, texture, index) {
  const [pw, ph] = printSize(item);
  const winW = pw / 2 - OVERLAP;
  const winH = ph / 2 - OVERLAP;
  const matW = winW + MAT_BORDER;
  const matH = winH + MAT_BORDER;
  const outW = matW - LIP + MOULD_W;
  const outH = matH - LIP + MOULD_W;

  const root = new THREE.Group();
  root.name = `recognition-item-${index}`;
  root.userData = { index, title: item.title, width: outW * 2, height: outH * 2 };

  // frame-moulding
  const moulding = new THREE.Mesh(sweepRect(THREE, outW, outH, MOULDING, FILLET_FROM), [shared.wood, shared.fillet]);
  moulding.name = 'frame-moulding';
  root.add(moulding);

  // mat-board: flat top, then the bevel down into the window (white core)
  const matProfile = [
    [0, MAT_Z],
    [MAT_BORDER - MAT_BEVEL, MAT_Z],
    [MAT_BORDER, MAT_Z - MAT_BEVEL],
  ];
  const mat = new THREE.Mesh(sweepRect(THREE, matW, matH, matProfile, 1), [shared.mat, shared.core]);
  mat.name = 'mat-board';
  root.add(mat);

  // artwork-face: the existing image, unstretched, behind the mat window
  // Unlit, so the print keeps its own colours: whites stay white and lighting never clips the blues.
  const faceMat = new THREE.MeshBasicMaterial({ map: texture });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), faceMat);
  face.name = 'artwork-face';
  face.position.z = MAT_Z - MAT_BEVEL - 0.001;
  root.add(face);

  // glazing: transparent plane with an additive sheen band
  const glassMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    alphaMap: shared.sheenTex,
    transparent: true,
    opacity: 0.06,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry((matW - LIP) * 2, (matH - LIP) * 2), glassMat);
  glass.name = 'glazing';
  glass.position.z = GLASS_Z;
  root.add(glass);

  // backing board and a sawtooth hanger on its top edge
  const backing = new THREE.Mesh(new THREE.BoxGeometry(outW * 2 - 0.01, outH * 2 - 0.01, 0.006), shared.kraft);
  backing.name = 'backing';
  backing.position.z = -0.003;
  root.add(backing);
  const hanger = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.014, 0.004), shared.fillet);
  hanger.name = 'hanger';
  hanger.position.set(0, outH - 0.05, -0.008);
  root.add(hanger);

  // soft wall shadow, offset down (key light comes from upper left)
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(outW * 2 * 1.3, outH * 2 * 1.3), shared.shadow);
  shadow.name = 'wall-shadow';
  shadow.position.set(0.025, -0.045, -0.05);
  shadow.renderOrder = -1;
  root.add(shadow);

  root.userData.glassMaterial = glassMat;
  root.userData.faceMaterial = faceMat;
  return root;
}

// Lay the frames out in rows of `columns`, gently curved toward the viewer at the ends.
export function arrangeRecognition(group, columns = 3) {
  const items = group.userData.items;
  const gapX = 0.16;
  const gapY = 0.2;
  const curve = columns >= 3 ? 0.035 : 0.0;
  const rows = [];
  for (let i = 0; i < items.length; i += columns) rows.push(items.slice(i, i + columns));
  const rowHeights = rows.map((r) => Math.max(...r.map((it) => it.userData.height)));
  const total = rowHeights.reduce((a, b) => a + b, 0) + gapY * (rows.length - 1);
  let y = total / 2;
  rows.forEach((row, ri) => {
    const width = row.reduce((a, it) => a + it.userData.width, 0) + gapX * (row.length - 1);
    let x = -width / 2;
    const cy = y - rowHeights[ri] / 2;
    for (const it of row) {
      const cx = x + it.userData.width / 2;
      it.position.set(cx, cy, curve * cx * cx);
      it.rotation.y = -Math.atan(2 * curve * cx);
      it.userData.baseZ = it.position.z;
      x += it.userData.width + gapX;
    }
    y -= rowHeights[ri] + gapY;
  });
  group.userData.columns = columns;
  return group;
}

// Fit a perspective camera to the group's bounds for the given aspect ratio.
export function fitCamera(THREE, camera, group, aspect, margin = 1.06) {
  const box = new THREE.Box3().setFromObject(group);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const dist = Math.max(size.y / 2 / t, size.x / 2 / (t * aspect)) * margin + box.max.z - center.z;
  camera.aspect = aspect;
  camera.position.set(center.x, center.y, center.z + dist);
  camera.lookAt(center);
  camera.updateProjectionMatrix();
  return { center, dist };
}

// Warm, soft gallery lighting.
export function addLights(THREE, scene) {
  const hemi = new THREE.HemisphereLight(0xfffaf2, 0xe6dfd2, 1.9);
  const key = new THREE.DirectionalLight(0xfff1dc, 2.6);
  key.position.set(-2.5, 4, 5);
  const rim = new THREE.DirectionalLight(0xe8eef5, 0.6);
  rim.position.set(3, 2, -2);
  scene.add(hemi, key, rim);
  return [hemi, key, rim];
}

/**
 * Build the gallery. `items` is the `gallery` array from data.js and `textures[i]` the loaded
 * texture for items[i]. Returns a THREE.Group; each frame is a child Group whose
 * `userData.index` is the gallery index, so a raycast hit can walk up to it.
 */
export function buildRecognition(THREE, items, textures, { columns = 3 } = {}) {
  const shared = createShared(THREE);
  const group = new THREE.Group();
  group.name = 'recognition-gallery';
  const frames = items.map((item, i) => buildFrame(THREE, shared, item, textures[i], i));
  frames.forEach((f) => group.add(f));
  group.userData.items = frames;
  group.userData.shared = shared;
  arrangeRecognition(group, columns);
  return group;
}

// Find the gallery index for a raycast hit object, or -1.
export function indexOfHit(object) {
  for (let o = object; o; o = o.parent) {
    if (typeof o.userData.index === 'number') return o.userData.index;
  }
  return -1;
}

// Dispose every geometry and material in the group, plus the shared canvas textures.
// The caller owns the image textures it passed in.
export function disposeRecognition(group) {
  const mats = new Set();
  group.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m));
  });
  mats.forEach((m) => m.dispose());
  group.userData.shared?.textures.forEach((t) => t.dispose());
}
