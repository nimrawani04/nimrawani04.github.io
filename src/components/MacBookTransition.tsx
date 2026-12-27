import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaApple } from "react-icons/fa";

interface MacBookTransitionProps {
  onComplete: () => void;
}

export const MacBookTransition = ({ onComplete }: MacBookTransitionProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<"closed" | "opening" | "zoom">("closed");
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (prefersReducedMotion) {
      onCompleteRef.current();
      return;
    }

    const tOpen = window.setTimeout(() => setStage("opening"), 200);
    const tZoom = window.setTimeout(() => setStage("zoom"), 880);
    const tDone = window.setTimeout(() => onCompleteRef.current(), 1280);

    return () => {
      window.clearTimeout(tOpen);
      window.clearTimeout(tZoom);
      window.clearTimeout(tDone);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      role="status"
      aria-label="Opening MacBook View"
      onClick={onComplete}
      className="fixed inset-0 z-[1500] flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none"
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #2a1826 0%, #120c14 55%, #090d14 100%)",
      }}
    >
      {/* Pure opacity-composited pink backdrop crossfade (zero gradient repaint lag) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #fcd5e2 0%, #f9c5d7 35%, #f7b5cc 70%, #fabed3 100%)",
          willChange: "opacity",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: stage === "zoom" ? 1 : 0 }}
        transition={{ duration: 0.36, ease: "easeOut" }}
      />

      {/* Cute 3D MacBook Container — GPU transform & opacity only */}
      <motion.div
        className="relative z-10 flex flex-col items-center"
        style={{
          perspective: 1000,
          willChange: "transform, opacity",
        }}
        initial={{ scale: 0.88, y: 14, opacity: 0 }}
        animate={
          stage === "zoom"
            ? { scale: 2.5, y: 18, opacity: 0 }
            : { scale: 1, y: 0, opacity: 1 }
        }
        transition={{
          duration: stage === "zoom" ? 0.38 : 0.32,
          ease: stage === "zoom" ? [0.4, 0, 1, 1] : [0.22, 1, 0.36, 1],
        }}
      >
        {/* Laptop Screen / Lid */}
        <div
          className="relative w-[248px] sm:w-[300px] h-[158px] sm:h-[190px]"
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "bottom center",
          }}
        >
          <motion.div
            className="absolute inset-0"
            style={{
              transformStyle: "preserve-3d",
              transformOrigin: "bottom center",
              willChange: "transform",
            }}
            initial={{ rotateX: -82 }}
            animate={{ rotateX: stage === "closed" ? -82 : 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Inside Screen Face (no backdrop-blur for locked 60fps) */}
            <div
              className="absolute inset-0 rounded-t-[14px] border-[6px] border-[#261b23] overflow-hidden shadow-2xl"
              style={{
                backfaceVisibility: "hidden",
                background:
                  "linear-gradient(135deg, #fcd5e2 0%, #f9c5d7 35%, #f7b5cc 70%, #fabed3 100%)",
              }}
            >
              {/* Tiny webcam notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-2.5 rounded-b-md bg-[#261b23] flex items-center justify-center">
                <span className="w-1 h-1 rounded-full bg-slate-600" />
              </div>

              {/* Mini menu bar */}
              <div className="absolute top-2.5 inset-x-0 h-3 bg-white/45 flex items-center justify-between px-2.5">
                <FaApple className="w-2 h-2 text-slate-700/80" />
                <div className="flex gap-1">
                  <span className="w-2.5 h-1 rounded-full bg-slate-700/35" />
                  <span className="w-2 h-1 rounded-full bg-slate-700/35" />
                </div>
              </div>

              {/* Center Apple boot icon + bar */}
              <div className="w-full h-full flex flex-col items-center justify-center">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{
                    scale: stage === "closed" ? 0.9 : 1,
                    opacity: stage === "closed" ? 0 : 1,
                  }}
                  transition={{ delay: 0.14, duration: 0.28 }}
                  className="flex flex-col items-center gap-1.5"
                >
                  <FaApple className="w-7 h-7 text-white drop-shadow-[0_2px_10px_rgba(244,114,182,0.45)]" />
                  <div className="w-16 h-1 rounded-full bg-white/40 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-white"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: stage === "closed" ? 0 : 1 }}
                      style={{ transformOrigin: "left", willChange: "transform" }}
                      transition={{ delay: 0.18, duration: 0.45, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              </div>

              {/* Mini dock */}
              <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-white/55 flex gap-1">
                {["bg-pink-400", "bg-sky-400", "bg-emerald-400", "bg-amber-400", "bg-violet-400"].map(
                  (c, idx) => (
                    <span key={idx} className={`w-2 h-2 rounded-[3px] ${c}`} />
                  )
                )}
              </div>
            </div>

            {/* Outer Lid Back Face */}
            <div
              className="absolute inset-0 rounded-t-[14px] flex items-center justify-center border border-pink-200/40"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                background:
                  "linear-gradient(145deg, #f3bfd1 0%, #e6a3ba 55%, #d68ea8 100%)",
              }}
            >
              <FaApple className="w-7 h-7 text-white/85" />
            </div>
          </motion.div>
        </div>

        {/* Laptop Base / Hinge */}
        <div className="relative flex flex-col items-center">
          <div className="w-[236px] sm:w-[288px] h-1.5 rounded-b-sm bg-[#3a2835]" />
          <div
            className="relative w-[284px] sm:w-[348px] h-3.5 sm:h-4 rounded-b-[12px] rounded-t-[3px] border-t border-white/50 shadow-[0_14px_30px_rgba(0,0,0,0.55)] flex items-start justify-center"
            style={{
              background:
                "linear-gradient(180deg, #f7d2df 0%, #df9eb6 55%, #c7839d 100%)",
            }}
          >
            <div className="w-10 h-1.5 rounded-b-full bg-black/20" />
          </div>
          <div className="mt-1.5 w-[240px] sm:w-[300px] h-2 rounded-full bg-black/35 blur-sm" />
        </div>
      </motion.div>

      <motion.p
        className="relative z-10 mt-6 text-[11px] font-mono uppercase tracking-[0.22em] text-pink-200/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: stage === "zoom" ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      >
        Opening MacBook View&hellip;
      </motion.p>
    </div>
  );
};
