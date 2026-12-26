import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import type { ProjectItem } from "./ProjectMarquee";

interface ElasticProjectReelProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const BASE_WIDTH = 52;
const MAX_WIDTH = 186;
const BASE_HEIGHT = 248;
const LIFT_PX = 40;
const INFLUENCE = 175;

export const ElasticProjectReel = ({
  projects,
  onSelectProject,
}: ElasticProjectReelProps) => {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pointerX, setPointerX] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [pressedIndex, setPressedIndex] = useState<number | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragMovedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const sweepDirRef = useRef(1);

  // Reset active index when tab changes
  useEffect(() => {
    setActiveIndex(0);
    setPressedIndex(null);
    setPointerX(null);
  }, [projects]);

  // Gentle autoplay sweep across bars while idle (matches Elastic Reel's autoplay="sweep")
  useEffect(() => {
    if (prefersReducedMotion || isHovering || isDragging || projects.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        let next = prev + sweepDirRef.current;
        if (next >= projects.length) {
          sweepDirRef.current = -1;
          next = Math.max(0, projects.length - 2);
        } else if (next < 0) {
          sweepDirRef.current = 1;
          next = Math.min(projects.length - 1, 1);
        }
        return next;
      });
    }, 1500);

    return () => window.clearInterval(timer);
  }, [isHovering, isDragging, projects.length, prefersReducedMotion]);

  const updateFocusFromClientX = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const relX = clientX - rect.left;
    setPointerX(relX);

    let closest = 0;
    let minDist = Infinity;
    barRefs.current.forEach((el, idx) => {
      if (!el) return;
      const bRect = el.getBoundingClientRect();
      const center = bRect.left - rect.left + bRect.width / 2;
      const dist = Math.abs(relX - center);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  };

  const isCompactList = projects.length <= 3;
  const maxWidth = isCompactList ? 360 : MAX_WIDTH;
  const baseHeight = isCompactList ? 290 : BASE_HEIGHT;
  const baseWidth = isCompactList ? 72 : BASE_WIDTH;

  const getInfluence = (index: number) => {
    if (pressedIndex === index) return 1;
    if (pointerX !== null && barRefs.current[index] && trackRef.current) {
      const trackRect = trackRef.current.getBoundingClientRect();
      const barRect = barRefs.current[index]!.getBoundingClientRect();
      const barCenter = barRect.left - trackRect.left + barRect.width / 2;
      const dist = Math.abs(pointerX - barCenter);
      if (dist >= INFLUENCE) return 0;
      const t = 1 - dist / INFLUENCE;
      return Math.pow(Math.cos(((1 - t) * Math.PI) / 2), 1.4);
    }

    // Fallback wave around activeIndex (for autoplay sweep / keyboard / touch)
    const diff = Math.abs(index - activeIndex);
    if (diff === 0) return 1;
    if (diff === 1) return 0.45;
    if (diff === 2) return 0.16;
    return 0;
  };

  const activeProject = projects[activeIndex] ?? projects[0];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % projects.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
    } else if ((e.key === "Enter" || e.key === " ") && activeProject) {
      e.preventDefault();
      onSelectProject(activeProject);
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Interactive project reel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="w-full outline-none focus-visible:ring-1 focus-visible:ring-cyan-500/40 rounded-2xl py-6"
      style={{ fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* Mobile View: All projects visible stacked full-width (no clipping) */}
      <div className="sm:hidden flex flex-col gap-2.5 px-2">
        {projects.map((project, index) => (
          <button
            key={`mobile-${project.id}`}
            type="button"
            onClick={() => onSelectProject(project)}
            className="relative w-full text-left rounded-xl p-3.5 overflow-hidden transition-all active:scale-[0.99]"
            style={{
              background: `linear-gradient(135deg, ${project.color}22 0%, #0d1422 55%, #070b12 100%)`,
              border: `1px solid ${project.color}45`,
              boxShadow: `0 10px 24px -14px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08)`,
            }}
          >
            <div
              className="pointer-events-none absolute top-0 inset-x-0 h-[2px]"
              style={{
                background: `linear-gradient(90deg, ${project.color}, transparent)`,
                opacity: 0.75,
              }}
            />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: `${project.color}22`,
                    border: `1px solid ${project.color}45`,
                    color: project.color,
                  }}
                >
                  {project.icon}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="text-[9.5px] font-semibold uppercase tracking-[0.14em] truncate"
                      style={{ color: project.color }}
                    >
                      {project.category} · {project.date}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white leading-snug mt-0.5">
                    {project.title}
                  </h3>
                  {project.authors && (
                    <p className="text-[11px] text-slate-300 mt-1">
                      <span className="font-semibold text-white">Authors:</span>{" "}
                      {project.authors}
                    </p>
                  )}
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                    {project.subtitle}
                  </p>
                </div>
              </div>
              <ChevronRight
                className="w-4 h-4 flex-shrink-0 mt-1"
                style={{ color: project.color }}
              />
            </div>
          </button>
        ))}
      </div>

      {/* Desktop View: Horizontal Elastic Reel Track */}
      <div className="hidden sm:block w-full overflow-x-auto scrollbar-none px-2">
        <div
          ref={trackRef}
          className="relative flex items-center justify-center gap-2.5 sm:gap-3 min-h-[310px] sm:min-h-[330px] mx-auto w-max sm:w-full py-6 select-none touch-pan-y"
          onPointerEnter={() => setIsHovering(true)}
          onPointerLeave={() => {
            setIsHovering(false);
            setIsDragging(false);
            setPressedIndex(null);
            setPointerX(null);
          }}
          onPointerDown={(e) => {
            setIsDragging(true);
            dragMovedRef.current = false;
            dragStartXRef.current = e.clientX;
            updateFocusFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (isDragging && Math.abs(e.clientX - dragStartXRef.current) > 8) {
              dragMovedRef.current = true;
            }
            updateFocusFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            setIsDragging(false);
            setPressedIndex(null);
          }}
        >
          {projects.map((project, index) => {
            const strength = getInfluence(index);
            const isExpanded = strength > 0.62;
            const isPressed = pressedIndex === index;
            const isDimmed = isHovering && strength < 0.25;

            const width = baseWidth + (maxWidth - baseWidth) * strength;
            const height = baseHeight + LIFT_PX * strength;
            const isLongTitle = project.title.length > 55;

            return (
              <motion.button
                key={project.id}
                ref={(el) => {
                  barRefs.current[index] = el;
                }}
                type="button"
                aria-label={`${project.title} — ${project.category}. Click for details.`}
                onFocus={() => setActiveIndex(index)}
                onPointerDown={() => setPressedIndex(index)}
                onPointerUp={() => setPressedIndex(null)}
                onClick={() => {
                  if (dragMovedRef.current) return;
                  setActiveIndex(index);
                  onSelectProject(project);
                }}
                animate={{
                  width,
                  height,
                  opacity: isDimmed ? 0.55 : 1,
                  scale: isPressed ? 0.98 : 1,
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.1 }
                    : {
                        type: "spring",
                        stiffness: 290,
                        damping: 22,
                        mass: 0.85,
                      }
                }
                className="relative flex-shrink-0 overflow-hidden rounded-[14px] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                style={{
                  background: `linear-gradient(160deg, ${project.color}${isExpanded ? "30" : "18"} 0%, #0d1422 52%, #070b12 100%)`,
                  border: `1px solid ${project.color}${isExpanded ? "70" : "30"}`,
                  boxShadow: isExpanded
                    ? `0 22px 48px -18px rgba(0,0,0,0.85), 0 0 32px -8px ${project.color}45, inset 0 1px 0 rgba(255,255,255,0.16)`
                    : `0 12px 28px -14px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.08)`,
                }}
              >
                {/* Top hairline accent glow */}
                <div
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2px] transition-opacity duration-200"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
                    opacity: isExpanded ? 0.95 : 0.4,
                  }}
                />

                {/* Opposite-direction object/category label along the outer edge */}
                <div
                  className="pointer-events-none absolute inset-y-4 left-2.5 flex items-center justify-center transition-opacity duration-200"
                  style={{
                    opacity: isExpanded ? 0.92 : 0,
                  }}
                >
                  <span
                    className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.22em]"
                    style={{
                      color: project.color,
                      writingMode: "vertical-rl",
                      transform: "rotate(0deg)",
                    }}
                  >
                    {project.category} · {project.date}
                  </span>
                </div>

                {/* Vertical project name when collapsed (slice view) */}
                <div
                  className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-4 px-1 transition-opacity duration-150"
                  style={{
                    opacity: isExpanded ? 0 : 1,
                  }}
                >
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${project.color}1a`,
                      border: `1px solid ${project.color}38`,
                      color: project.color,
                    }}
                  >
                    {project.icon}
                  </span>

                  <span
                    className="whitespace-nowrap text-[12px] font-semibold tracking-wide text-slate-200/90 max-h-[155px] overflow-hidden text-ellipsis"
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                  >
                    {project.title}
                  </span>

                  <span className="text-[9px] font-mono text-slate-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Expanded / Pressed content: Project Name instead of an image */}
                <div
                  className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 pl-8 transition-all duration-200"
                  style={{
                    opacity: isExpanded ? 1 : 0,
                    transform: isExpanded ? "translateY(0)" : "translateY(10px)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `${project.color}22`,
                        border: `1px solid ${project.color}50`,
                        color: project.color,
                      }}
                    >
                      {project.icon}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Project name centered cleanly in place of an image */}
                  <div className="my-auto py-2">
                    <h3
                      className={
                        isLongTitle
                          ? "text-[13px] sm:text-[14.5px] font-bold tracking-tight leading-snug text-white"
                          : "text-base sm:text-lg font-bold tracking-tight leading-snug text-white"
                      }
                      style={{
                        textShadow: `0 0 24px ${project.color}35`,
                      }}
                    >
                      {project.title}
                    </h3>
                    {project.authors && (
                      <p className="mt-2 text-[11px] leading-snug text-slate-300">
                        <span className="font-semibold text-white">Authors:</span>{" "}
                        {project.authors}
                      </p>
                    )}
                    <p
                      className="mt-1 text-[11px] font-medium leading-snug"
                      style={{ color: `${project.color}e0` }}
                    >
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-[10px] font-medium text-slate-400 truncate">
                      {project.badge || project.category}
                    </span>
                    <span
                      className="flex items-center gap-0.5 text-[10px] font-semibold flex-shrink-0"
                      style={{ color: project.color }}
                    >
                      <span>Details</span>
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Caption below the reel (desktop only, matches Elastic Reel caption layout) */}
      {activeProject && (
        <div className="hidden sm:block text-center mt-2 px-4 min-h-[52px]">
          <p className="text-base sm:text-lg font-semibold tracking-tight text-white">
            {activeProject.title}
          </p>
          {activeProject.authors && (
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              <span className="font-semibold text-white">Authors:</span>{" "}
              {activeProject.authors}
            </p>
          )}
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            {activeProject.subtitle} ·{" "}
            <span style={{ color: activeProject.color }}>
              {activeProject.category}
            </span>
          </p>
        </div>
      )}
    </div>
  );
};
