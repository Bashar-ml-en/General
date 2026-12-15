import { useEffect, useRef, useState } from 'react';
import { gallery } from '../data.js';
import '../three/recognition3d.css';

// Decorative 3D wall of the Recognition images. It is progressive enhancement only: the canvas is
// aria-hidden and cannot take focus, because keyboard and screen-reader users already have the 2D
// gallery. Clicking a frame calls onOpen(index) so the parent can open its existing lightbox.
// Nothing touches window/document until the effect runs, so SSR renders only an empty container.

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    const gl = window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'));
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

// Load only the parts of three the scene uses. Rollup tree-shakes a dynamic import only when it is
// destructured directly from `await import()` outside a try block; a namespace object, .then() or
// a try block pulls in all of three (~193 KB gzip instead of ~133 KB).
async function loadThree() {
  const {
    WebGLRenderer, SRGBColorSpace, NoToneMapping, TextureLoader, Scene, PerspectiveCamera,
    Vector2, Vector3, Raycaster, BufferGeometry, Float32BufferAttribute, CanvasTexture,
    ClampToEdgeWrapping, MeshStandardMaterial, MeshBasicMaterial, Group, Mesh, PlaneGeometry,
    AdditiveBlending, BoxGeometry, Box3, MathUtils, HemisphereLight, DirectionalLight,
  } = await import('three');
  return {
    WebGLRenderer, SRGBColorSpace, NoToneMapping, TextureLoader, Scene, PerspectiveCamera,
    Vector2, Vector3, Raycaster, BufferGeometry, Float32BufferAttribute, CanvasTexture,
    ClampToEdgeWrapping, MeshStandardMaterial, MeshBasicMaterial, Group, Mesh, PlaneGeometry,
    AdditiveBlending, BoxGeometry, Box3, MathUtils, HemisphereLight, DirectionalLight,
  };
}

