"use client";

import React, { useCallback, useEffect, useRef } from "react";

export interface GlassTiltCardProps {
  children: React.ReactNode;
  className?: string;
  featured?: boolean;
  /** Kemiringan maksimal dalam derajat (default 7.5 derajat agar elegan) */
  maxTilt?: number;
}

/**
 * Kartu Glassmorphism reusable bergaya Vitra (21st.dev) dengan:
 * - 3D tilt halus mengikuti kursor (CSS perspective + rotateX/rotateY)
 * - Radial specular highlight mengikuti posisi kursor
 * - Zero re-render saat mouse bergerak (update via CSS custom properties + rAF)
 * - Otomatis nonaktif pada perangkat touch/mobile dan prefers-reduced-motion
 */
export default function GlassTiltCard({
  children,
  className = "",
  featured = false,
  maxTilt = 7.5,
}: GlassTiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const interactiveRef = useRef(false);

  useEffect(() => {
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    interactiveRef.current = canHover && !prefersReduced;

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!interactiveRef.current || event.pointerType !== "mouse") return;
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const px = Math.min(Math.max(x / rect.width, 0), 1);
      const py = Math.min(Math.max(y / rect.height, 0), 1);

      // Kemiringan halus: kursor atas -> tilt maju atas; kursor kanan -> tilt kanan
      const rotateX = (0.5 - py) * (maxTilt * 2);
      const rotateY = (px - 0.5) * (maxTilt * 2);

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = window.requestAnimationFrame(() => {
        el.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
        el.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
        el.style.setProperty("--glow-x", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--glow-y", `${(py * 100).toFixed(1)}%`);
        el.style.setProperty("--glow-opacity", "1");
        el.style.setProperty("--tilt-transition", "transform 90ms ease-out");
      });
    },
    [maxTilt]
  );

  const handlePointerLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }

    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
    el.style.setProperty("--glow-opacity", "0");
    el.style.setProperty(
      "--tilt-transition",
      "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)"
    );
  }, []);

  const glowGradient = featured
    ? "radial-gradient(460px circle at var(--glow-x, 50%) var(--glow-y, 20%), rgba(255, 255, 255, 0.22), rgba(225, 29, 46, 0.14) 38%, transparent 72%)"
    : "radial-gradient(420px circle at var(--glow-x, 50%) var(--glow-y, 20%), rgba(255, 255, 255, 0.17), rgba(255, 255, 255, 0.04) 42%, transparent 72%)";

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform:
          "perspective(1000px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))",
        transition:
          "var(--tilt-transition, transform 380ms cubic-bezier(0.22, 1, 0.36, 1))",
        transformStyle: "preserve-3d",
      }}
      className={`relative overflow-hidden rounded-3xl backdrop-blur-xl shadow-2xl will-change-transform ${
        featured
          ? "border border-white/40 bg-gradient-to-b from-white/[0.18] via-white/[0.13] to-white/[0.08] ring-1 ring-[#E11D2E]/50 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.65)]"
          : "border border-white/20 bg-gradient-to-b from-white/[0.11] via-white/[0.07] to-white/[0.04] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.55)]"
      } ${className}`}
    >
      {/* Kilau tepi kaca bagian atas (Vitra specular top rim) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent ${
          featured ? "via-white/75" : "via-white/45"
        } to-transparent`}
      />

      {/* Lapisan cahaya radial specular mengikuti posisi kursor di desktop */}
      <span
        aria-hidden="true"
        style={{
          background: glowGradient,
          opacity: "var(--glow-opacity, 0)",
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
      />

      {/* Konten kartu */}
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
