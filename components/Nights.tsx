"use client";
import { memo, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { FRAMES, moon } from "@/lib/moon";
import { plus } from "@/lib/dates";

const SPAN = 365;
const fmt = (o: Intl.DateTimeFormatOptions) => { const f = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...o }); return (d: string) => f.format(new Date(`${d}T00:00:00Z`)); };
const weekday = fmt({ weekday: "short" }), month = fmt({ month: "long", year: "numeric" }), full = fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" });

type Night = { d: string; i: number; n: number; wd: string; label: string; event: string; style: CSSProperties };

const Cell = memo(function Cell({ t, role, tab }: { t: Night; role: string; tab: boolean }) {
  return (
    <button type="button" data-i={t.i} tabIndex={tab ? 0 : -1} className={role || undefined} aria-pressed={!!role}
      aria-label={`${t.label}${t.event ? `, ${t.event.toLowerCase()}` : ""}${role === "in" ? ", check in" : role === "out" ? ", check out" : ""}`}>
      <span className="moon" style={t.style}>{t.event && <em>{t.event}</em>}</span>
      <b>{t.n}</b><small>{t.wd}</small>
    </button>
  );
});

/* A year of nights under the moon. Pick the first night, then the morning of departure. */
export default function Nights({ today, from, to, leaving, onPick, onStep }: {
  today: string; from: string; to: string; leaving: boolean; onPick: (from: string, to: string) => void; onStep: (leaving: boolean) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(1);
  const months = useMemo(() => {
    const out: { name: string; nights: Night[] }[] = [];
    for (let i = 0; i < SPAN; i++) {
      const d = plus(today, i), m = moon(d), name = month(d);
      if (out.at(-1)?.name !== name) out.push({ name, nights: [] });
      out.at(-1)!.nights.push({ d, i, n: +d.slice(8), wd: weekday(d), label: full(d), event: m.event, style: { "--f": m.frame / (FRAMES - 1), "--y": +m.lit.toFixed(3) } as CSSProperties });
    }
    return out;
  }, [today]);
  const index = (d: string) => (d ? Math.round((Date.parse(d) - Date.parse(today)) / 864e5) : -1);
  const a = index(from), b = index(to);

  /* Keep the chosen nights in view when they change from the date fields. */
  useEffect(() => {
    const el = box.current!, c = el.querySelector<HTMLElement>(`[data-i="${a}"]`); if (!c) return;
    const x = c.offsetLeft, w = c.offsetWidth;
    if (x < el.scrollLeft || x + w * 2 > el.scrollLeft + el.clientWidth) el.scrollTo({ left: x - w * 1.5, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [a]);

  /* Mouse users can drag the strip. Touch and trackpads scroll it natively. */
  useEffect(() => {
    const el = box.current!; let x0 = 0, s0 = 0, v = 0, lx = 0, down = false, dragged = false, raf = 0;
    const start = (e: PointerEvent) => { if (e.pointerType !== "mouse" || e.button) return; cancelAnimationFrame(raf); down = true; dragged = false; x0 = lx = e.clientX; s0 = el.scrollLeft; v = 0; };
    const move = (e: PointerEvent) => {
      if (!down) return;
      if (!dragged && Math.abs(e.clientX - x0) < 5) return;
      dragged = true; el.classList.add("drag"); v = v * .6 + (lx - e.clientX) * .4; lx = e.clientX; el.scrollLeft = s0 + x0 - e.clientX;
    };
    const glide = () => { v *= .94; el.scrollLeft += v; if (Math.abs(v) > .6) raf = requestAnimationFrame(glide); };
    const end = () => { if (!down) return; down = false; el.classList.remove("drag"); if (dragged && !matchMedia("(prefers-reduced-motion: reduce)").matches) raf = requestAnimationFrame(glide); };
    const click = (e: MouseEvent) => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; } };
    const noDrag = (e: Event) => e.preventDefault();
    el.addEventListener("pointerdown", start); addEventListener("pointermove", move); addEventListener("pointerup", end); addEventListener("pointercancel", end);
    el.addEventListener("click", click, true); el.addEventListener("dragstart", noDrag);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointerdown", start); removeEventListener("pointermove", move); removeEventListener("pointerup", end); removeEventListener("pointercancel", end); el.removeEventListener("click", click, true); el.removeEventListener("dragstart", noDrag); };
  }, []);

  const pick = (i: number) => {
    setAt(i);
    const out = leaving && i > a;
    if (out) onPick(from, plus(today, i)); else onPick(plus(today, i), plus(today, i + 1));
    onStep(!out);
  };
  const key = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7, PageDown: 30, PageUp: -30, Home: -SPAN, End: SPAN }[e.key]; if (!step) return;
    e.preventDefault(); const i = Math.min(SPAN - 1, Math.max(0, at + step)); setAt(i);
    const c = box.current!.querySelector<HTMLElement>(`[data-i="${i}"]`)!; c.focus({ preventScroll: true });
    const el = box.current!, x = c.offsetLeft, w = c.offsetWidth;
    if (x < el.scrollLeft + w) el.scrollLeft = x - w; else if (x + w * 2 > el.scrollLeft + el.clientWidth) el.scrollLeft = x + w * 2 - el.clientWidth;
  };

  return (
    <div className="nights" ref={box} role="group" aria-label="Choose your nights" onKeyDown={key}
      onClick={(e) => { const c = (e.target as Element).closest<HTMLElement>("[data-i]"); if (c) pick(+c.dataset.i!); }}>
      <div className="nights-run">
        {a >= 0 && b > a && <i className="stay" style={{ "--a": a, "--n": Math.min(b, SPAN - 1) - a } as CSSProperties} />}
        {months.map((m) => (
          <div className="month" key={m.name}>
            <p>{m.name}</p>
            <div>{m.nights.map((t) => <Cell key={t.d} t={t} tab={t.i === at} role={t.i === a ? "in" : t.i === b ? "out" : t.i > a && t.i < b ? "mid" : ""} />)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
