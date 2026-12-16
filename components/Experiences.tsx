"use client";
import { useEffect, useRef } from "react";
import Pic from "./Pic";
import { EXPERIENCES, SITE } from "@/lib/content";

/* Desktop: scroll turns a curved gallery wall in CSS 3D. Touch: a native swipe row. */
export default function Experiences() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const sec = root.current!, tr = track.current!;
    const mq = matchMedia("(min-width: 1100px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const cards = [...tr.children] as HTMLElement[];
    let raf = 0, centers: number[] = [], span = 0, vw = 1;
    const measure = () => { cards.forEach((c) => (c.style.transform = "")); vw = tr.parentElement!.clientWidth; centers = cards.map((c) => c.offsetLeft + c.offsetWidth / 2); span = Math.max(0, tr.scrollWidth - vw); paint(); };
    const paint = () => {
      raf = 0; if (!mq.matches) return;
      const b = sec.getBoundingClientRect(); const p = Math.min(1, Math.max(0, -b.top / Math.max(1, b.height - innerHeight))); const x = p * span;
      tr.style.transform = `translate3d(${-x}px,0,0)`;
      cards.forEach((c, i) => { const d = Math.max(-1.3, Math.min(1.3, (centers[i] - x - vw / 2) / (vw / 2))); c.style.transform = `translateZ(${(-d * d * 130).toFixed(1)}px) rotateY(${(d * 22).toFixed(2)}deg)`; });
    };
    const on = () => { raf ||= requestAnimationFrame(paint); };
    const reset = () => { tr.style.transform = ""; measure(); if (!mq.matches) cards.forEach((c) => (c.style.transform = "")); };
    const ro = new ResizeObserver(reset); ro.observe(tr.parentElement!); addEventListener("scroll", on, { passive: true }); mq.addEventListener("change", reset);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); removeEventListener("scroll", on); mq.removeEventListener("change", reset); };
  }, []);
  return (
    <section id="experiences" ref={root} className="exp" tabIndex={-1} aria-labelledby="exp-h">
      <div className="fit exp-view">
        <div className="exp-head">
          <h2 id="exp-h">Learn something Balinese</h2>
          <a className="text-link" href={`${SITE}/experiences/`} target="_blank" rel="noopener" aria-label="See all experiences">See all</a>
        </div>
        <div className="exp-window" role="region" aria-label="Experiences" tabIndex={0}>
          <ul ref={track}>
            {EXPERIENCES.map((e) => (
              <li key={e.img}>
                <Pic src={e.img} w={1200} h={800} sizes="(max-width: 1099px) 78vw, 36vw" alt={`${e.name} at Ayodya Resort Bali`} />
                <h3>{e.name}</h3><p>{e.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
