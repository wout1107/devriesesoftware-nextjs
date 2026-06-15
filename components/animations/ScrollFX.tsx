"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, registerGsapPlugins } from "./gsap-register";

type LenisLike = { scrollTo: (t: Element | number, o?: Record<string, unknown>) => void };

/**
 * Globale scroll-/intro-choreografie voor het redesign.
 * Stuurt op data-attributen zodat pagina's vrijwel pure markup blijven:
 *  - [data-hero-eyebrow] / [data-hero-line] > span / [data-hero-sub] / [data-hero-cta] / [data-hero-visual]
 *  - [data-reveal]   fade-up bij in-view
 *  - [data-clip]     clip-path image reveal
 *  - [data-par]      parallax (binnen [data-par-scope])
 *  - [data-words] > span  scrubbed woord-reveal
 *  - [data-hsection] + [data-htrack]  sticky horizontale track
 *  - [data-scrollto] smooth anchor-scroll via Lenis
 */
export default function ScrollFX() {
  const pathname = usePathname();

  useEffect(() => {
    registerGsapPlugins();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s));

    const ctx = gsap.context(() => {
      // ---- Hero intro ----
      if (document.querySelector("[data-hero-line]")) {
        if (reduced) {
          gsap.set(
            "[data-hero-eyebrow],[data-hero-line] > span,[data-hero-sub],[data-hero-cta] > *,[data-hero-visual]",
            { autoAlpha: 1, y: 0, yPercent: 0, scale: 1 }
          );
        } else {
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.from("[data-hero-eyebrow]", { y: 22, autoAlpha: 0, duration: 0.6 }, 0)
            .from("[data-hero-line] > span", { yPercent: 118, duration: 0.95, stagger: 0.12 }, 0.1)
            .from("[data-hero-sub]", { y: 22, autoAlpha: 0, duration: 0.7 }, 0.5)
            .from("[data-hero-cta] > *", { y: 24, autoAlpha: 0, stagger: 0.1, duration: 0.6 }, 0.66)
            .from("[data-hero-visual]", { scale: 0.9, autoAlpha: 0, duration: 1.1, ease: "power2.out" }, 0.2);
        }
      }

      // ---- Fade-up reveals ----
      q("[data-reveal]").forEach((el) => {
        if (reduced) return gsap.set(el, { autoAlpha: 1, y: 0 });
        gsap.from(el, {
          autoAlpha: 0,
          y: 42,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });

      // ---- Clip image reveals ----
      q("[data-clip]").forEach((el) => {
        if (reduced) return;
        gsap.fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.25,
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 84%", once: true },
          }
        );
      });

      // ---- Parallax ----
      q("[data-par]").forEach((el) => {
        if (reduced) return;
        const s = parseFloat(el.getAttribute("data-par") || "0.1") || 0.1;
        const scope = el.closest("[data-par-scope]") || el;
        gsap.fromTo(
          el,
          { yPercent: s * 65 },
          {
            yPercent: -s * 65,
            ease: "none",
            scrollTrigger: { trigger: scope, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      // ---- Scrubbed word reveal ----
      const words = q("[data-words] > span");
      if (words.length && !reduced) {
        gsap.from(words, {
          autoAlpha: 0.16,
          duration: 0.5,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: { trigger: "[data-words]", start: "top 78%", end: "bottom 62%", scrub: true },
        });
      }

    });

    // ---- Horizontale diensten-track (gepind, smooth) ----
    // Eigen matchMedia: desktop = echte ScrollTrigger-pin (rock-solid),
    // mobiel = native horizontale swipe (CSS), geen pin.
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const track = document.querySelector<HTMLElement>("[data-htrack]");
      const pinEl = document.querySelector<HTMLElement>("[data-hsticky]");
      const hsec = document.querySelector<HTMLElement>("[data-hsection]");
      if (!track || !pinEl || !hsec) return;

      const len = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -len(),
        ease: "none",
        scrollTrigger: {
          trigger: hsec,
          pin: pinEl,
          pinSpacing: true,
          anticipatePin: 1,
          start: "top top",
          end: () => "+=" + len(),
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    // ---- Smooth anchor scroll ----
    const onAnchor = (e: Event) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-scrollto]");
      if (!a) return;
      const sel = a.getAttribute("data-scrollto");
      if (!sel) return;
      const target = document.querySelector(sel);
      if (!target) return;
      e.preventDefault();
      const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
      if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.2 });
      else target.scrollIntoView({ behavior: "smooth" });
    };
    document.addEventListener("click", onAnchor);

    const refresh = () => ScrollTrigger.refresh();
    if ("fonts" in document) document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    const id = window.setTimeout(refresh, 350);

    return () => {
      document.removeEventListener("click", onAnchor);
      window.removeEventListener("load", refresh);
      window.clearTimeout(id);
      mm.revert();
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