export default function Recognition3D({ onOpen }) {
  const host = useRef(null);
  const openRef = useRef(onOpen);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  openRef.current = onOpen;

  useEffect(() => {
    const el = host.current;
    if (!el) return undefined;
    if (!hasWebGL()) {
      setFailed(true);
      return undefined;
    }

    let cancelled = false;
    let cleanup = () => {};

    const start = async () => {
      let THREE;
      let mod;
      try {
        [THREE, mod] = await Promise.all([loadThree(), import('../three/recognitionScene.js')]);
      } catch {
        if (!cancelled) setFailed(true);
        return;
      }
      if (cancelled) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      } catch {
        if (!cancelled) setFailed(true);
        return;
      }
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NoToneMapping;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const loader = new THREE.TextureLoader();
      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      let textures;
      try {
        textures = await Promise.all(
          gallery.map((g) =>
            loader.loadAsync(`${g.src}.webp`).then((t) => {
              t.colorSpace = THREE.SRGBColorSpace;
              t.anisotropy = Math.min(8, maxAniso);
              return t;
            }),
          ),
        );
      } catch {
        renderer.dispose();
        if (!cancelled) setFailed(true);
        return;
      }
      if (cancelled) {
        textures.forEach((t) => t.dispose());
        renderer.dispose();
        return;
      }

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
      const narrow = () => el.clientWidth < 620 || el.clientWidth / Math.max(el.clientHeight, 1) < 1.1;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
      mod.addLights(THREE, scene);
      const group = mod.buildRecognition(THREE, gallery, textures, { columns: narrow() ? 2 : 3 });
      scene.add(group);

      const canvas = renderer.domElement;
      canvas.className = 'r3d-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      canvas.setAttribute('tabindex', '-1');
      el.appendChild(canvas);

      let base = { center: new THREE.Vector3(), dist: 5 };
      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        if (!w || !h) return;
        const cols = narrow() ? 2 : 3;
        if (group.userData.columns !== cols) mod.arrangeRecognition(group, cols);
        renderer.setSize(w, h, false);
        base = mod.fitCamera(THREE, camera, group, w / h);
        requestRender();
      };

      // Parallax and hover state, eased toward targets each frame.
      const pointer = new THREE.Vector2(0, 0);
      const target = new THREE.Vector2(0, 0);
      const ray = new THREE.Raycaster();
      let hovered = -1;
      let visible = true;
      let frame = 0;
      let dirty = true;

      const pick = (e) => {
        const r = canvas.getBoundingClientRect();
        const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(group.userData.items, true).find((h) => h.object.name !== 'wall-shadow');
        return { ndc, index: hit ? mod.indexOfHit(hit.object) : -1 };
      };

      const onMove = (e) => {
        const { ndc, index } = pick(e);
        if (!reduce.matches) target.copy(ndc);
        if (index !== hovered) {
          hovered = index;
          canvas.style.cursor = index >= 0 ? 'pointer' : '';
        }
        requestRender();
      };
      const onLeave = () => {
        target.set(0, 0);
        hovered = -1;
        canvas.style.cursor = '';
        requestRender();
      };
      const onClick = (e) => {
        const { index } = pick(e);
        if (index >= 0 && openRef.current) openRef.current(index);
      };

      const tick = () => {
        frame = 0;
        if (!visible) return;
        let moving = false;
        if (!reduce.matches) {
          pointer.lerp(target, 0.08);
          moving = pointer.distanceToSquared(target) > 1e-6;
        } else {
          pointer.set(0, 0);
        }
        // Subtle parallax: orbit the camera a little around the wall's centre.
        const ax = pointer.x * 0.06;
        const ay = pointer.y * 0.035;
        camera.position.set(
          base.center.x + Math.sin(ax) * base.dist,
          base.center.y + Math.sin(ay) * base.dist,
          base.center.z + Math.cos(ax) * Math.cos(ay) * base.dist,
        );
        camera.lookAt(base.center);
        for (const it of group.userData.items) {
          const lift = it.userData.index === hovered ? 0.05 : 0;
          const z = it.userData.baseZ + lift;
          if (reduce.matches) it.position.z = z;
          else {
            it.position.z += (z - it.position.z) * 0.15;
            if (Math.abs(z - it.position.z) > 1e-4) moving = true;
          }
          // Let the glass sheen drift with the view.
          it.userData.glassMaterial.alphaMap.offset.set(-pointer.x * 0.12, 0);
        }
        renderer.render(scene, camera);
        dirty = false;
        if (moving) frame = requestAnimationFrame(tick);
      };
      function requestRender() {
        dirty = true;
        if (!frame && visible) frame = requestAnimationFrame(tick);
      }

      // Only render while on screen.
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && dirty) requestRender();
        if (!visible && frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      });
      io.observe(el);
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      canvas.addEventListener('pointermove', onMove);
      canvas.addEventListener('pointerleave', onLeave);
      canvas.addEventListener('click', onClick);
      const onReduce = () => {
        target.set(0, 0);
        requestRender();
      };
      reduce.addEventListener?.('change', onReduce);

      resize();
      setReady(true);

      cleanup = () => {
        if (frame) cancelAnimationFrame(frame);
        io.disconnect();
        ro.disconnect();
        reduce.removeEventListener?.('change', onReduce);
        canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerleave', onLeave);
        canvas.removeEventListener('click', onClick);
        mod.disposeRecognition(group);
        textures.forEach((t) => t.dispose());
        renderer.dispose();
        renderer.forceContextLoss();
        canvas.remove();
      };
    };

    // Wait until the container is near the viewport before loading anything.
    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          near.disconnect();
          start();
        }
      },
      { rootMargin: '200px' },
    );
    near.observe(el);

    return () => {
      cancelled = true;
      near.disconnect();
      cleanup();
    };
  }, []);

  if (failed) return null;
  return <div ref={host} className={`r3d-stage${ready ? ' r3d-ready' : ''}`} aria-hidden="true" />;
}
