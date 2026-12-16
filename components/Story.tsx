"use client";
import { useEffect, useRef, useState } from "react";
import { RELIEFS } from "@/lib/content";

/* uNA / uNB pack the carving: RG = surface normal, B = height (see README). */
const common = /* glsl */ `
uniform sampler2D uNA, uNB; uniform float uMix;
/* The old scene sinks back into the slab and the next rises out of it, highest carving last. */
float mixAt(float a){ return smoothstep(0., 1., clamp(uMix * 1.7 - a * .7, 0., 1.)); }
float dip(){ return 1. - .6 * sin(uMix * 3.14159); }
float H(vec2 uv){ float a = texture2D(uNA, uv).b; return mix(a, texture2D(uNB, uv).b, mixAt(a)) * dip(); }
`;
const vert = common + /* glsl */ `
varying vec2 vUv; varying vec3 vP;
void main(){ vUv = uv; vec3 p = position; p.z += H(uv) * .55; vP = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`;
const frag = "precision highp float;\n" + common + /* glsl */ `
uniform sampler2D uTA, uTB; uniform vec3 uL; uniform float uFlick; uniform vec3 uCam;
varying vec2 vUv; varying vec3 vP;
void main(){
  vec4 a = texture2D(uNA, vUv), b = texture2D(uNB, vUv); float m = mixAt(a.b);
  vec3 ph = mix(texture2D(uTA, vUv).rgb, texture2D(uTB, vUv).rgb, m);
  vec4 n = mix(a, b, m); float h = n.b * dip();
  vec2 nxy = (n.rg * 2. - 1.) * dip();
  vec3 N = normalize(vec3(nxy * 1.15, sqrt(max(1. - dot(nxy, nxy), .02))));
  vec3 toL = uL - vP; float dist = length(toL); vec3 L = toL / dist;
  /* walk the height field towards the flame so the carving casts real shadows on itself */
  float sh = 1.; vec2 dir = L.xy / max(L.z, .22) * vec2(1. / 16., 1. / 9.) * .55;
  for(int i = 1; i <= 16; i++){
    float f = float(i) / 16.; float ray = h + f * (1. - h) + .015;
    sh = min(sh, 1. - smoothstep(0., .2, H(vUv + dir * f * (1. - h)) - ray));
  }
  vec3 stone = pow(ph, vec3(2.9)) * vec3(1., .965, .91);            // the photograph keeps every chisel mark
  float dif = max(dot(N, L), 0.); dif = pow(dif, 1.25) * mix(.3, 1., sh);
  float att = uFlick * 15. / (dist * dist + 5.);
  vec3 V = normalize(uCam - vP); float sp = pow(max(dot(N, normalize(L + V)), 0.), 34.) * .10 * sh;
  float ao = mix(.45, 1., smoothstep(.05, .65, h));
  vec3 c = stone * ao * (vec3(.085, .062, .085) + vec3(1., .70, .42) * dif * att * 1.35) + vec3(1., .78, .5) * sp * att;
  c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14);       // filmic curve
  c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
  vec2 q = min(vUv, 1. - vUv); float edge = smoothstep(0., .05, q.x) * smoothstep(0., .08, q.y);
  gl_FragColor = vec4(mix(vec3(.133, .031, .063), c, edge), 1.);
}`;

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = host.current!, sec = root.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = RELIEFS.length;
    const progress = () => {
      const b = sec.getBoundingClientRect(); const view = (sec.firstElementChild as HTMLElement).offsetHeight;
      const top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar")) || 0;
      return Math.min(1, Math.max(0, (top - b.top) / Math.max(1, b.height - view))) * (N - 1);
    };
    const onScroll = () => setStep(Math.round(progress()));
    addEventListener("scroll", onScroll, { passive: true }); onScroll();

    let dead = false, stop = () => {};
    const start = async () => {
      const T = await import("three");
      if (dead) return;
      let r: InstanceType<typeof T.WebGLRenderer>;
      try { r = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" }); } catch { return; }
      r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(0x220810, 1);
      const small = innerWidth < 800; const L = new T.TextureLoader();
      const cache: Record<number, Promise<[any, any]>> = {};
      const get = (i: number) => (cache[i] ??= Promise.all([
        L.loadAsync(`/relief/${RELIEFS[i].id}${small ? "-sm" : ""}.webp`), L.loadAsync(`/relief/${RELIEFS[i].id}-n${small ? "-sm" : ""}.jpg`),
      ]).then((p) => { p.forEach((t) => { t.anisotropy = 4; }); return p as [any, any]; }));
      const first = Math.floor(progress()); const a = await get(first);
      if (dead) { r.dispose(); return; }
      const u = {
        uTA: { value: a[0] }, uNA: { value: a[1] }, uTB: { value: a[0] }, uNB: { value: a[1] }, uMix: { value: 0 },
        uL: { value: new T.Vector3(-3, 2, 2.4) }, uFlick: { value: 1 }, uCam: { value: new T.Vector3() },
      };
      const geo = new T.PlaneGeometry(16, 9, small ? 160 : 320, small ? 90 : 180);
      const mat = new T.ShaderMaterial({ uniforms: u, vertexShader: vert, fragmentShader: frag });
      const mesh = new T.Mesh(geo, mat); const scene = new T.Scene(); scene.add(mesh);
      const cam = new T.PerspectiveCamera(32, 1, .1, 60);
      let base = 14;
      const size = () => {
        const w = el.clientWidth, h = el.clientHeight; r.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.6)); r.setSize(w, h, false);
        cam.aspect = w / h; const t = Math.tan((32 * Math.PI) / 360);
        base = Math.min(8.5 / (2 * t), 15.2 / (2 * t * cam.aspect)); cam.updateProjectionMatrix(); // cover the frame with stone
      };
      const ro = new ResizeObserver(() => { size(); if (reduced) draw(performance.now()); }); ro.observe(el); size();
      const m = { x: 0, y: 0, on: 0 }, s = { x: -.3, y: .2, f: progress() };
      const move = (e: PointerEvent) => { const b = el.getBoundingClientRect(); m.x = ((e.clientX - b.left) / b.width) * 2 - 1; m.y = 1 - ((e.clientY - b.top) / b.height) * 2; m.on = 1; };
      const leave = () => { m.on = 0; };
      el.addEventListener("pointermove", move, { passive: true }); el.addEventListener("pointerleave", leave);
      let cur = -1, last = performance.now();
      const draw = (now: number) => {
        const dt = Math.min((now - last) / 1000, .05); last = now; const t = now / 1000;
        const k = reduced ? 1 : 1 - Math.exp(-dt * 7); s.f += (progress() - s.f) * k;
        const i = Math.min(N - 2, Math.floor(s.f)), fr = s.f - i;
        if (i !== cur) { cur = i; Promise.all([get(i), get(i + 1)]).then(([A, B]) => { if (cur !== i) return; u.uTA.value = A[0]; u.uNA.value = A[1]; u.uTB.value = B[0]; u.uNB.value = B[1]; }); }
        u.uMix.value = Math.min(1, Math.max(0, (fr - .2) / .6));
        const hw = Math.min(8, base * Math.tan((32 * Math.PI) / 360) * cam.aspect);
        const gx = reduced ? -.35 : m.on ? m.x : Math.sin(t * .32) * .55, gy = reduced ? .35 : m.on ? m.y : .25 + Math.cos(t * .41) * .3;
        s.x += (gx - s.x) * (1 - Math.exp(-dt * 4)); s.y += (gy - s.y) * (1 - Math.exp(-dt * 4));
        if (reduced) { s.x = gx; s.y = gy; }
        u.uL.value.set(s.x * hw, s.y * 4.2, 2.3);
        u.uFlick.value = reduced ? 1 : 1 + .045 * Math.sin(t * 9.1) + .035 * Math.sin(t * 14.7 + 1.3) + .03 * Math.sin(t * 5.3);
        cam.position.set(s.x * 1.1, s.y * .55, base); cam.lookAt(s.x * .25, s.y * .1, 0); u.uCam.value.copy(cam.position);
        r.render(scene, cam);
      };
      el.prepend(r.domElement); r.domElement.setAttribute("aria-hidden", "true");
      const redraw = () => { draw(performance.now()); setTimeout(() => draw(performance.now()), 400); };
      const io = new IntersectionObserver(([e]) => { last = performance.now(); if (reduced) redraw(); else r.setAnimationLoop(e.isIntersecting ? draw : null); });
      io.observe(el); if (reduced) addEventListener("scroll", redraw, { passive: true });
      requestAnimationFrame(() => el.classList.add("live"));
      stop = () => { io.disconnect(); ro.disconnect(); removeEventListener("scroll", redraw); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); r.setAnimationLoop(null); geo.dispose(); mat.dispose(); Object.values(cache).forEach((p) => p.then((x) => x.forEach((q) => q.dispose()))); r.dispose(); r.domElement.remove(); el.classList.remove("live"); };
    };
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); start().catch(() => {}); } }, { rootMargin: "80% 0px" });
    near.observe(sec);
    return () => { dead = true; near.disconnect(); removeEventListener("scroll", onScroll); stop(); };
  }, []);

  return (
    <section id="story" ref={root} className="story" data-steps={RELIEFS.length} tabIndex={-1} aria-labelledby="story-h">
      <div className="fit story-view">
        <div className="relief" ref={host}>
          <img src="/relief/deer-sm.webp" alt="Carved stone relief of the Ramayana at Ayodya Resort Bali" width={900} height={506} loading="lazy" decoding="async" />
        </div>
        <div className="story-text">
          <h2 id="story-h">The Ramayana, carved in stone</h2>
          <p className="lead">Five reliefs, one love story.</p>
          <ol>
            {RELIEFS.map((x, i) => (
              <li key={x.id} className={i === step ? "on" : ""}>
                <h3>{x.title}</h3>
                <div className="fold"><p>{x.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
