"use client";

import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domMax,
  m,
} from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Compass,
  Hammer,
  Headphones,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { HERO_TRUST_POINTS, SITE_CONFIG } from "@/data/sbmData";

// =============================================================================
// KONFIGURASI FORGE HERO (ADAPTASI 100% PRD SBM KONTRAKTOR, BERSIH & RINGKAS)
// =============================================================================

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// Warna resmi SBM Kontraktor untuk WebGL2 window-light (#0B0F19 base + cahaya arsitektur halus)
const SHADER_CONFIG = {
  base: [0.043, 0.059, 0.098] as [number, number, number], // #0B0F19
  light: [1.0, 0.85, 0.82] as [number, number, number],
  intensity: 0.16,
  dust: 0.48,
  grain: 0.022,
  cursor: 0.32,
  speed: 1,
  resolution: 0.75,
  beamDuration: 1.5,
};

const LAMP_REST = { x: 24, y: 14 };
const RULER_MARKS = Array.from({ length: 11 }, (_, index) => index * 10);

type SbmProjectTabId = "desain" | "bangun" | "renovasi";

interface SbmProjectTab {
  id: SbmProjectTabId;
  label: string;
  icon: LucideIcon;
  /** Tiga baris headline (baris terakhir berwarna Merah SBM #E11D2E) */
  title: [string, string, string];
  boardImage: string;
  boardAlt: string;
}

const PROJECT_TABS: SbmProjectTab[] = [
  {
    id: "desain",
    label: "Desain",
    icon: Compass,
    title: ["Desain", "Arsitektur", "Siap Bangun."],
    boardImage: "/images/desain-sbm.jpg",
    boardAlt: "Visualisasi desain 3D rumah modern 2 lantai oleh SBM Kontraktor",
  },
  {
    id: "bangun",
    label: "Bangun Baru",
    icon: Building2,
    title: ["Wujudkan", "Rumah Impian", "Sesuai Budget."],
    boardImage: SITE_CONFIG.heroImage,
    boardAlt: SITE_CONFIG.heroImageAlt,
  },
  {
    id: "renovasi",
    label: "Renovasi",
    icon: Hammer,
    title: ["Renovasi", "Lebih Lega", "Tanpa Drama."],
    boardImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    boardAlt: "Hasil renovasi rumah modern lega dan terang di Malang",
  },
];

// =============================================================================
// UTILITAS MEDIA QUERY AMAN SSR
// =============================================================================

function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

// =============================================================================
// WEBGL2 WINDOW-LIGHT BACKDROP (WORKSHOP LIGHT, TEMA SBM #0B0F19)
// =============================================================================

const VERTEX_SHADER = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uBase;
uniform vec3 uLight;
uniform float uIntensity;
uniform float uDust;
uniform float uGrain;
uniform float uCursor;
uniform float uReveal;

