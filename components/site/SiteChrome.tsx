"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, registerGsapPlugins } from "../animations/gsap-register";
import "./site-chrome.css";

type LenisLike = { stop: () => void; start: () => void };

const MENU_LINKS = [
  { label: "Diensten", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Prijzen", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Over ons", href: "/over-ons" },
  { label: "Contact", href: "/contact" },
];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

export default function SiteChrome() {
  const [open, setOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const pathname = usePathname();

  // Bouw de overlay-timeline (gepauzeerd) — clip-reveal + gestaggerde links.
  useEffect(() => {
    registerGsapPlugins();
    const ov = overlayRef.current;
    if (!ov) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const links = ov.querySelectorAll("[data-overlay-link]");
    const meta = ov.querySelectorAll("[data-overlay-meta]");

    const tl = gsap.timeline({ paused: true });
    if (reduced) {
      tl.fromTo(ov, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 });
    } else {
      tl.fromTo(
        ov,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.46, ease: "power4.inOut" },
        0
      )
        .fromTo(
          links,
          { yPercent: 130, opacity: 0 },
          { yPercent: 0, opacity: 1, stagger: 0.04, duration: 0.4, ease: "power3.out" },
          0.12
        )
        .fromTo(meta, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, stagger: 0.045, duration: 0.32 }, 0.26);
    }
    tl.eventCallback("onReverseComplete", () => {
      if (overlayRef.current) overlayRef.current.style.pointerEvents = "none";
    });
    tlRef.current = tl;
    return () => {
      tl.kill();
    };
  }, []);

  // Open/dicht aansturen
  useEffect(() => {
    const ov = overlayRef.current;
    const tl = tlRef.current;
    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    if (!ov || !tl) return;
    if (open) {
      ov.style.pointerEvents = "auto";
      tl.timeScale(1).play();
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      tl.timeScale(1.5).reverse();
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [open]);

  // Sluit bij route-wissel + Escape
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (pathname !== lastPath.current) setOpen(false);
    lastPath.current = pathname;
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="dc-header">
        <Link href="/" data-scrollto="#top" className="dc-logo" aria-label="Naar homepage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/ds-chip-olive.png" alt="Devriese Software" />
        </Link>
        <button
          ref={btnRef}
          type="button"
          className="dc-menu-btn"
          onClick={() => setOpen(true)}
          aria-label="Menu openen"
          aria-expanded={open}
        >
          <span>Menu</span>
          <span className="dc-menu-bars" aria-hidden="true">
            <span className="dc-bar dc-bar-1" />
            <span className="dc-bar dc-bar-2" />
          </span>
        </button>
      </header>

      <div ref={overlayRef} className="dc-overlay" role="dialog" aria-modal="true" aria-label="Hoofdmenu">
        <div className="dc-overlay-glow" />
        <svg className="dc-overlay-grain" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <filter id="grOv">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grOv)" />
        </svg>

        <div className="dc-overlay-inner">
          <div className="dc-overlay-top">
            <div className="dc-logo dc-logo-static">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/ds-chip-olive.png" alt="Devriese Software" />
            </div>
            <button type="button" className="dc-close" onClick={() => setOpen(false)} aria-label="Menu sluiten">
              Sluiten
              <span className="dc-close-x" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>

          <nav className="dc-nav" aria-label="Hoofdnavigatie">
            {MENU_LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={isActive(pathname, l.href) ? "page" : undefined}>
                <span data-overlay-link className={isActive(pathname, l.href) ? "is-active" : undefined}>
                  {l.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="dc-overlay-meta">
            <div data-overlay-meta>
              <div className="dc-meta-label">Werkgebied</div>
              <div className="dc-meta-val">Tielt · heel Vlaanderen</div>
            </div>
            <div data-overlay-meta>
              <div className="dc-meta-label">Team</div>
              <div className="dc-meta-val">5 specialisten</div>
            </div>
            <div data-overlay-meta>
              <div className="dc-meta-label">Reviews</div>
              <div className="dc-meta-val">5.0 ★ op Google</div>
            </div>
            <Link href="/contact" data-overlay-meta className="dc-meta-cta" onClick={() => setOpen(false)}>
              Start je project <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
