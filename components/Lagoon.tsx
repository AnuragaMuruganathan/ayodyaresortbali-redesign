"use client";
import { useEffect, useRef } from "react";

const frag = /* glsl */ `
precision highp float;
uniform sampler2D uT; uniform vec2 uRes; uniform float uTime; uniform vec4 uDrops[8];
varying vec2 vUv;
const float IMG = 1.5;
vec2 cover(vec2 uv){
  float a = uRes.x / uRes.y; vec2 s = a > IMG ? vec2(1., IMG / a) : vec2(a / IMG, 1.);
  vec2 f = vec2(.56, .47);
  return vec2(f.x * (1. - s.x) + uv.x * s.x, f.y * (1. - s.y) + uv.y * s.y);
}
float ell(vec2 p, vec2 c, vec2 r){ return smoothstep(.75, 1.25, length((p - c) / r)); }
void main(){
  vec2 p = cover(vec2(vUv.x, 1. - vUv.y));           // y down, 0..1 in the photograph
  float d = max(p.y - .545, 0.);                     // distance from the far bank
  float water = smoothstep(.012, .07, d);
  water *= ell(p, vec2(.568, .598), vec2(.062, .034));          // palm island
  water *= ell(p, vec2(.975, .90), vec2(.085, .15));            // bougainvillea in the foreground
  float per = 1. / (d * 5. + .12);                   // perspective compression of the waves
  vec2 w = vec2(p.x * 22., p.y * 70.) * mix(1., per, .35);
  float t = uTime;
  vec2 g = vec2(
    sin(w.y * 1.7 + t * .9 + sin(w.x * .7 + t * .4) * 1.6) + .5 * sin(w.y * 3.9 - t * 1.4 + w.x * 1.3),
    cos(w.y * 1.3 - t * .7 + cos(w.x * .9 - t * .3) * 1.4) + .5 * cos(w.y * 4.3 + t * 1.2 - w.x)
  ) * .0011;
  float spec = 0.;
  for(int i = 0; i < 8; i++){
    float age = t - uDrops[i].z; if(age < 0. || age > 5.) continue;
    vec2 q = p - uDrops[i].xy; q.y *= 2.6; float r = length(q) + 1e-4;
    float front = age * .085;
    float ring = exp(-pow((r - front) / (.018 + age * .008), 2.)) * exp(-age * .9);
    float wv = cos((r - front) * 210.) * ring * uDrops[i].w;
    g += (q / r) * wv * vec2(.008, .012); spec += wv;
  }
  vec3 c = texture2D(uT, vec2(p.x, 1. - p.y) + vec2(g.x, g.y * 1.6) * water * (.5 + d * 2.2)).rgb;
  c += vec3(.55, .66, .85) * max(spec, 0.) * .22 * water;
  gl_FragColor = vec4(c, 1.);
}`;

/* The resort's own lagoon photograph with moving water. The picture underneath stays as the fallback. */
export default function Lagoon() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dead = false, stop = () => {};
    const start = async () => {
      const T = await import("three");
      if (dead) return;
      let r: InstanceType<typeof T.WebGLRenderer>;
      try { r = new T.WebGLRenderer({ antialias: false, powerPreference: "high-performance" }); } catch { return; }
      r.outputColorSpace = T.LinearSRGBColorSpace;
      const img = el.querySelector("img")!;
      const tex = await new T.TextureLoader().loadAsync(img.currentSrc || img.src);
      if (dead) { r.dispose(); return; }
      tex.generateMipmaps = false; tex.minFilter = T.LinearFilter;
      const drops = Array.from({ length: 8 }, () => new T.Vector4(0, 0, -99, 0));
      const u = { uT: { value: tex }, uRes: { value: new T.Vector2(1, 1) }, uTime: { value: 0 }, uDrops: { value: drops } };
      const geo = new T.PlaneGeometry(2, 2);
      const mat = new T.ShaderMaterial({ uniforms: u, fragmentShader: frag, depthTest: false, vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}" });
      const scene = new T.Scene(); const cam = new T.Camera(); const quad = new T.Mesh(geo, mat); quad.frustumCulled = false; scene.add(quad);
      const size = () => {
        r.setPixelRatio(Math.min(devicePixelRatio, 1.5));
        r.setSize(el.clientWidth, el.clientHeight, false);
        u.uRes.value.set(el.clientWidth, el.clientHeight);
      };
      const ro = new ResizeObserver(size); ro.observe(el); size();
      let n = 0, last = 0, lx = 0, ly = 0;
      const drop = (cx: number, cy: number, s: number) => {
        const b = el.getBoundingClientRect(); const a = b.width / b.height;
        const sx = a > 1.5 ? 1 : a / 1.5, sy = a > 1.5 ? 1.5 / a : 1;
        const x = .56 * (1 - sx) + ((cx - b.left) / b.width) * sx, y = .47 * (1 - sy) + ((cy - b.top) / b.height) * sy;
        if (y > .57) drops[n++ % 8].set(x, y, u.uTime.value, s);
      };
      const move = (e: PointerEvent) => {
        if (u.uTime.value - last < .22 || Math.hypot(e.clientX - lx, e.clientY - ly) < 24) return;
        last = u.uTime.value; lx = e.clientX; ly = e.clientY; drop(lx, ly, .7);
      };
      const down = (e: PointerEvent) => drop(e.clientX, e.clientY, 1.3);
      el.addEventListener("pointermove", move, { passive: true }); el.addEventListener("pointerdown", down);
      el.prepend(r.domElement); r.domElement.setAttribute("aria-hidden", "true");
      let t0 = performance.now();
      const loop = (now: number) => { u.uTime.value += Math.min((now - t0) / 1000, .05); t0 = now; r.render(scene, cam); };
      const io = new IntersectionObserver(([e]) => { t0 = performance.now(); r.setAnimationLoop(e.isIntersecting ? loop : null); });
      io.observe(el); requestAnimationFrame(() => el.classList.add("live"));
      const seed = setTimeout(() => { drops[n++ % 8].set(.42, .78, u.uTime.value, 1.2); }, 900);
      stop = () => { clearTimeout(seed); io.disconnect(); ro.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", down); r.setAnimationLoop(null); geo.dispose(); mat.dispose(); tex.dispose(); r.dispose(); r.domElement.remove(); el.classList.remove("live"); };
    };
    const idle = setTimeout(() => { start().catch(() => {}); }, 350);
    return () => { dead = true; clearTimeout(idle); stop(); };
  }, []);

  return (
    <div className="lagoon" ref={host}>
      <img src="/img/lagoon.webp" srcSet="/img/lagoon-sm.webp 760w, /img/lagoon.webp 1920w" sizes="(max-width: 760px) 150vw, 100vw" width={1920} height={1280} fetchPriority="high"
        alt="Ayodya Resort Bali at dusk, its terracotta roofs, palms and stone tower reflected in the lagoon" />
    </div>
  );
}
