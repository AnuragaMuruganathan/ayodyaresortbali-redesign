"use client";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/content";

export default function Rail() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -49% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
    };
    const mq = matchMedia("(min-width: 1100px)");
    const close = () => setOpen(false);
    addEventListener("keydown", key);
    mq.addEventListener("change", close);
    return () => { removeEventListener("keydown", key); mq.removeEventListener("change", close); };
  }, [open]);

  return (
    <header className="rail">
      <a href="#home" className="rail-logo" aria-label="Ayodya Resort Bali, back to top" onClick={() => setOpen(false)}>
        <img src="/logo.png" alt="Ayodya Resort Bali" width={400} height={352} />
      </a>
      <button ref={btn} type="button" className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((o) => !o)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-nav" className={open ? "is-open" : ""} aria-label="Main">
        <ul>
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
        <a href="#visit" className="btn btn-maroon" onClick={() => setOpen(false)}>Book a stay</a>
      </nav>
    </header>
  );
}