out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / uRes;
  float unit = min(uRes.x, uRes.y);
  vec2 p = frag / unit;
  vec2 size = uRes / unit;
  vec2 mouse = uMouse * size;
  float t = uTime;

  float sway = sin(t * 0.07) * 0.035 + (uMouse.x - 0.5) * 0.08 * uCursor;
  vec2 dir = normalize(vec2(0.62 + sway, -1.0));
  vec2 origin = vec2(size.x * 0.08, size.y + 0.32);
  vec2 d = p - origin;
  float along = dot(d, dir);
  float across = dot(d, vec2(-dir.y, dir.x));
  float width = 0.2 + along * 0.24;
  float open = smoothstep(0.0, 1.0, uReveal);
  float reach = width * mix(0.06, 1.0, open);
  float shape = smoothstep(reach, reach * 0.3, abs(across)) * smoothstep(0.0, 0.35, along) * exp(-along * 0.5) * open;

  float a = across / width;
  shape *= 1.0 - 0.5 * smoothstep(0.07, 0.0, abs(a));
  shape *= 1.0 - 0.35 * smoothstep(0.05, 0.0, abs(along - 0.85));

  float beam = 0.0;
  float dust = 0.0;

  if (shape > 0.001) {
    float haze = fbm(p * vec2(2.2, 3.0) + vec2(t * 0.03, -t * 0.045));
    float shafts = noise(vec2(across * 13.0, t * 0.12));
    beam = shape * (0.5 + 0.9 * haze) * (0.72 + 0.5 * shafts);

    for (int l = 0; l < 2; l++) {
      float fl = float(l);
      float scale = 22.0 + fl * 16.0;
      vec2 q = p * scale;
      q.y -= t * (0.35 + fl * 0.2);
      q.x += sin(t * 0.25 + fl * 2.0 + q.y * 0.08) * 0.6;
      vec2 id = floor(q);
      vec2 f = fract(q) - 0.5;
      float h = hash(id + fl * 13.1);
      vec2 offset = vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5;
      float r = length(f - offset * 0.7);
      float twinkle = 0.55 + 0.45 * sin(t * (0.8 + h * 2.0) + h * 30.0);
      dust += step(0.86, h) * smoothstep(mix(0.05, 0.12, h), 0.0, r) * twinkle * (1.0 - fl * 0.35);
    }
    dust *= smoothstep(0.02, 0.35, shape);
  }

  vec2 m = p - mouse;
  float glow = exp(-dot(m, m) * 7.0) * uCursor;

  vec3 col = uBase + uLight * (beam * uIntensity + dust * uDust * 0.5 + glow * 0.045);
  col *= mix(0.76, 1.0, smoothstep(1.25, 0.35, length((uv - 0.5) * vec2(1.2, 1.0))));
  col += (hash(frag + fract(t * 7.3) * 91.0) - 0.5) * uGrain;

  fragColor = vec4(col, 1.0);
}`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

const WorkshopLight = memo(function WorkshopLight({
  reduceMotion,
  finePointer,
}: {
  reduceMotion: boolean;
  finePointer: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flagsRef = useRef({ reduceMotion, finePointer });
  const syncRef = useRef<() => void>(() => {});

  useEffect(() => {
    flagsRef.current = { reduceMotion, finePointer };
    syncRef.current();
  }, [reduceMotion, finePointer]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let teardown = () => {};

    const setup = () => {
      const gl = canvas.getContext("webgl2", {
        antialias: false,
        alpha: false,
        powerPreference: "low-power",
      });
      if (!gl) return () => {};

      const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      const program = gl.createProgram();
      const vao = gl.createVertexArray();

      if (!vertex || !fragment || !program) return () => {};

      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        return () => {};
      }

      gl.useProgram(program);
      gl.bindVertexArray(vao);

      const at = (name: string) => gl.getUniformLocation(program, name);
      const uRes = at("uRes");
      const uTime = at("uTime");
      const uMouse = at("uMouse");
      const uReveal = at("uReveal");
      const uCursor = at("uCursor");

      gl.uniform3fv(at("uBase"), SHADER_CONFIG.base);
      gl.uniform3fv(at("uLight"), SHADER_CONFIG.light);
      gl.uniform1f(at("uIntensity"), SHADER_CONFIG.intensity);
      gl.uniform1f(at("uDust"), SHADER_CONFIG.dust);
      gl.uniform1f(at("uGrain"), SHADER_CONFIG.grain);

      const target = { x: 0.3, y: 0.7 };
      const mouse = { ...target };
      const rect = { left: 0, top: 0, width: 1, height: 1 };
      let frame = 0;
      let visible = true;
      let last = performance.now();
      let time = 0;
      let stale = false;

      const resize = () => {
        const scale =
          Math.min(window.devicePixelRatio, 1.5) * SHADER_CONFIG.resolution;
        const width = Math.max(1, Math.round(canvas.clientWidth * scale));
        const height = Math.max(1, Math.round(canvas.clientHeight * scale));

        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
          gl.viewport(0, 0, width, height);
        }
        gl.uniform2f(uRes, width, height);
      };

      const measure = () => {
        const box = canvas.getBoundingClientRect();
        stale = false;
        rect.left = box.left;
        rect.top = box.top;
        rect.width = box.width || 1;
        rect.height = box.height || 1;
      };

      const markStale = () => {
        stale = true;
      };

      const draw = (now: number) => {
        const { reduceMotion: still, finePointer: fine } = flagsRef.current;

        time += Math.min(now - last, 50) * 0.001 * SHADER_CONFIG.speed;
        last = now;
        mouse.x += (target.x - mouse.x) * 0.04;
        mouse.y += (target.y - mouse.y) * 0.04;

        const opening = time / SHADER_CONFIG.beamDuration;
        gl.uniform1f(uTime, still ? 12 : time);
        gl.uniform1f(uReveal, still ? 1 : Math.min(1, opening));
        gl.uniform1f(uCursor, fine && !still ? SHADER_CONFIG.cursor : 0);
        gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      const loop = (now: number) => {
        draw(now);
        frame = window.requestAnimationFrame(loop);
      };

      const stop = () => {
        window.cancelAnimationFrame(frame);
        frame = 0;
      };

      const sync = () => {
        const { reduceMotion: still } = flagsRef.current;
        const run = !still && visible && !document.hidden;

        if (run && !frame) {
          last = performance.now();
          frame = window.requestAnimationFrame(loop);
        } else if (!run && frame) {
          stop();
        }

        if (!run) draw(performance.now());
      };

      const handlePointer = (event: PointerEvent) => {
        if (!flagsRef.current.finePointer || flagsRef.current.reduceMotion)
          return;
        if (stale) measure();
        target.x = (event.clientX - rect.left) / rect.width;
        target.y = 1 - (event.clientY - rect.top) / rect.height;
      };

      const resizeObserver = new ResizeObserver(() => {
        resize();
        measure();
        if (!frame) draw(performance.now());
      });

      const viewObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });

      resize();
      measure();
      draw(performance.now());
      canvas.dataset.ready = "true";
      syncRef.current = sync;
      sync();

      resizeObserver.observe(canvas);
      viewObserver.observe(canvas);
      document.addEventListener("visibilitychange", sync);
      window.addEventListener("scroll", markStale, { passive: true });
      window.addEventListener("pointermove", handlePointer, { passive: true });

      return () => {
        stop();
        syncRef.current = () => {};
        resizeObserver.disconnect();
        viewObserver.disconnect();
        document.removeEventListener("visibilitychange", sync);
        window.removeEventListener("scroll", markStale);
        window.removeEventListener("pointermove", handlePointer);
        gl.deleteVertexArray(vao);
        gl.deleteProgram(program);
        gl.deleteShader(vertex);
        gl.deleteShader(fragment);
      };
    };

    const handleLost = (event: Event) => {
      event.preventDefault();
      teardown();
      teardown = () => {};
    };

    const handleRestored = () => {
      teardown = setup();
    };

    teardown = setup();
    canvas.addEventListener("webglcontextlost", handleLost);
    canvas.addEventListener("webglcontextrestored", handleRestored);

    return () => {
      teardown();
      canvas.removeEventListener("webglcontextlost", handleLost);
      canvas.removeEventListener("webglcontextrestored", handleRestored);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="sbm-fg-light-fallback absolute inset-0" />
      <canvas
        ref={canvasRef}
        className="sbm-fg-light-canvas absolute inset-0 size-full"
      />
    </div>
  );
});

// =============================================================================
// SCOPED CSS FORGE (WARNA RESMI SBM #0B0F19 & #E11D2E)
// =============================================================================

const FORGE_STYLES = `
.sbm-fg-underline {
  position: relative;
}
.sbm-fg-underline::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 2px;
  height: 1.5px;
  background: #e11d2e;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.sbm-fg-underline:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

