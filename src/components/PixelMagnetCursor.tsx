import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface PixelMagnetCursorProps {
  pixelSize?: number;
  brushRadius?: number;
  decay?: number;
  opacity?: number;
}

type RGB = [number, number, number];

// Classic 4x4 Bayer ordered-dither threshold matrix normalized to [0..1)
const BAYER_4X4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

const SECTION_PALETTES: Record<string, RGB> = {
  hero: [34, 211, 238],       // Cyan
  projects: [52, 211, 153],   // Emerald / Cyan
  experience: [239, 68, 68],  // Red / Crimson
  honors: [245, 180, 40],     // Yellow / Amber
  journey: [34, 197, 94],     // Green
  contact: [168, 85, 247],    // Purple
};

const DEFAULT_COLOR: RGB = SECTION_PALETTES.hero;

function detectSectionColor(x: number, y: number): RGB {
  const el = document.elementFromPoint(x, y);
  const section = el?.closest("section[id]") as HTMLElement | null;
  if (section?.id && section.id in SECTION_PALETTES) {
    return SECTION_PALETTES[section.id];
  }
  return DEFAULT_COLOR;
}

interface TrailStamp {
  x: number;
  y: number;
  energy: number;
  radius: number;
  color: RGB;
}

export const PixelMagnetCursor = ({
  pixelSize = 6,
  brushRadius = 52,
  decay = 1.95,
  opacity = 0.22,
}: PixelMagnetCursorProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const currentColor: RGB = [...DEFAULT_COLOR];
    let targetColor: RGB = DEFAULT_COLOR;
    let lastSectionCheck = 0;

    let pointerActive = false;
    let lastX = 0;
    let lastY = 0;
    const stamps: TrailStamp[] = [];

    const onPointerMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      const now = performance.now();

      if (now - lastSectionCheck > 90) {
        lastSectionCheck = now;
        targetColor = detectSectionColor(x, y);
      }

      if (!pointerActive) {
        pointerActive = true;
        lastX = x;
        lastY = y;
      }

      const dist = Math.hypot(x - lastX, y - lastY);
      const steps = Math.max(1, Math.min(6, Math.ceil(dist / (pixelSize * 2))));

      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        stamps.push({
          x: lastX + (x - lastX) * t,
          y: lastY + (y - lastY) * t,
          energy: Math.min(1, 0.55 + dist / 90),
          radius: brushRadius * (0.75 + Math.min(0.45, dist / 140)),
          color: [currentColor[0], currentColor[1], currentColor[2]],
        });
      }

      if (stamps.length > 48) {
        stamps.splice(0, stamps.length - 48);
      }

      lastX = x;
      lastY = y;
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    let rafId = 0;
    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Smoothly morph section color
      const cAlpha = 1 - Math.exp(-6 * dt);
      currentColor[0] += (targetColor[0] - currentColor[0]) * cAlpha;
      currentColor[1] += (targetColor[1] - currentColor[1]) * cAlpha;
      currentColor[2] += (targetColor[2] - currentColor[2]) * cAlpha;

      ctx.clearRect(0, 0, width, height);

      // Decay existing trail stamps
      for (let i = stamps.length - 1; i >= 0; i--) {
        stamps[i].energy -= decay * dt;
        if (stamps[i].energy <= 0.02) {
          stamps.splice(i, 1);
        }
      }

      if (stamps.length > 0) {
        const dot = Math.max(2, pixelSize - 1);

        // Compute bounding box of active stamps to keep rendering super fast
        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;

        for (let i = 0; i < stamps.length; i++) {
          const s = stamps[i];
          if (s.x - s.radius < minX) minX = s.x - s.radius;
          if (s.y - s.radius < minY) minY = s.y - s.radius;
          if (s.x + s.radius > maxX) maxX = s.x + s.radius;
          if (s.y + s.radius > maxY) maxY = s.y + s.radius;
        }

        const startX = Math.max(0, Math.floor(minX / pixelSize) * pixelSize);
        const startY = Math.max(0, Math.floor(minY / pixelSize) * pixelSize);
        const endX = Math.min(width, Math.ceil(maxX / pixelSize) * pixelSize);
        const endY = Math.min(height, Math.ceil(maxY / pixelSize) * pixelSize);

        for (let gy = startY; gy <= endY; gy += pixelSize) {
          const by = Math.abs(Math.floor(gy / pixelSize)) & 3;
          for (let gx = startX; gx <= endX; gx += pixelSize) {
            let intensity = 0;
            let bestR = currentColor[0];
            let bestG = currentColor[1];
            let bestB = currentColor[2];
            let bestWeight = 0;

            for (let i = 0; i < stamps.length; i++) {
              const s = stamps[i];
              const dx = gx - s.x;
              const dy = gy - s.y;
              const r = s.radius;
              const dSq = dx * dx + dy * dy;
              if (dSq >= r * r) continue;
              const falloff = 1 - Math.sqrt(dSq) / r;
              const contrib = falloff * falloff * s.energy;
              intensity += contrib;
              if (contrib > bestWeight) {
                bestWeight = contrib;
                bestR = s.color[0];
                bestG = s.color[1];
                bestB = s.color[2];
              }
            }

            if (intensity <= 0.02) continue;

            const bx = Math.abs(Math.floor(gx / pixelSize)) & 3;
            const threshold = BAYER_4X4[by][bx];
            const clamped = Math.min(1, intensity);

            // Ordered Bayer dither cutoff for crisp halftone pixel texture
            if (clamped > threshold) {
              const cellAlpha = opacity * (0.28 + 0.72 * clamped);
              ctx.fillStyle = `rgba(${Math.round(bestR)}, ${Math.round(bestG)}, ${Math.round(bestB)}, ${cellAlpha.toFixed(3)})`;
              ctx.fillRect(gx, gy, dot, dot);
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [pixelSize, brushRadius, decay, opacity, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
};
