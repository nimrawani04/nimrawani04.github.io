import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface FallingIntroProps {
  onComplete: () => void;
}

const WORDMARK = "nimra wani";

// Phase 3 (0.65s - 0.9s): detach, jitter & tilt offsets per character
const DETACH_OFFSETS = [
  { x: -18, y: -22, r: -14 },
  { x: -8, y: 18, r: 9 },
  { x: 4, y: -16, r: -8 },
  { x: 10, y: 24, r: 12 },
  { x: 2, y: -12, r: -10 },
  { x: 0, y: 0, r: 0 }, // space
  { x: -12, y: 20, r: -13 },
  { x: 6, y: -24, r: 11 },
  { x: 14, y: 16, r: -9 },
  { x: 20, y: -14, r: 14 },
];

// Phase 4 (0.85s - 1.3s): giant cropped overlapping glyphs filling the viewport in 2 rows
const GIANT_GLYPHS = [
  { char: "n", top: "-16%", left: "-8%", size: "58vw", rotate: -14, delay: 0.0 },
  { char: "i", top: "-20%", left: "26%", size: "52vw", rotate: 9, delay: 0.04 },
  { char: "m", top: "-12%", left: "44%", size: "60vw", rotate: -8, delay: 0.07 },
  { char: "r", top: "2%", left: "78%", size: "54vw", rotate: 16, delay: 0.09 },
  { char: "a", top: "30%", left: "-10%", size: "56vw", rotate: 12, delay: 0.06 },
  { char: "w", top: "36%", left: "16%", size: "62vw", rotate: -10, delay: 0.1 },
  { char: "a", top: "40%", left: "48%", size: "58vw", rotate: 8, delay: 0.12 },
  { char: "n", top: "28%", left: "72%", size: "55vw", rotate: -15, delay: 0.14 },
  { char: "i", top: "48%", left: "86%", size: "48vw", rotate: 11, delay: 0.15 },
];

type Phase = "fadeIn" | "hold" | "detach" | "giant" | "drop";

export const FallingIntro = ({ onComplete }: FallingIntroProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("fadeIn");

  useEffect(() => {
    if (prefersReducedMotion) {
      const done = window.setTimeout(onComplete, 120);
      return () => window.clearTimeout(done);
    }

    // Matches eemonroy.com's 2.12s preloader cadence closely
    const tHold = window.setTimeout(() => setPhase("hold"), 420);
    const tDetach = window.setTimeout(() => setPhase("detach"), 660);
    const tGiant = window.setTimeout(() => setPhase("giant"), 920);
    const tDrop = window.setTimeout(() => setPhase("drop"), 1320);
    const tDone = window.setTimeout(onComplete, 2120);

    return () => {
      window.clearTimeout(tHold);
      window.clearTimeout(tDetach);
      window.clearTimeout(tGiant);
      window.clearTimeout(tDrop);
      window.clearTimeout(tDone);
    };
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

  const showWordmark = phase === "fadeIn" || phase === "hold" || phase === "detach";
  const showGiant = phase === "giant" || phase === "drop";

  return (
    <motion.div
      role="dialog"
      aria-label="Opening Nimra Wani portfolio"
      onClick={onComplete}
      className="fixed inset-0 z-[2000] overflow-hidden cursor-pointer select-none"
      style={{
        backgroundColor: "#0e2235",
        backgroundImage:
          "radial-gradient(circle at 50% 42%, rgba(34, 211, 238, 0.22), rgba(16, 185, 129, 0.08) 45%, #091322 100%)",
      }}
      initial={{ y: "0%" }}
      animate={{ y: phase === "drop" ? "102%" : "0%" }}
      transition={{
        duration: phase === "drop" ? 0.78 : 0,
        ease: [0.65, 0, 0.35, 1],
      }}
    >
      {/* Crisp cyan leading edge visible as the curtain drops top-to-bottom */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[3px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(34,211,238,0.15), #22d3ee 30%, #34d399 55%, #22d3ee 75%, rgba(34,211,238,0.15))",
          boxShadow: "0 0 24px rgba(34, 211, 238, 0.75)",
          opacity: phase === "drop" ? 1 : 0,
          transition: "opacity 0.15s ease",
        }}
      />

      {/* Phases 1–3: Centered lowercase Averia Serif Libre wordmark */}
      {showWordmark && (
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div
            className="flex items-baseline justify-center whitespace-pre"
            style={{
              fontFamily: "'Averia Serif Libre', Georgia, serif",
              fontWeight: 700,
              fontSize: "clamp(2.8rem, 8.5vw, 6.2rem)",
              lineHeight: 1,
              letterSpacing: "-0.025em",
            }}
          >
            {WORDMARK.split("").map((char, i) => {
              if (char === " ") {
                return (
                  <span key={`space-${i}`} className="inline-block w-[0.28em]">
                    {" "}
                  </span>
                );
              }

              const detach = DETACH_OFFSETS[i % DETACH_OFFSETS.length];
              const isDetaching = phase === "detach";

              return (
                <motion.span
                  key={`${char}-${i}`}
                  className="inline-block will-change-transform"
                  style={{
                    color: i >= 6 ? "#34d399" : "#22d3ee",
                    textShadow:
                      i >= 6
                        ? "0 0 28px rgba(52, 211, 153, 0.45)"
                        : "0 0 28px rgba(34, 211, 238, 0.45)",
                  }}
                  initial={{ opacity: 0, y: 6 }}
                  animate={
                    isDetaching
                      ? {
                          opacity: 1,
                          x: detach.x * 1.4,
                          y: detach.y * 1.5,
                          rotate: detach.r,
                          scale: 1.55,
                        }
                      : {
                          opacity: 1,
                          x: 0,
                          y: 0,
                          rotate: 0,
                          scale: 1,
                        }
                  }
                  transition={
                    isDetaching
                      ? {
                          duration: 0.28,
                          ease: [0.4, 0, 1, 1],
                        }
                      : {
                          duration: 0.28,
                          delay: i * 0.036,
                          ease: "easeOut",
                        }
                  }
                >
                  {char}
                </motion.span>
              );
            })}
          </div>
        </div>
      )}

      {/* Phases 4–5: Giant overlapping cropped glyphs filling the curtain edge-to-edge */}
      {showGiant && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {GIANT_GLYPHS.map((g, idx) => (
            <motion.span
              key={`giant-${idx}`}
              className="absolute block font-bold leading-none will-change-transform"
              style={{
                top: g.top,
                left: g.left,
                fontFamily: "'Averia Serif Libre', Georgia, serif",
                fontSize: g.size,
                color: idx % 2 === 0 ? "#22d3ee" : "#34d399",
                textShadow:
                  idx % 2 === 0
                    ? "0 12px 48px rgba(34, 211, 238, 0.28)"
                    : "0 12px 48px rgba(52, 211, 153, 0.28)",
              }}
              initial={{
                scale: 0.22,
                y: "-28%",
                rotate: g.rotate * 2.2,
                opacity: 0.35,
              }}
              animate={{
                scale: 1,
                y: phase === "drop" ? "18%" : "0%",
                rotate: g.rotate,
                opacity: idx % 3 === 0 ? 0.92 : 0.82,
              }}
              transition={{
                duration: phase === "drop" ? 0.7 : 0.42,
                delay: phase === "drop" ? 0 : g.delay,
                ease: phase === "drop" ? [0.55, 0, 1, 0.45] : [0.22, 1, 0.36, 1],
              }}
            >
              {g.char}
            </motion.span>
          ))}
        </div>
      )}
    </motion.div>
  );
};