.sbm-fg-ember {
  text-shadow: 0 0 12px rgba(225, 29, 46, 0.65);
}

.sbm-fg-sheen::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, transparent 30%, rgba(255, 255, 255, 0.32) 50%, transparent 70%);
  transform: translateX(-125%);
  pointer-events: none;
}
.sbm-fg-sheen:hover::after {
  transform: translateX(125%);
  transition: transform 0.68s cubic-bezier(0.22, 1, 0.36, 1);
}

.sbm-fg-display {
  font-size: clamp(2.35rem, 1rem + 5.6vw, 4.35rem);
  font-weight: 800;
  line-height: 0.99;
  letter-spacing: -0.04em;
}
@media (min-width: 1024px) {
  .sbm-fg-display {
    font-size: clamp(46px, min(4.65vw, 7.6svh), 78px);
  }
}

.sbm-fg-mask {
  overflow: hidden;
  padding-bottom: 0.1em;
  margin-bottom: -0.1em;
}

.sbm-fg-letter {
  display: inline-block;
  transition:
    translate 0.65s cubic-bezier(0.34, 1.56, 0.64, 1),
    scale 0.65s cubic-bezier(0.34, 1.56, 0.64, 1),
    color 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  transform-origin: 50% 100%;
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .sbm-fg-letter:hover {
    translate: 0 0.06em;
    scale: 1.04 0.92;
    color: #e11d2e;
    transition: translate 0.07s ease-in, scale 0.07s ease-in, color 0.07s;
  }
}

