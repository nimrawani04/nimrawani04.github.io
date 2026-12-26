import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface FallingIntroProps {
  onComplete: () => void;
}

const LETTERS = [
  { char: "N", color: "#22d3ee", driftX: -32, fallY: 160, rotate: -14, scale: 3.4 },
  { char: "I", color: "#34d399", driftX: -14, fallY: 190, rotate: 9, scale: 3.2 },
  { char: "M", color: "#22d3ee", driftX: -4, fallY: 145, rotate: -8, scale: 3.5 },
  { char: "R", color: "#34d399", driftX: 14, fallY: 205, rotate: 12, scale: 3.3 },
  { char: "A", color: "#22d3ee", driftX: 24, fallY: 170, rotate: -11, scale: 3.4 },
  { char: " ", color: "transparent", driftX: 0, fallY: 0, rotate: 0, scale: 1 },
  { char: "W", color: "#34d399", driftX: -22, fallY: 185, rotate: -10, scale: 3.5 },
  { char: "A", color: "#22d3ee", driftX: -6, fallY: 155, rotate: 11, scale: 3.4 },
  { char: "N", color: "#34d399", driftX: 16, fallY: 195, rotate: -13, scale: 3.3 },
  { char: "I", color: "#22d3ee", driftX: 30, fallY: 165, rotate: 14, scale: 3.2 },
];

export const FallingIntro = ({ onComplete }: FallingIntroProps) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      const t = window.setTimeout(onComplete, 80);
      return () => window.clearTimeout(t);
    }
    const done = window.setTimeout(onComplete, 1620);
    return () => window.clearTimeout(done);
  }, [onComplete, prefersReducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        onComplete();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onComplete]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      role="dialog"
      aria-label="Opening NIMRA WANI portfolio"
      onClick={onComplete}
      className="fixed inset-0 z-[2000] overflow-hidden cursor-pointer select-none flex items-center justify-center"
      style={{
        backgroundColor: "#0e2235",
        backgroundImage:
          "radial-gradient(circle at 50% 45%, rgba(34, 211, 238, 0.22), rgba(16, 185, 129, 0.08) 45%, #091322 100%)",
        willChange: "transform",
      }}
      initial={{ y: "0%" }}
      animate={{ y: ["0%", "0%", "105%"] }}
      transition={{
        duration: 1.6,
        times: [0, 0.56, 1],
        ease: [0.65, 0, 0.35, 1],
      }}
    >
      {/* Smooth cyan leading edge as the curtain glides down */}
      <motion.div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[3px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(34,211,238,0.12), #22d3ee 30%, #34d399 55%, #22d3ee 75%, rgba(34,211,238,0.12))",
          boxShadow: "0 0 24px rgba(34, 211, 238, 0.75)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 1] }}
        transition={{ duration: 1.6, times: [0, 0.52, 0.62, 1] }}
      />

      {/* Single continuous uppercase wordmark — zero DOM swaps, 60fps GPU transform */}
      <div
        className="flex items-center justify-center whitespace-pre uppercase px-4"
        style={{
          fontFamily: "'Averia Serif Libre', Georgia, serif",
          fontWeight: 700,
          fontSize: "clamp(2.4rem, 7.6vw, 5.6rem)",
          lineHeight: 1,
          letterSpacing: "0.03em",
        }}
      >
        {LETTERS.map((item, i) => {
          if (item.char === " ") {
            return (
              <span key={`space-${i}`} className="inline-block w-[0.3em]">
                {" "}
              </span>
            );
          }

          const appearAt = 0.04 + i * 0.022;
          const driftStart = 0.34 + i * 0.012;

          return (
            <motion.span
              key={`${item.char}-${i}`}
              className="inline-block will-change-transform"
              style={{
                color: item.color,
                textShadow: `0 0 28px ${item.color}66`,
              }}
              initial={{
                opacity: 0,
                y: 18,
                x: 0,
                rotate: 0,
                scale: 0.94,
              }}
              animate={{
                opacity: [0, 1, 1, 0.85],
                y: [18, 0, 0, item.fallY],
                x: [0, 0, 0, item.driftX],
                rotate: [0, 0, 0, item.rotate],
                scale: [0.94, 1, 1, item.scale],
              }}
              transition={{
                duration: 1.55,
                times: [
                  0,
                  Math.min(0.28, appearAt + 0.14),
                  driftStart,
                  1,
                ],
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {item.char}
            </motion.span>
          );
        })}
      </div>
    </motion.div>
  );
};
