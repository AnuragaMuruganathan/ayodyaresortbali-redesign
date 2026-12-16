"use client";
import { useState } from "react";
import Pic from "./Pic";
import { BOOK, ROOMS, SITE } from "@/lib/content";

export default function Rooms() {
  const [[cur, prev], set] = useState<[number, number]>([2, -1]);
  const pick = (i: number) => i !== cur && set([i, cur]);
  return (
    <section id="rooms" className="rooms" tabIndex={-1} aria-labelledby="rooms-h">
      <div className="fit rooms-view">
        <div className="rooms-stage" data-meru>
          {ROOMS.map((r, i) => (
            <div key={r.name} className={`shot ${i === cur ? "cur" : i === prev ? "prev" : ""} ${prev >= 0 ? "anim" : ""}`} aria-hidden={i !== cur}>
              <Pic src={r.img} alt={`${r.name} room at Ayodya Resort Bali`} />
            </div>
          ))}
        </div>
        <div className="rooms-text">
          <h2 id="rooms-h">Rooms among the gardens</h2>
          <ul>
            {ROOMS.map((r, i) => (
              <li key={r.name} className={i === cur ? "on" : ""}>
                <h3>
                  <button type="button" aria-expanded={i === cur} aria-controls={`room-${i}`} onClick={() => pick(i)} onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}>
                    {r.name}<span>{r.size.replace(" per room", "")}</span>
                  </button>
                </h3>
                <div className="fold" id={`room-${i}`} inert={i !== cur}>
                  <div>
                    <p>{r.text}</p>
                    <dl>
                      <div><dt>Beds</dt><dd>{r.bed}</dd></div>
                      <div><dt>View</dt><dd>{r.view}</dd></div>
                    </dl>
                    <p className="links"><a className="btn btn-maroon" href={BOOK} target="_blank" rel="noopener">Book room</a><a className="text-link" href={SITE + r.href} target="_blank" rel="noopener" aria-label={`Details: ${r.name} room`}>Details</a></p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