.sbm-fg-light-fallback {
  background: linear-gradient(
    148deg,
    transparent 8%,
    rgba(255, 224, 218, 0.07) 22%,
    rgba(225, 29, 46, 0.045) 40%,
    transparent 58%
  );
}
.sbm-fg-light-canvas {
  opacity: 0;
  transition: opacity 1.1s cubic-bezier(0.22, 1, 0.36, 1);
}
.sbm-fg-light-canvas[data-ready="true"] {
  opacity: 1;
}

.sbm-fg-mat {
  background: #141925;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 40px 80px -40px rgba(0, 0, 0, 0.92);
}

.sbm-fg-ruler-x,
.sbm-fg-ruler-y {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 9px;
  color: rgba(245, 243, 239, 0.45);
}
.sbm-fg-ruler-x {
  background: repeating-linear-gradient(
      90deg,
      rgba(245, 243, 239, 0.28) 0 1px,
      transparent 1px 1%
    )
    bottom / 100% 5px no-repeat;
}
.sbm-fg-ruler-y {
  background: repeating-linear-gradient(
      180deg,
      rgba(245, 243, 239, 0.28) 0 1px,
      transparent 1px 1.5%
    )
    right / 5px 100% no-repeat;
}

.sbm-fg-lamp {
  background: radial-gradient(
    circle at calc(var(--lx, 24) * 1%) calc(var(--ly, 14) * 1%),
    rgba(255, 235, 228, 0.2) 0%,
    rgba(255, 225, 215, 0.06) 24%,
    transparent 52%
  );
  mix-blend-mode: soft-light;
}

.sbm-fg-sweep {
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 235, 230, 0.2) 50%,
    transparent
  );
  mix-blend-mode: screen;
}

