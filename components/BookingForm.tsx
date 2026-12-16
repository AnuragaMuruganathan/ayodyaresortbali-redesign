"use client";
import { useEffect, useId, useState } from "react";
import { iso, plus } from "@/lib/dates";
import { moon } from "@/lib/moon";
import Nights from "./Nights";

/* The booking engine expects dd-mm-yyyy, the native picker gives yyyy-mm-dd. */
const dmy = (s: string) => s.split("-").reverse().join("-");
const part = (s: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...o }).format(new Date(`${s}T00:00:00Z`));

/* "2 nights, 17 to 19 December", and the full moon when the stay includes one. */
function summary(from: string, to: string) {
  const n = Math.round((Date.parse(to) - Date.parse(from)) / 864e5);
  const same = from.slice(0, 7) === to.slice(0, 7);
  let full = "";
  for (let i = 0; i < Math.min(n, 60) && !full; i++) if (moon(plus(from, i)).event === "Full moon") full = plus(from, i);
  return {
    title: `${n} ${n === 1 ? "night" : "nights"}, ${part(from, same ? { day: "numeric" } : { day: "numeric", month: "short" })} to ${part(to, { day: "numeric", month: same ? "long" : "short" })}`,
    full: full && `Full moon on ${part(full, { day: "numeric", month: "long" })}`,
  };
}

/* Posts to the resort's live booking engine with the same field names as the original site. */
export default function BookingForm({ nights = false }: { nights?: boolean }) {
  const id = useId();
  const [today, setToday] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t = iso(new Date());
    setToday(t); setFrom(plus(t, 1)); setTo(plus(t, 3));
  }, []);

  const s = nights && from && to > from ? summary(from, to) : null;
  return (
    <form action="https://booking.ayodyaresortbali.com/api/rates" method="post" target="_blank" rel="noopener" aria-label="Check availability">
      <input type="hidden" name="BookingForm[hotel]" value="AYDY" />
      <input type="hidden" name="BookingForm[checkin]" value={dmy(from)} />
      <input type="hidden" name="BookingForm[checkout]" value={dmy(to)} />
      {nights && (today
        ? <Nights today={today} from={from} to={to} onPick={(a, b) => { setFrom(a); setTo(b); }} leaving={leaving} onStep={setLeaving} />
        : <div className="nights" />)}
      <div className={nights ? "book-row" : undefined}>
        {nights && (
          <div className="sum" aria-live="polite">
            <strong>{s?.title ?? " "}</strong>
            <span>{leaving ? "Now pick the day you leave" : s?.full || "Pick a moon to change dates"}</span>
          </div>
        )}
        <div className="book">
          <div className="field">
            <label htmlFor={`${id}a`}>Check in</label>
            <input id={`${id}a`} type="date" required autoComplete="off" min={today} value={from}
              onChange={(e) => { const v = e.target.value; setLeaving(false); setFrom(v); if (v && (!to || to <= v)) setTo(plus(v, 1)); }} />
          </div>
          <div className="field">
            <label htmlFor={`${id}b`}>Check out</label>
            <input id={`${id}b`} type="date" required autoComplete="off" min={from ? plus(from, 1) : today} value={to} onChange={(e) => { setLeaving(false); setTo(e.target.value); }} />
          </div>
          <div className="field promo">
            <label htmlFor={`${id}c`}>Promo code</label>
            <input id={`${id}c`} type="text" name="BookingForm[offer_code]" autoComplete="off" spellCheck={false} placeholder="Optional" />
          </div>
          <button className="btn btn-gold" type="submit">Check availability</button>
        </div>
      </div>
    </form>
  );
}
