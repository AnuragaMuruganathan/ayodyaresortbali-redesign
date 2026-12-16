"use client";
import { useMemo, useState } from "react";
import Pic from "./Pic";
import { OUTLETS, SITE } from "@/lib/content";

const MIN = 7, MAX = 26;
const fmt = (h: number) => { const x = h % 24; const n = Math.floor(x) % 12 || 12; const m = x % 1 ? ":30" : ""; return `${n}${m} ${x >= 12 ? "pm" : "am"}`; };
const pct = (h: number) => ((h - MIN) / (MAX - MIN)) * 100;
const isOpen = (o: (typeof OUTLETS)[number], t: number) => o.hours.some(([a, b]) => t >= a && t < b);
/* morning lagoon, midday, sunset, night: every stop keeps white text above 4.5:1 */
const SKY: [number, number[]][] = [[7, [31, 92, 104]], [12, [16, 98, 112]], [17, [152, 66, 38]], [18.5, [120, 38, 50]], [20, [42, 32, 74]], [26, [17, 22, 48]]];
const sky = (t: number) => {
  const i = Math.max(0, SKY.findIndex(([h], k) => t <= (SKY[k + 1]?.[0] ?? 99) && t >= h)); const [a, ca] = SKY[i], [b, cb] = SKY[Math.min(i + 1, SKY.length - 1)];
  const k = b === a ? 0 : (t - a) / (b - a); return `rgb(${ca.map((c, j) => Math.round(c + (cb[j] - c) * k)).join(" ")})`;
};

export default function Dining() {
  const [t, setT] = useState(19);
  const [sel, setSel] = useState(7);
  const count = useMemo(() => OUTLETS.filter((o) => isOpen(o, t)).length, [t]);
  const change = (v: number) => {
    setT(v);
    if (!isOpen(OUTLETS[sel], v)) { const i = OUTLETS.findIndex((o) => isOpen(o, v)); if (i >= 0) setSel(i); }
  };
  const o = OUTLETS[sel];
  return (
    <section id="dining" className="dining" style={{ backgroundColor: sky(t) }} tabIndex={-1} aria-labelledby="dining-h">
      <div className="fit dining-view">
        <div className="dining-head">
          <h2 id="dining-h">What’s open at {fmt(t)}</h2>
          <p aria-live="polite">{count} of {OUTLETS.length} places</p>
        </div>
        <figure className="dining-photo">
          <div data-meru>
            {OUTLETS.map((x, i) => <div key={x.img} className={`shot fade ${i === sel ? "cur" : ""}`} aria-hidden={i !== sel}><Pic src={x.img} w={1400} h={933} sizes="(max-width: 1099px) 100vw, 40vw" alt={`${x.name}, ${x.kind}`} /></div>)}
          </div>
          <figcaption><span>{o.kind}</span><a className="text-link" href={SITE + o.href} target="_blank" rel="noopener" aria-label={`Reserve at ${o.name}`}>Reserve</a></figcaption>
        </figure>
        <div className="hours">
          <ul>
            {OUTLETS.map((x, i) => (
              <li key={x.name} className={`${isOpen(x, t) ? "open" : ""} ${i === sel ? "on" : ""}`}>
                <button type="button" aria-pressed={i === sel} onClick={() => setSel(i)}>
                  <span className="nm">{x.name}</span>
                  <span className="hr">{x.open ? `From ${fmt(x.hours[0][0])}` : `${fmt(x.hours[0][0])} – ${fmt(x.hours[x.hours.length - 1][1])}`}</span>
                  <span className="bars" aria-hidden="true">{x.hours.map(([a, b]) => <i key={a} className={x.open ? "soft" : ""} style={{ left: `${pct(a)}%`, width: `${pct(b) - pct(a)}%` }} />)}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="clock">
            <label htmlFor="hour">Time of day</label>
            <input id="hour" type="range" min={MIN} max={MAX - .5} step={.5} value={t} aria-valuetext={fmt(t)} onChange={(e) => change(+e.target.value)} />
            <div className="ticks" aria-hidden="true">{[7, 12, 17, 22].map((h) => <span key={h} style={{ left: `${pct(h)}%` }}>{fmt(h)}</span>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
