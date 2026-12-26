import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface PixelMagnetCursorProps {
  pixelSize?: number;
  brushRadius?: number;
  decay?: number;
  opacity?: number;
}

type RGB = [number, number, number];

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
  journey: [219, 39, 119],    // Deep Pink
  contact: [168, 85, 247],    // Purple
};

const DEFAULT_COLOR: RGB = SECTION_PALETTES.hero;

function hexToRgb(hex: string): RGB | null {
  const clean = hex.trim().replace("#", "");
  if (clean.length !== 6) return null;
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return null;
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function detectSectionColor(x: number, y: number): RGB {
  const el = document.elementFromPoint(x, y);
  const coloredEl = el?.closest("[data-cursor-color]") as HTMLElement | null;
  const customHex = coloredEl?.getAttribute("data-cursor-color");
  if (customHex) {
    const parsed = hexToRgb(customHex);
    if (parsed) return parsed;
  }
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
  r: number;
  g: number;
  b: number;
}

export const PixelMagnetCursor = ({
  pixelSize = 10,
  brushRadius = 54,
  decay = 2.0,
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
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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

    let lastX = 0;
    let lastY = 0;
    let hasLast = false;
    let rafId = 0;
    let running = false;
    let lastTime = performance.now();
    const stamps: TrailStamp[] = [];

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const cAlpha = 1 - Math.exp(-7 * dt);
      currentColor[0] += (targetColor[0] - currentColor[0]) * cAlpha;
      currentColor[1] += (targetColor[1] - currentColor[1]) * cAlpha;
      currentColor[2] += (targetColor[2] - currentColor[2]) * cAlpha;

      ctx.clearRect(0, 0, width, height);

      for (let i = stamps.length - 1; i >= 0; i--) {
        stamps[i].energy -= decay * dt;
        if (stamps[i].energy <= 0.03) {
          stamps.splice(i, 1);
        }
      }

      if (stamps.length === 0) {
        running = false;
        rafId = 0;
        return;
      }

      const dot = Math.max(3, pixelSize - 2);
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
          let bestW = 0;

          for (let i = 0; i < stamps.length; i++) {
            const s = stamps[i];
            const dx = gx - s.x;
            const dy = gy - s.y;
            const rSq = s.radius * s.radius;
            const dSq = dx * dx + dy * dy;
            if (dSq >= rSq) continue;
            const f = 1 - dSq / rSq;
            const contrib = f * s.energy;
            intensity += contrib;
            if (contrib > bestW) {
              bestW = contrib;
              bestR = s.r;
              bestG = s.g;
              bestB = s.b;
            }
          }

          if (intensity <= 0.04) continue;

          const bx = Math.abs(Math.floor(gx / pixelSize)) & 3;
          const threshold = BAYER_4X4[by][bx];
          const clamped = intensity > 1 ? 1 : intensity;

          if (clamped > threshold) {
            const a = opacity * (0.3 + 0.7 * clamped);
            ctx.fillStyle = `rgba(${bestR | 0},${bestG | 0},${bestB | 0},${a.toFixed(2)})`;
            ctx.fillRect(gx, gy, dot, dot);
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      const now = performance.now();

      if (now - lastSectionCheck > 220) {
        lastSectionCheck = now;
        targetColor = detectSectionColor(x, y);
      }

      if (!hasLast) {
        hasLast = true;
        lastX = x;
        lastY = y;
      }

      const dist = Math.hypot(x - lastX, y - lastY);
      if (dist < 6) return;

      stamps.push({
        x,
        y,
        energy: Math.min(1, 0.55 + dist / 100),
        radius: brushRadius,
        r: targetColor[0],
        g: targetColor[1],
        b: targetColor[2],
      });

      if (stamps.length > 22) {
        stamps.splice(0, stamps.length - 22);
      }

      lastX = x;
      lastY = y;
      startLoop();
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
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