@media (prefers-reduced-motion: reduce) {
  .sbm-fg-sheen::after {
    display: none;
  }
  .sbm-fg-underline::after {
    transition: none;
  }
}
`;

// =============================================================================
// SUB-KOMPONEN ROLLING HEADLINE (FORGE SIGNATURE)
// =============================================================================

const RollingLine = memo(function RollingLine({
  text,
  delay,
}: {
  text: string;
  delay: number;
}) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.span key={text} className="inline-block whitespace-nowrap">
        {text.split("").map((char, index) => (
          <m.span
            key={`${char}-${index}`}
            initial={{ y: "110%" }}
            animate={{
              y: "0%",
              transition: {
                delay: delay + index * 0.025,
                duration: 0.45,
                ease: EASE_OUT,
              },
            }}
            exit={{
              y: "-110%",
              transition: {
                delay: index * 0.015,
                duration: 0.22,
                ease: [0.55, 0, 1, 0.45],
              },
            }}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : <span className="sbm-fg-letter">{char}</span>}
          </m.span>
        ))}
      </m.span>
    </AnimatePresence>
  );
});

// =============================================================================
// SECTION 3: FORGE ARCHITECTURAL HERO (ADAPTASI 100% PRD SBM KONTRAKTOR)
// =============================================================================

const TRUST_ICONS = [BadgeCheck, ShieldCheck, Headphones];

export function ForgeHero() {
  const [projectId, setProjectId] = useState<SbmProjectTabId>("bangun");
  const [peekId, setPeekId] = useState<SbmProjectTabId | null>(null);

  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const boardRef = useRef<HTMLDivElement>(null);
  const lampFrameRef = useRef(0);
  const lampPosRef = useRef(LAMP_REST);

  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");

  useEffect(() => {
    return () => window.cancelAnimationFrame(lampFrameRef.current);
  }, []);

  const currentTab = useMemo(
    () => PROJECT_TABS.find((tab) => tab.id === projectId) ?? PROJECT_TABS[0],
    [projectId]
  );

  const displayedTab = useMemo(
    () =>
      (peekId ? PROJECT_TABS.find((tab) => tab.id === peekId) : null) ??
      currentTab,
    [peekId, currentTab]
  );

  const handlePickTab = (id: SbmProjectTabId) => {
    setProjectId(id);
    setPeekId(null);
  };

  const handlePickerKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const stepMap: Record<string, number> = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    };
    const step = stepMap[event.key];
    if (!step) return;
    event.preventDefault();
    const activeIndex = PROJECT_TABS.findIndex((tab) => tab.id === projectId);
    const nextIndex =
      (activeIndex + step + PROJECT_TABS.length) % PROJECT_TABS.length;
    handlePickTab(PROJECT_TABS[nextIndex].id);
    buttonRefs.current[nextIndex]?.focus();
  };

  const moveLamp = (x: number, y: number) => {
    lampPosRef.current = { x, y };
    if (lampFrameRef.current) return;
    lampFrameRef.current = window.requestAnimationFrame(() => {
      lampFrameRef.current = 0;
      boardRef.current?.style.setProperty("--lx", String(lampPosRef.current.x));
      boardRef.current?.style.setProperty("--ly", String(lampPosRef.current.y));
    });
  };

  const handleBoardPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!finePointer || reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    moveLamp(
      ((event.clientX - rect.left) / rect.width) * 100,
      ((event.clientY - rect.top) / rect.height) * 100
    );
  };

  const handleBoardPointerLeave = () => {
    moveLamp(LAMP_REST.x, LAMP_REST.y);
  };

  return (
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <style>{FORGE_STYLES}</style>
        <section
          aria-label="Hero SBM Kontraktor Malang Raya"
          className="relative isolate overflow-x-clip bg-[#0B0F19] text-[#F9FAFB]"
        >
          {/* WebGL2 Window-Light Backdrop */}
          <WorkshopLight
            reduceMotion={reduceMotion}
            finePointer={finePointer}
          />

          <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:flex lg:min-h-svh lg:items-center lg:px-8 lg:py-16">
            <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.38fr)] lg:gap-12 xl:gap-16">
              {/* =============================================================
                  KOLOM KIRI: EYEBROW, 3-LINE ROLLING HEADLINE, CTA & TRUST ROW
              ============================================================= */}
              <div className="flex min-w-0 flex-col">
                <div className="max-w-[560px]">
                  {/* Eyebrow Arsitektur */}
                  <m.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05, duration: 0.55, ease: EASE_OUT }}
                    className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-7 shrink-0 bg-[#E11D2E]"
                    />
                    <span>Kontraktor Malang Raya • Gratis Survey</span>
                  </m.p>

                  {/* 3-Line Rolling Display Headline (Baris ke-3 Merah SBM #E11D2E) */}
                  <h1 className="sbm-fg-display mt-5 font-heading text-[#F9FAFB]">
                    <span className="sr-only">
                      {currentTab.title.join(" ")}
                    </span>
                    {currentTab.title.map((line, index) => (
                      <span
                        key={index}
                        aria-hidden="true"
                        className="sbm-fg-mask block"
                      >
                        <m.span
                          initial={{ y: "105%" }}
                          animate={{ y: "0%" }}
                          transition={{
                            delay: 0.1 + index * 0.1,
                            duration: 0.72,
                            ease: EASE_OUT,
                          }}
                          className={`block ${
                            index === currentTab.title.length - 1
                              ? "text-[#E11D2E]"
                              : "text-[#F9FAFB]"
                          }`}
                        >
                          <RollingLine text={line} delay={index * 0.07} />
                        </m.span>
                      </span>
                    ))}
                  </h1>

                  {/* Sub-headline Meyakinkan Sesuai PRD */}
                  <m.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.38, duration: 0.6, ease: EASE_OUT }}
                    className="mt-6 max-w-[30rem] text-[15px] leading-[1.68] text-gray-300 sm:text-[16.5px]"
                  >
                    Partner bangun &amp; renovasi rumah di Malang Raya bersama{" "}
                    <strong className="font-semibold text-white">
                      {SITE_CONFIG.legalName}
                    </strong>
                    . RAB dibedah transparan sejak awal, laporan progres rutin
                    tiap pekan, legalitas CV jelas, dan anti kontraktor kabur.
                  </m.p>

                  {/* Tombol CTA Utama Merah & Sekunder (Gaya Forge) */}
                  <m.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.48, duration: 0.6, ease: EASE_OUT }}
                    className="mt-8 flex flex-wrap items-center gap-3"
                  >
                    <a
                      href="#lokasi"
                      className="sbm-fg-sheen group relative inline-flex h-[52px] items-center gap-2.5 overflow-hidden rounded-[16px] bg-[#E11D2E] pl-5 pr-4 text-[15px] font-semibold text-white shadow-[0_14px_32px_-12px_rgba(225,29,46,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DC2626] sm:pl-6 sm:pr-5"
                    >
                      <span className="relative">Jadwalkan Survey Gratis</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="relative h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </a>

                    <a
                      href="#layanan"
                      className="inline-flex h-[52px] items-center rounded-[16px] border border-white/30 px-5 text-[15px] font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#0B0F19] sm:px-6"
                    >
                      Lihat Layanan Kami
                    </a>
                  </m.div>
                </div>

                {/* Mini Trust Bar (Desktop) */}
                <m.ul
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6, ease: EASE_OUT }}
                  className="mt-10 hidden flex-wrap items-center gap-x-5 gap-y-2.5 text-[12.5px] text-gray-300 lg:flex"
                >
                  {HERO_TRUST_POINTS.map((item, index) => {
                    const Icon = TRUST_ICONS[index % TRUST_ICONS.length];
                    return (
                      <li key={item} className="flex items-center gap-1.5">
                        <Icon
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-[#E11D2E]"
                          strokeWidth={1.9}
                        />
                        <span>{item}</span>
                      </li>
                    );
                  })}
                </m.ul>
              </div>

              {/* =============================================================
                  KOLOM KANAN: PROJECT PICKER + CUTTING-MAT PHOTO BOARD BERSIH
              ============================================================= */}
              <div className="flex w-full min-w-0 flex-col gap-3.5">
                {/* 1. Project Picker Bar ("RENCANA PROYEK ANDA?") */}
                <m.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6, ease: EASE_OUT }}
                  className="flex flex-col gap-2.5 xl:flex-row xl:items-center xl:justify-between"
                >
                  <p className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.2em] text-gray-400">
                    Rencana proyek Anda?
                  </p>

                  <div
                    role="radiogroup"
                    aria-label="Pilih jenis proyek konstruksi"
                    onKeyDown={handlePickerKeyDown}
                    onPointerLeave={() => setPeekId(null)}
                    className="flex gap-1 overflow-x-auto rounded-[14px] border border-white/10 bg-[#141925] p-1 [scrollbar-width:none]"
                  >
                    {PROJECT_TABS.map((tab, index) => {
                      const isActive = tab.id === projectId;
                      const Icon = tab.icon;

                      return (
                        <button
                          key={tab.id}
                          ref={(node) => {
                            buttonRefs.current[index] = node;
                          }}
                          type="button"
                          role="radio"
                          aria-checked={isActive}
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => handlePickTab(tab.id)}
                          onPointerEnter={(event) => {
                            if (event.pointerType === "mouse") {
                              setPeekId(tab.id === projectId ? null : tab.id);
                            }
                          }}
                          className={`relative flex h-10 flex-1 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] px-3.5 text-[13px] font-semibold transition-colors duration-200 ${
                            isActive
                              ? "text-white"
                              : "text-gray-300/80 hover:text-white"
                          }`}
                        >
                          {isActive && (
                            <m.span
                              layoutId="sbm-forge-picker-pill"
                              transition={{
                                type: "spring",
                                stiffness: 380,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-[10px] bg-[#E11D2E]"
                            />
                          )}
                          <Icon
                            aria-hidden="true"
                            className="relative h-4 w-4 shrink-0"
                            strokeWidth={1.9}
                          />
                          <span className="relative">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </m.div>

                {/* 2. Cutting-Mat Architectural Board (Foto Utuh & Bersih) */}
                <m.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.65, ease: EASE_OUT }}
                  className="sbm-fg-mat relative rounded-[22px] p-2 pl-7 pt-7 sm:p-2.5 sm:pl-8 sm:pt-8"
                >
                  {/* Penggaris Atas 0..10 */}
                  <div
                    aria-hidden="true"
                    className="sbm-fg-ruler-x absolute left-8 right-2.5 top-2.5 h-5 sm:left-[42px]"
                  >
                    {RULER_MARKS.map((mark) => (
                      <span
                        key={mark}
                        className="absolute top-0 -translate-x-1/2"
                        style={{ left: `${mark}%` }}
                      >
                        {mark / 10}
                      </span>
                    ))}
                  </div>

                  {/* Penggaris Kiri 0..9 */}
                  <div
                    aria-hidden="true"
                    className="sbm-fg-ruler-y absolute bottom-2.5 left-2.5 top-8 w-5 sm:top-[42px]"
                  >
                    {RULER_MARKS.filter((mark) => mark < 100).map((mark) => (
                      <span
                        key={mark}
                        className="absolute left-0 -translate-y-1/2"
                        style={{ top: `${mark}%` }}
                      >
                        {mark / 10}
                      </span>
                    ))}
                  </div>

                  {/* Foto Arsitektur Utuh Tanpa Overlay Teks / Ikon */}
                  <div
                    ref={boardRef}
                    onPointerMove={handleBoardPointerMove}
                    onPointerLeave={handleBoardPointerLeave}
                    style={
                      {
                        "--lx": LAMP_REST.x,
                        "--ly": LAMP_REST.y,
                      } as CSSProperties
                    }
                    className="relative isolate aspect-[1600/1066] w-full overflow-hidden rounded-[14px] bg-[#0B0F19]"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <m.img
                        key={displayedTab.boardImage}
                        src={displayedTab.boardImage}
                        alt={displayedTab.boardAlt}
                        fetchPriority="high"
                        decoding="async"
                        initial={
                          reduceMotion ? false : { opacity: 0.25, scale: 1.03 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduceMotion ? undefined : { opacity: 0.25 }}
                        transition={{ duration: 0.45, ease: EASE_OUT }}
                        className="absolute inset-0 size-full object-cover"
                      />
                    </AnimatePresence>

                    {/* Efek Lampu Kerja Halus Mengikuti Kursor */}
                    <div
                      aria-hidden="true"
                      className="sbm-fg-lamp pointer-events-none absolute inset-0 z-10"
                    />

                    {/* Sapuan Cahaya saat Pindah Tab Proyek */}
                    {!reduceMotion && (
                      <AnimatePresence initial={false}>
                        <m.div
                          key={projectId}
                          aria-hidden="true"
                          initial={{ x: "-65%", opacity: 0.9 }}
                          animate={{ x: "165%", opacity: 0 }}
                          transition={{ duration: 0.95, ease: EASE_OUT }}
                          className="sbm-fg-sweep pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2"
                        />
                      </AnimatePresence>
                    )}
                  </div>
                </m.div>
              </div>

              {/* Mini Trust Bar (Mobile) */}
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[12.5px] text-gray-300 lg:hidden">
                {HERO_TRUST_POINTS.map((item, index) => {
                  const Icon = TRUST_ICONS[index % TRUST_ICONS.length];
                  return (
                    <li key={item} className="flex items-center gap-1.5">
                      <Icon
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#E11D2E]"
                        strokeWidth={1.9}
                      />
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      </MotionConfig>
    </LazyMotion>
  );
}

export default ForgeHero;
