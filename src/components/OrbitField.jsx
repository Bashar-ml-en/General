import { useEffect, useRef } from 'react';

/* Orbiting point field behind every section after the hero.
   Adapted from the owner's own portfolio (My_Portfolio, ParticleField.jsx)
   for the dark green page: glowing amber and pale-gold points on a tilted 3D disc,
   inner rings orbit faster, perspective gives depth, scrolling turns the
   disc and the cursor leans it. Additive blending makes them glow. Hidden while the hero fills the screen, paused when
   the tab is hidden, one still frame under reduced motion. Plain 2D canvas:
   no three.js, so it costs nothing on first paint. */

const TEAL = '255,207,138';   // glowing amber
const OCHRE = '255,226,176';  // pale gold glow

function makeSprite(rgb) {
  const s = 48;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grad.addColorStop(0, `rgba(${rgb},1)`);
  grad.addColorStop(0.18, `rgba(${rgb},0.85)`);
  grad.addColorStop(0.5, `rgba(${rgb},0.16)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, s, s);
  return c;
}

export default function OrbitField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sprites = [makeSprite(TEAL), makeSprite(OCHRE)];
    let w = 0, h = 0, points = [], raf = 0, running = true, fade = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scroll = scrollY, smooth = scroll;

    const heroShare = () => {
      const hero = document.getElementById('top');
      if (!hero) return 0;
      const r = hero.getBoundingClientRect();
      return Math.max(0, Math.min(r.bottom, h) - Math.max(r.top, 0)) / h;
    };

    const seed = () => {
      const count = w < 700 ? 480 : 1000;
      points = Array.from({ length: count }, () => {
        const inner = Math.random() < 0.38;
        const r = inner ? 0.55 + Math.random() * 0.25 : 0.8 + Math.pow(Math.random(), 0.7) * 1.1;
        return {
          r,
          a: Math.random() * Math.PI * 2,
          y: (Math.random() - 0.5) * (inner ? 0.05 : 0.16),
          speed: 0.00014 / Math.pow(r, 1.5),
          phase: Math.random() * Math.PI * 2,
          ochre: Math.random() < 0.18,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = innerWidth; h = innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      const target = 1 - heroShare() > 0.35 ? 1 : 0;
      fade = reduce ? target : fade + (target - fade) * 0.06;
      if (fade < 0.01) return;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      smooth += (scroll - smooth) * 0.08;
      const progress = smooth / Math.max(1, document.documentElement.scrollHeight - h);
      const spin = smooth * 0.0008;
      const tilt = 1.12 - 0.25 * Math.sin(progress * Math.PI) + mouse.y * 0.08;
      const roll = -0.22 + mouse.x * 0.1;
      const cT = Math.cos(tilt), sT = Math.sin(tilt), cR = Math.cos(roll), sR = Math.sin(roll);
      const cx = w * 0.5, cy = h * 0.54, R = w > h ? w * 0.3 : w * 0.52, cam = 3.2;
      const near = [];
      ctx.globalCompositeOperation = 'lighter'; // additive blend: points glow on the dark green
      for (const p of points) {
        if (!reduce) p.a += p.speed * 16;
        const a = p.a + spin;
        const x0 = Math.cos(a) * p.r, z0 = Math.sin(a) * p.r, y0 = p.y;
        const y1 = y0 * cT - z0 * sT, z1 = y0 * sT + z0 * cT;
        const x2 = x0 * cR - y1 * sR, y2 = x0 * sR + y1 * cR;
        const persp = cam / (cam - z1);
        const sx = cx + x2 * persp * R, sy = cy + y2 * persp * R;
        if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) continue;
        const depth = Math.min(1, Math.max(0, (z1 + 1.9) / 3.8));
        const tw = reduce ? 1 : 0.75 + 0.25 * Math.sin(t * 0.0013 + p.phase);
        const size = (2.6 + 7 * depth * depth) * persp;
        ctx.globalAlpha = Math.min(1, (0.28 + 0.72 * depth) * tw) * fade;
        ctx.drawImage(sprites[p.ochre ? 1 : 0], sx - size, sy - size, size * 2, size * 2);
        if (depth > 0.74 && near.length < 220) near.push(sx, sy);
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = `rgb(${TEAL})`;
      ctx.lineWidth = 0.6;
      const maxD = Math.min(110, w * 0.08);
      for (let i = 0; i < near.length; i += 2) {
        for (let j = i + 2; j < near.length; j += 2) {
          const d = Math.hypot(near[i] - near[j], near[i + 1] - near[j + 1]);
          if (d < maxD) {
            ctx.globalAlpha = (1 - d / maxD) * 0.14 * fade;
            ctx.beginPath(); ctx.moveTo(near[i], near[i + 1]); ctx.lineTo(near[j], near[j + 1]); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t) => { if (!running) return; draw(t); raf = requestAnimationFrame(loop); };
    const onMove = (e) => { mouse.tx = (e.clientX / w) * 2 - 1; mouse.ty = (e.clientY / h) * 2 - 1; };
    const onScroll = () => { scroll = scrollY; if (reduce) { smooth = scroll; draw(0); } };
    const onVis = () => {
      running = !document.hidden && !reduce;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(loop);
    };
    const onResize = () => { resize(); if (reduce) draw(0); };

    resize();
    if (reduce) { running = false; draw(0); }
    else { raf = requestAnimationFrame(loop); addEventListener('pointermove', onMove, { passive: true }); }
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      running = false; cancelAnimationFrame(raf);
      removeEventListener('pointermove', onMove); removeEventListener('scroll', onScroll);
      removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} className="orbit-field" aria-hidden="true" />;
}
