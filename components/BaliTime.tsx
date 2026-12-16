"use client";
import { useEffect, useState } from "react";

/* The time at the resort, so callers know whether it is a good moment to ring. */
export default function BaliTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Makassar", hour: "numeric", minute: "2-digit", hour12: true });
    const tick = () => setT(f.format(new Date())); tick();
    const i = setInterval(tick, 15000); return () => clearInterval(i);
  }, []);
  return <p className="bali-time">{t ? `${t} in Bali` : " "}</p>;
}
