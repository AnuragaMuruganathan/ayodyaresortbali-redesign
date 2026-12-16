"use client";
import { useState } from "react";
import Pic from "./Pic";
import { WATER } from "@/lib/content";

export default function Pools() {
  const [cur, set] = useState(0);
  return (
    <section id="pools" className="pools" tabIndex={-1} aria-labelledby="pools-h">
      <div className="fit pools-view">
        <h2 id="pools-h">Two pools and the ocean</h2>
        <ul data-cur={cur}>
          {WATER.map((w, i) => (
            <li key={w.img} className={i === cur ? "on" : ""}>
              <button type="button" aria-pressed={i === cur} onClick={() => set(i)} onPointerEnter={(e) => e.pointerType === "mouse" && set(i)}>
                <span className="pane"><Pic src={w.img} alt="" w={1573} h={982} pos={w.pos} /></span>
                <span className="cap"><strong>{w.name}</strong><span>{w.text}</span></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
