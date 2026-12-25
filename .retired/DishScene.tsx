"use client";

import { useEffect, useRef, useState } from "react";
/* Types only — the runtime import below is dynamic so three.js stays out
   of the main bundle and is fetched only where the scene actually runs. */
import type * as THREE from "three";

/**
 * The hero's dishes in genuine 3D.
 *
 * Not CSS perspective: this is a WebGL scene with a real perspective camera, so
 * the medallions sit at true depths — the far ones are smaller, they pass in
 * front of and behind each other correctly, and the parallax when you move the
 * mouse is the camera rig actually turning, not a transform being faked.
 *
 * It is deliberately fenced in. Three.js is a heavy dependency and most of
 * Salsa Salad's customers order from a phone on mobile data, so this loads only
 * where it is free: a wide viewport, a pointer, motion allowed, no data-saver,
 * and WebGL actually available. Everywhere else `FloatingDishes` — the CSS
 * version — stays on screen and nothing is downloaded.
 */
/* Sized and placed against the frame the camera actually sees: at FOV 42 from
   z=8.5 the view is roughly 10.4 x 6.5 units at origin, so anything above ~1.2
   units starts competing with the headline. These sit out in the margins, well
   back, and stay out of the centre column where the type lives. Opacity is set
   per dish rather than derived, because depth alone put the near ones far too
   forward. */
const DISHES = [
  { id: "multi-sprouts",   pos: [-5.6,  1.6, -3.5], size: 1.15, spin:  0.09, dim: 0.46 },
  { id: "grilled-paneer",  pos: [ 5.2,  2.2, -3.0], size: 1.0,  spin: -0.07, dim: 0.42 },
  { id: "chicken-tikka",   pos: [-4.6, -2.3, -2.6], size: 0.85, spin:  0.11, dim: 0.40 },
  { id: "caesar-veg",      pos: [ 5.9, -1.9, -3.8], size: 1.05, spin: -0.1,  dim: 0.38 },
  { id: "muesli",          pos: [-6.4,  0.1, -4.8], size: 0.95, spin:  0.08, dim: 0.32 },
  { id: "tiramisu-chia",   pos: [ 2.9,  3.0, -5.2], size: 0.8,  spin: -0.12, dim: 0.30 },
  { id: "grilled-chicken", pos: [-2.2, -3.2, -4.4], size: 0.75, spin:  0.06, dim: 0.34 },
];

function canRun(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) return false;
  // Respect an explicit data-saver or a slow link rather than spending the user's bundle.
  const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData) return false;
  if (conn?.effectiveType && ["slow-2g", "2g", "3g"].includes(conn.effectiveType)) return false;
  try {
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl2") || c.getContext("webgl"))) return false;
  } catch {
    return false;
  }
  return true;
}

export default function DishScene({ onReady }: { onReady?: (ok: boolean) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!canRun() || !host.current) return;

    let disposed = false;
    const el = host.current;
    const cleanups: (() => void)[] = [];

    (async () => {
      const THREE = await import("three");
      if (disposed || !el) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 0, 8.5);

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setClearAlpha(0);
      /* Capping the pixel ratio at 2 keeps the fragment cost sane on a 3x
         display, where the difference is invisible anyway. */
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      el.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

      /* One rig that everything hangs off, so pointer parallax is a single
         rotation rather than seven transforms kept in sync. */
      const rig = new THREE.Group();
      scene.add(rig);

      const loader = new THREE.TextureLoader();
      const made: { mesh: THREE.Mesh; spin: number; phase: number; baseY: number }[] = [];
      const geos: THREE.BufferGeometry[] = [];
      const mats: THREE.Material[] = [];
      const texes: THREE.Texture[] = [];

      DISHES.forEach((d, i) => {
        const tex = loader.load(`/images/float/${d.id}.webp`);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        texes.push(tex);

        const geo = new THREE.PlaneGeometry(d.size, d.size);
        const mat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          opacity: d.dim,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        geos.push(geo);
        mats.push(mat);

        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(d.pos[0], d.pos[1], d.pos[2]);
        rig.add(mesh);
        made.push({ mesh, spin: d.spin, phase: i * 1.4, baseY: d.pos[1] });
      });

      const resize = () => {
        const w = el.clientWidth || 1;
        const h = el.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);
      cleanups.push(() => ro.disconnect());

      /* Pointer target, eased toward each frame so the rig glides. */
      let tx = 0, ty = 0, cx = 0, cy = 0;
      const onMove = (e: PointerEvent) => {
        tx = (e.clientX / window.innerWidth - 0.5) * 2;
        ty = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => window.removeEventListener("pointermove", onMove));

      /* Stop rendering when nobody is looking: off-screen or tab hidden.
         A hero canvas that keeps drawing while you read the menu is just a
         battery leak. */
      let onScreen = true;
      const io = new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; }, { threshold: 0.01 });
      io.observe(el);
      cleanups.push(() => io.disconnect());

      let raf = 0;
      const clock = new THREE.Clock();
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!onScreen || document.hidden) return;
        const t = clock.getElapsedTime();

        cx += (tx - cx) * 0.045;
        cy += (ty - cy) * 0.045;
        rig.rotation.y = cx * 0.17;
        rig.rotation.x = cy * 0.11;
        rig.position.x = cx * -0.32;
        rig.position.y = cy * 0.22;

        for (const m of made) {
          m.mesh.rotation.y = Math.sin(t * m.spin * 2.2 + m.phase) * 0.42;
          m.mesh.rotation.z = Math.sin(t * 0.17 + m.phase) * 0.07;
          m.mesh.position.y = m.baseY + Math.sin(t * 0.42 + m.phase) * 0.2;
        }
        renderer.render(scene, camera);
      };
      tick();
      cleanups.push(() => cancelAnimationFrame(raf));

      cleanups.push(() => {
        geos.forEach((g) => g.dispose());
        mats.forEach((m) => m.dispose());
        texes.forEach((x) => x.dispose());
        renderer.dispose();
        renderer.domElement.remove();
      });

      setLive(true);
      onReady?.(true);
    })();

    return () => {
      disposed = true;
      cleanups.forEach((c) => c());
    };
  }, [onReady]);

  return (
    <div
      ref={host}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1]"
      style={{ opacity: live ? 1 : 0, transition: "opacity 1.1s ease" }}
    />
  );
}
