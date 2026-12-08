"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const EASE = "power3.out";

/**
 * ScrollTrigger's `pin` wraps the pinned section in a spacer div. On a route
 * change React then tries to remove a node that now sits inside that spacer and
 * throws `removeChild`. A layout effect tears GSAP down *before* React mutates
 * the DOM, which is the documented fix.
 */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * The site's single motion controller.
 *
 *   data-anim="fade-up|fade|mask|scale|line"   entrance
 *   data-split                                  word-by-word heading reveal
 *   data-stagger                                sequence a parent's children
 *   data-parallax="0.1"                         drift while in view
 *   data-count="766"                            count a numeral up once
 *   data-magnetic                               button leans toward the cursor
 *   data-seal                                   brand seal, scroll-driven spin
 *   data-gallery                                horizontal gallery
 *   data-spin3d                                 medallion turns in 3D on scroll
 *   data-enter3d                                panel rises out of depth on entry
 *   data-draw                                   stroked SVG draws itself on scroll
 *   data-assemble                               dishes fly in and compose on scroll
 *   data-depth="0.5"    inside [data-depth-root], drifts with the pointer
 *   data-tilt                                   3D tilt toward the cursor
 *   data-scrollzoom                             eases back as it leaves view
 *
 * Everything is disabled under prefers-reduced-motion.
 */
