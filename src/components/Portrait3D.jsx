import { useEffect, useRef, useState } from 'react';
import '../three/portrait3d.css';

// Stylised, procedural 3D likeness of Mahgoub Abdelrahim (approximate, built in code from his
// portrait photo). Progressive enhancement only: the parent keeps the photo, and this component
// renders nothing when WebGL is missing or three fails to load. Nothing touches window/document
// until the effect runs, so SSR outputs just the empty 3:4 container.

const LABEL = 'Stylised 3D model of Mahgoub Abdelrahim';
const IDLE_YAW = (20 * Math.PI) / 180; // ±20° gentle turn
const IDLE_PERIOD = 14; // seconds per full sway
const MAX_DRAG_YAW = Math.PI; // drag can turn the bust right round

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

// Load only the parts of three the portrait uses. Rollup tree-shakes a dynamic import only when it
// is destructured directly from `await import()` outside a try block.
async function loadThree() {
  const {
    WebGLRenderer, Scene, PerspectiveCamera, SRGBColorSpace, ACESFilmicToneMapping, HemisphereLight,
    DirectionalLight, Group, Mesh, BufferGeometry, Float32BufferAttribute, SphereGeometry,
    CylinderGeometry, BoxGeometry, ExtrudeGeometry, ShapeGeometry, Shape, Path, MeshStandardMaterial,
    MeshBasicMaterial, Color, DoubleSide, Vector3,
  } = await import('three');
  return {
    WebGLRenderer, Scene, PerspectiveCamera, SRGBColorSpace, ACESFilmicToneMapping, HemisphereLight,
    DirectionalLight, Group, Mesh, BufferGeometry, Float32BufferAttribute, SphereGeometry,
    CylinderGeometry, BoxGeometry, ExtrudeGeometry, ShapeGeometry, Shape, Path, MeshStandardMaterial,
    MeshBasicMaterial, Color, DoubleSide, Vector3,
  };
}

function disposeTree(root) {
  root.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    mats.forEach((m) => m.dispose());
  });
}

export default function Portrait3D({ className }) {
  const host = useRef(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return undefined;
    if (!hasWebGL()) {
      setFailed(true);
      return undefined;
    }

    let cancelled = false;
    let started = false;
    let teardown = () => {};

    const start = async () => {
      started = true;
      let THREE;
      let mod;
      try {
        [THREE, mod] = await Promise.all([loadThree(), import('../three/portraitModel.js')]);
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
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const scene = new THREE.Scene();
      mod.addPortraitLights(THREE, scene);
      const model = mod.buildPortrait(THREE);
      scene.add(model);

      const view = mod.PORTRAIT_VIEW;
      const camera = new THREE.PerspectiveCamera(view.fov, 3 / 4, 0.1, 20);
      camera.position.set(view.target[0], view.target[1], view.distance);
      camera.lookAt(view.target[0], view.target[1], view.target[2]);

      const canvas = renderer.domElement;
      canvas.className = 'p3d-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      el.appendChild(canvas);

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
      let visible = true;
      let raf = 0;
      let last = performance.now();
      let idleClock = 0;
      let userYaw = 0;
      let lastDragAt = -Infinity;
      let drag = null;

      const render = () => renderer.render(scene, camera);
      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        render();
      };

      const animating = () => visible && !reduce.matches;
      const frame = (now) => {
        raf = 0;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        idleClock += dt;
        // After a drag, ease the bust back toward its resting sway.
        if (!drag && now - lastDragAt > 1500) userYaw *= Math.exp(-dt * 1.2);
        model.rotation.y = userYaw + IDLE_YAW * Math.sin((idleClock / IDLE_PERIOD) * Math.PI * 2);
        render();
        if (animating()) raf = requestAnimationFrame(frame);
      };
      const play = () => {
        if (!raf && animating()) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      };
      const stop = () => {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      };
      const onMotionPref = () => {
        if (reduce.matches) {
          stop();
          render();
        } else play();
      };

      const onDown = (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        drag = { x: e.clientX, yaw: userYaw };
        canvas.setPointerCapture?.(e.pointerId);
        setDragging(true);
      };
      const onMove = (e) => {
        if (!drag) return;
        const w = Math.max(el.clientWidth, 1);
        userYaw = Math.max(-MAX_DRAG_YAW, Math.min(MAX_DRAG_YAW, drag.yaw + ((e.clientX - drag.x) / w) * Math.PI * 1.5));
        lastDragAt = performance.now();
        if (!animating()) {
          model.rotation.y = userYaw + (reduce.matches ? 0 : IDLE_YAW * Math.sin((idleClock / IDLE_PERIOD) * Math.PI * 2));
          render();
        }
      };
      const onUp = (e) => {
        if (!drag) return;
        drag = null;
        lastDragAt = performance.now();
        canvas.releasePointerCapture?.(e.pointerId);
        setDragging(false);
      };
      canvas.addEventListener('pointerdown', onDown);
      canvas.addEventListener('pointermove', onMove);
      canvas.addEventListener('pointerup', onUp);
      canvas.addEventListener('pointercancel', onUp);

      const ro = new ResizeObserver(resize);
      ro.observe(el);
      const io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible) play();
          else stop();
        },
        { rootMargin: '64px' },
      );
      io.observe(el);
      reduce.addEventListener?.('change', onMotionPref);

      resize();
      render();
      requestAnimationFrame(() => {
        if (!cancelled) setReady(true);
      });
      play();

      teardown = () => {
        stop();
        ro.disconnect();
        io.disconnect();
        reduce.removeEventListener?.('change', onMotionPref);
        canvas.removeEventListener('pointerdown', onDown);
        canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerup', onUp);
        canvas.removeEventListener('pointercancel', onUp);
        scene.remove(model);
        disposeTree(model);
        scene.traverse((o) => o.dispose?.());
        renderer.dispose();
        renderer.forceContextLoss?.();
        canvas.remove();
      };
      if (cancelled) teardown();
    };

    // Do not fetch three until the portrait is near the viewport.
    const gate = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          gate.disconnect();
          start();
        }
      },
      { rootMargin: '200px' },
    );
    gate.observe(el);

    return () => {
      cancelled = true;
      gate.disconnect();
      teardown();
    };
  }, []);

  if (failed) return null;
  const classes = ['p3d-stage', ready && 'p3d-ready', dragging && 'p3d-dragging', className].filter(Boolean).join(' ');
  return <div ref={host} className={classes} role="img" aria-label={LABEL} />;
}
