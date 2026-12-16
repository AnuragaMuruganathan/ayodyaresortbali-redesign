"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { MERU, OPEN } from "@/lib/meru";

gsap.registerPlugin(ScrollTrigger);

export default function Motion() {
  useEffect(() => {
    const bar = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar")) || 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(min-width: 1100px) and (pointer: fine)").matches;
    let lenis: Lenis | null = null;
    const offs: (() => void)[] = [];

    if (!reduced && fine) {
      lenis = new Lenis({ lerp: .11, wheelMultiplier: 1 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      /* Settle on the nearest section once the wheel rests, so each one fills the screen exactly. */
      let timer = 0;
      const settle = () => {
        const vh = innerHeight, y = scrollY; let best = Infinity;
        document.querySelectorAll<HTMLElement>("main > section").forEach((s) => {
          const top = s.offsetTop, room = s.offsetHeight - vh, n = +(s.dataset.steps || 0);
          const pts = room < 8 ? [top] : n ? Array.from({ length: n }, (_, i) => top + (room * i) / (n - 1)) : [top, top + room];
          pts.forEach((p) => { if (Math.abs(p - y) < Math.abs(best - y)) best = p; });
        });
        const d = Math.abs(best - y); if (d > 2 && d < vh * .4) lenis!.scrollTo(best, { duration: .8, easing: (x) => 1 - Math.pow(1 - x, 3) });
      };
      const arm = () => { clearTimeout(timer); timer = window.setTimeout(settle, 260); };
      addEventListener("wheel", arm, { passive: true });
      offs.push(() => { gsap.ticker.remove(tick); removeEventListener("wheel", arm); clearTimeout(timer); lenis!.destroy(); });
    }

    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]'); if (!a) return;
      const id = a.getAttribute("href")!.slice(1); const el = document.getElementById(id); if (!el) return;
      e.preventDefault(); history.pushState(null, "", `#${id}`);
      const y = el.getBoundingClientRect().top + scrollY - bar();
      if (lenis) lenis.scrollTo(y, { duration: 1.2, force: true, easing: (x) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2) });
      else scrollTo({ top: y, behavior: reduced ? "instant" : "smooth" });
      el.focus({ preventScroll: true });
    };
    document.addEventListener("click", click); offs.push(() => document.removeEventListener("click", click));

    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.utils.toArray<HTMLElement>("[data-meru]").forEach((el) => {
        gsap.fromTo(el, { clipPath: MERU }, { clipPath: OPEN, ease: "power1.inOut", scrollTrigger: { trigger: el.closest("section"), start: "top 82%", end: "top 14%", scrub: .4 } });
      });
      gsap.from(".plan i", { scale: 0, duration: 1.1, ease: "expo.out", stagger: .12, scrollTrigger: { trigger: "#palace", start: "top 45%" } });
      gsap.from(".hours .bars i", { scaleX: 0, duration: .9, ease: "expo.out", stagger: .05, scrollTrigger: { trigger: "#dining", start: "top 45%" } });
      gsap.from(".venues i", { scaleX: 0, duration: 1.1, ease: "expo.out", stagger: .07, scrollTrigger: { trigger: "#weddings", start: "top 45%" } });
      gsap.fromTo(".visit", { "--rise": 0 }, { "--rise": 1, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: "#visit", start: "top 45%" } });
      gsap.fromTo(".spa", { "--pan": "0px" }, { "--pan": "96px", ease: "none", scrollTrigger: { trigger: ".spa", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".hero h1 span > span", { yPercent: 105, duration: 1.2, ease: "expo.out", stagger: .1, delay: .15 });
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { ctx.revert(); offs.forEach((f) => f()); };
  }, []);
  return null;
}