export default function Motion() {
  const pathname = usePathname();

  useIsoLayoutEffect(() => {
    document.documentElement.classList.remove("no-js");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set("[data-anim]", { clearProps: "all", opacity: 1, y: 0, scale: 1, clipPath: "none" });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /* ------------------------------------------------------ smooth scroll
     * Desktop only, and deliberately so.
     *
     * Lenis replaces native scrolling with a JS rAF loop. On a mouse wheel
     * that turns a notchy 100px jump into a glide and is worth the cost. On a
     * touchscreen there is nothing to fix: iOS and Android already scroll at
     * display refresh rate on the compositor thread, off the main thread
     * entirely. Running Lenis there takes that work back onto a slower CPU,
     * fights the OS momentum curve, and measured ~1s of scripting on a
     * throttled mobile profile. ScrollTrigger drives itself from native
     * scroll events when Lenis is absent, so every reveal still fires.
     */
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const lenis = finePointer
      ? new Lenis({
          duration: 1.05,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          wheelMultiplier: 0.9,
        })
      : null;
    const raf = lenis ? (time: number) => lenis.raf(time * 1000) : null;
    if (lenis && raf) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      const build = (el: Element): gsap.TweenVars => {
        switch (el.getAttribute("data-anim")) {
          case "mask":  return { clipPath: "inset(0 0 0% 0)", duration: 1.15, ease: "power4.inOut" };
          case "scale": return { opacity: 1, scale: 1, duration: 1.25, ease: "power3.out" };
          case "fade":  return { opacity: 1, duration: 0.9, ease: EASE };
          case "line":  return { yPercent: 0, duration: 1, ease: "power4.out", startAt: { yPercent: 104 } };
          default:      return { opacity: 1, y: 0, duration: 0.9, ease: EASE };
        }
      };

      /* ------------------------------------- word-by-word heading reveals */
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        const words = Array.from(el.querySelectorAll<HTMLElement>(".w-mask > span"));
        if (!words.length) return;
        // CSS declares the offset as translateY(104%); GSAP reads that back as
        // pixels, so yPercent has to be seeded explicitly or the tween is a no-op.
        gsap.set(words, { y: 0, yPercent: 104 });
        gsap.to(words, {
          yPercent: 0,
          duration: 1.05,
          ease: "power4.out",
          stagger: 0.045,
          delay: parseFloat(el.dataset.delay || "0"),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      /* --------------------------------------------- grouped entrances */
      document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((parent) => {
        const kids = Array.from(parent.querySelectorAll<HTMLElement>("[data-anim]"))
          .filter((k) => k.closest("[data-stagger]") === parent);
        if (!kids.length) return;
        kids.forEach((k) => k.setAttribute("data-grouped", ""));
        ScrollTrigger.create({
          trigger: parent,
          start: "top 82%",
          once: true,
          onEnter: () =>
            kids.forEach((kid, i) =>
              gsap.to(kid, { ...build(kid), delay: i * (parseFloat(parent.dataset.stagger || "") || 0.085) })),
        });
      });

      document.querySelectorAll<HTMLElement>("[data-anim]:not([data-grouped]):not([data-hero])").forEach((el) => {
        gsap.to(el, {
          ...build(el),
          delay: parseFloat(el.dataset.delay || "0"),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      /* ------------------------------------------------------- parallax */
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = parseFloat(el.dataset.parallax || "0.08");
        gsap.fromTo(el, { yPercent: -amount * 50 }, {
          yPercent: amount * 50, ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      /* -------------------------------------------------- counting nums */
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const end = parseFloat(el.dataset.count || "0");
        const suffix = el.dataset.countSuffix || "";
        const obj = { v: 0 };
        ScrollTrigger.create({
          trigger: el, start: "top 90%", once: true,
          onEnter: () => gsap.to(obj, {
            v: end, duration: 1.3, ease: "power2.out",
            onUpdate: () => { el.textContent = Math.round(obj.v).toString() + suffix; },
          }),
        });
      });

      /* --------------------------------- horizontal gallery (sticky, no pin) */
      const gal = document.querySelector<HTMLElement>("[data-gallery]");
      if (gal && window.innerWidth >= 1024) {
        const track = gal.querySelector<HTMLElement>("[data-gallery-track]");
        if (track) {
          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);
          gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: gal,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        }
      }

      /* ----------------------------------- panels rise out of depth on entry */
      document.querySelectorAll<HTMLElement>("[data-enter3d]").forEach((el) => {
        const delay = parseFloat(el.dataset.delay || "0");
        gsap.set(el, {
          opacity: 0, rotateX: 13, z: -110,
          transformPerspective: 1150, transformOrigin: "50% 100%",
        });
        gsap.to(el, {
          opacity: 1, rotateX: 0, z: 0,
          duration: 1.15, ease: "power3.out", delay,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      /* ------------------------------------------- the week assembles itself */
      document.querySelectorAll<HTMLElement>("[data-assemble]").forEach((section) => {
        const items = Array.from(section.querySelectorAll<HTMLElement>("[data-assemble-item]"));
        if (!items.length) return;
        const labels = Array.from(section.querySelectorAll<HTMLElement>("[data-assemble-label]"));

        /* The ring radius is a share of the stage, so the arrangement holds
           its proportions from a 360px phone to a 30rem desktop stage. */
        const stage = items[0].parentElement as HTMLElement;
        const radius = () => stage.getBoundingClientRect().width * 0.3;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        });

        items.forEach((el, i) => {
          const deg = Number(el.dataset.angle ?? 0);
          const scale = Number(el.dataset.scale ?? 1);
          const rad = (deg * Math.PI) / 180;

          /* CSS already placed this piece where it ends up, so the timeline
             only has to animate an offset back to zero. Nothing here depends
             on a measured pixel position, which is why a resize cannot
             misplace it. */
          const outX = Math.cos(rad) * radius() * 2.6;
          const outY = Math.sin(rad) * radius() * 2.6;

          gsap.set(el, {
            xPercent: -50,
            yPercent: -50,
            x: outX,
            y: outY,
            scale: scale * 0.45,
            rotate: deg * 0.22,
            opacity: 0,
          });

          tl.to(
            el,
            { x: 0, y: 0, scale, rotate: 0, opacity: 1, ease: "power2.out" },
            i * 0.06,
          );
        });

        gsap.set(labels, { opacity: 0, y: 22 });
        tl.to(labels, { opacity: 1, y: 0, stagger: 0.08, ease: "power2.out" }, 0.55);

        /* A resize changes the radius, so the end points must be recomputed
           rather than left at their first-paint pixel values. */
        const onResize = () => ScrollTrigger.refresh();
        window.addEventListener("resize", onResize);
        cleanups.push(() => window.removeEventListener("resize", onResize));
      });

      /* ------------------------------- botanical ornaments draw themselves in */
      document.querySelectorAll<SVGSVGElement>("[data-draw]").forEach((svg) => {
        const paths = Array.from(svg.querySelectorAll<SVGPathElement>("path"));
        if (!paths.length) return;
        /* getTotalLength() needs the node laid out, which a layout effect
           guarantees; measuring in a plain effect returns 0 on first paint. */
        paths.forEach((path) => {
          const len = path.getTotalLength() || 1;
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
        });
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 0.9,
          ease: "power2.inOut",
          stagger: 0.055,
          scrollTrigger: { trigger: svg, start: "top 92%", once: true },
          /* Hand the line back to CSS so it survives a resize untouched. */
          onComplete: () => gsap.set(paths, { clearProps: "strokeDasharray,strokeDashoffset" }),
        });
      });

      /* --------------------- gallery cards turn with their distance from centre */
      const gal3d = document.querySelector<HTMLElement>("[data-gallery]");
      if (gal3d && window.innerWidth >= 1024) {
        const cards = Array.from(gal3d.querySelectorAll<HTMLElement>("figure"));
        if (cards.length) {
          const turn = () => {
            const mid = window.innerWidth / 2;
            for (const c of cards) {
              const r = c.getBoundingClientRect();
              const off = (r.left + r.width / 2 - mid) / mid; // -1 … 1
              gsap.set(c, {
                rotateY: -off * 17,
                z: -Math.abs(off) * 90,
                transformPerspective: 1300,
              });
            }
          };
          ScrollTrigger.create({
            trigger: gal3d, start: "top bottom", end: "bottom top",
            onUpdate: turn, onRefresh: turn,
          });
          turn();
        }
      }

      /* ------------------------------- medallions turn in 3D as they pass */
      document.querySelectorAll<HTMLElement>("[data-spin3d]").forEach((el, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.fromTo(el,
          { rotateY: -22 * dir, rotateX: 8 },
          {
            rotateY: 22 * dir, rotateX: -8, ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") ?? el,
              start: "top bottom", end: "bottom top", scrub: 0.8,
            },
          });
      });

      /* -------------------------------------- settle back on the way out */
      document.querySelectorAll<HTMLElement>("[data-scrollzoom]").forEach((el) => {
        gsap.to(el, {
          scale: 0.945,
          ease: "none",
          scrollTrigger: { trigger: el, start: "center center", end: "bottom top", scrub: 0.8 },
        });
      });

      /* ------------------------------------------------------ hero intro */
      const hero = document.querySelector("[data-hero]");
      if (hero) {
        const q = (s: string) => hero.querySelectorAll(s);
        const delay = document.documentElement.classList.contains("intro-lock") ? 1.75 : 0;
        // The start offset is declared in CSS as translateY(104%) to avoid a
        // flash before JS runs, but GSAP reads that back as pixels. Setting it
        // explicitly here puts yPercent into GSAP's cache so the tween has a
        // real distance to travel.
        const lines = q("[data-hero-line]");
        gsap.set(lines, { y: 0, yPercent: 104 });

        gsap.timeline({ defaults: { ease: "power3.out" }, delay })
          .to(q("[data-hero-eyebrow]"), { opacity: 1, y: 0, duration: 0.7 }, 0.18)
          .to(lines, { yPercent: 0, duration: 1.15, stagger: 0.1, ease: "power4.out" }, 0.3)
          .to(q("[data-hero-media]"),   { clipPath: "inset(0 0 0% 0)", duration: 1.4, ease: "power4.inOut" }, 0.45)
          .to(q("[data-hero-img]"),     { scale: 1, duration: 1.8, ease: "power3.out" }, 0.45)
          .to(q("[data-hero-copy]"),    { opacity: 1, y: 0, duration: 0.85 }, 0.95)
          .to(q("[data-hero-cta]"),     { opacity: 1, y: 0, duration: 0.7, stagger: 0.09 }, 1.1)
          .to(q("[data-hero-foot]"),    { opacity: 1, duration: 0.8 }, 1.3);
      }

      ScrollTrigger.refresh();

      /* Failsafe: an invisible element is the one unacceptable failure, so
         anything already scrolled past is forced to its final state. */
      const sweep = () => {
        document.querySelectorAll<HTMLElement>("[data-anim]").forEach((el) => {
          if (el.getBoundingClientRect().top < 0)
            gsap.set(el, { opacity: 1, y: 0, yPercent: 0, scale: 1, clipPath: "none" });
        });
        document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
          if (el.getBoundingClientRect().top < 0)
            gsap.set(el.querySelectorAll(".w-mask > span"), { yPercent: 0, y: 0 });
        });
        document.querySelectorAll<SVGSVGElement>("[data-draw]").forEach((el) => {
          if (el.getBoundingClientRect().top < 0)
            gsap.set(el.querySelectorAll("path"), {
              clearProps: "strokeDasharray,strokeDashoffset",
            });
        });
      };
      const sweepId = window.setInterval(sweep, 900);
      cleanups.push(() => window.clearInterval(sweepId));
    });

    /* ------------------------------------------- seals: scroll-driven spin */
    const seals = Array.from(document.querySelectorAll<SVGElement>("[data-seal]"));
    if (seals.length) {
      let rot = 0, vel = 0, last = window.scrollY;
      const onScroll = () => { const y = window.scrollY; vel += (y - last) * 0.05; last = y; };
      const spin = () => {
        vel *= 0.93;
        rot += 0.055 + vel;
        for (const s of seals) s.style.transform = `rotate(${rot}deg)`;
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      gsap.ticker.add(spin);
      cleanups.push(() => { window.removeEventListener("scroll", onScroll); gsap.ticker.remove(spin); });
    }

    /* -------------------------------------- pointer depth (hero parallax) */
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine) {
      document.querySelectorAll<HTMLElement>("[data-depth-root]").forEach((root) => {
        const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-depth]"));
        if (!layers.length) return;
        const move = (e: MouseEvent) => {
          const r = root.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          layers.forEach((l) => {
            const k = parseFloat(l.dataset.depth || "0.4");
            gsap.to(l, { x: nx * 26 * k, y: ny * 18 * k, duration: 0.9, ease: "power3.out", overwrite: "auto" });
          });
        };
        const reset = () => gsap.to(layers, { x: 0, y: 0, duration: 1.1, ease: "power3.out", overwrite: "auto" });
        root.addEventListener("mousemove", move);
        root.addEventListener("mouseleave", reset);
        cleanups.push(() => {
          root.removeEventListener("mousemove", move);
          root.removeEventListener("mouseleave", reset);
        });
      });

      /* ----------------------------------------------------------- tilt */
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const inner = el.querySelector<HTMLElement>(".tilt-inner");
        const move = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(el, {
            rotateY: nx * 7, rotateX: -ny * 6, transformPerspective: 900,
            duration: 0.7, ease: "power3.out", overwrite: "auto",
          });
          if (inner) gsap.to(inner, { x: nx * 12, y: ny * 8, duration: 0.7, ease: "power3.out", overwrite: "auto" });
        };
        const reset = () => {
          gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.9, ease: "power3.out", overwrite: "auto" });
          if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.9, ease: "power3.out", overwrite: "auto" });
        };
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseleave", reset);
        cleanups.push(() => {
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", reset);
        });
      });
    }

    /* ---------------------------------------------------- magnetic buttons */
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const move = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          gsap.to(el, {
            x: ((e.clientX - r.left) / r.width - 0.5) * 14,
            y: ((e.clientY - r.top) / r.height - 0.5) * 10,
            duration: 0.5, ease: "power3.out",
          });
        };
        const reset = () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.45)" });
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseleave", reset);
        cleanups.push(() => {
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", reset);
        });
      });
    }

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    // The intro curtain locks scrolling, so ScrollTrigger's first measurements
    // are taken against an unscrollable page. Re-measure when it lets go.
    const onIntroDone = () => ScrollTrigger.refresh();
    window.addEventListener("ss:intro-done", onIntroDone);
    const introBackstop = window.setTimeout(() => ScrollTrigger.refresh(), 2400);

    return () => {
      window.removeEventListener("load", onLoad);
      window.removeEventListener("ss:intro-done", onIntroDone);
      window.clearTimeout(introBackstop);
      cleanups.forEach((fn) => fn());
      ctx.revert();
      if (raf) gsap.ticker.remove(raf);
      lenis?.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [pathname]);

  return null;
}
