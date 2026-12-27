import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface ExperienceMilestone {
  id: string;
  shortDate: string;
  mobileDate: string;
  period: string;
  title: string;
  org: string;
  category: string;
  description: string;
  skills: string[];
  value: number; // 0..1 ascending trajectory value
}

const milestones: ExperienceMilestone[] = [
  {
    id: "nit-intern",
    shortDate: "Dec 2025",
    mobileDate: "Dec 25",
    period: "DEC 2025 - FEB 2026",
    title: "Student Intern",
    org: "National Institute of Technology Srinagar · Internship",
    category: "AI & ML",
    description:
      "Worked on machine learning, deep learning, neural networks, and applied algorithms in Python across a hybrid research internship.",
    skills: ["Machine Learning", "Deep Learning", "Python"],
    value: 0.22,
  },
  {
    id: "osc-lead",
    shortDate: "Dec 2025",
    mobileDate: "Dec 25",
    period: "DEC 2025 - PRESENT",
    title: "Campus Lead",
    org: "Open Source Connect",
    category: "LEADERSHIP",
    description:
      "Led campus community building, developer outreach, collaboration events, and open-source onboarding programs.",
    skills: ["Community Building", "Leadership", "GitHub Actions"],
    value: 0.36,
  },
  {
    id: "swoc-mentor",
    shortDate: "Jan 2026",
    mobileDate: "Jan 26",
    period: "JAN 2026 - MAR 2026",
    title: "Project Mentor",
    org: "Social Winter of Code (SWOC)",
    category: "OPEN SOURCE",
    description:
      "Guided contributors through frontend development, UI reviews, CSS3/JavaScript best practices, and clean Git workflows.",
    skills: ["Frontend Dev", "Code Review", "Git Workflow"],
    value: 0.50,
  },
  {
    id: "gssoc-mentor",
    shortDate: "May 2026",
    mobileDate: "May 26",
    period: "MAY 2026 - PRESENT",
    title: "Mentor",
    org: "GirlScript Summer of Code",
    category: "MENTORSHIP",
    description:
      "Mentored open-source participants on Git & GitHub collaboration, technical writing, and shipping real-world features.",
    skills: ["Mentorship", "Open Source", "Technical Writing"],
    value: 0.65,
  },
  {
    id: "google-ambassador",
    shortDate: "May 2026",
    mobileDate: "May 26",
    period: "MAY 2026 - PRESENT",
    title: "Google Student Ambassador",
    org: "Google · Internship",
    category: "LEADERSHIP",
    description:
      "Promoted technical leadership, public speaking, technology awareness, and student engagement on campus.",
    skills: ["Public Speaking", "Developer Relations", "Event Management"],
    value: 0.78,
  },
  {
    id: "design-lead",
    shortDate: "Jun 2026",
    mobileDate: "Jun 26",
    period: "JUN 2026 - PRESENT",
    title: "Design Team Lead",
    org: "Central University of Kashmir · Dept of IT",
    category: "DESIGN",
    description:
      "Directed branding, visual identity, event design systems, and collaborative product design thinking across department initiatives.",
    skills: ["Branding", "Product Design", "Team Management"],
    value: 0.87,
  },
  {
    id: "cuk-web-dev",
    shortDate: "Jun 2026",
    mobileDate: "Jun 26",
    period: "JUN 2026 - PRESENT",
    title: "Web Developer",
    org: "Central University of Kashmir · Dept of IT",
    category: "ENGINEERING",
    description:
      "Built responsive, accessible departmental web interfaces with strong usability, modern UI/UX, and reliable frontend architecture.",
    skills: ["UI/UX", "Accessibility", "Frontend Dev"],
    value: 0.94,
  },
];

// SVG coordinate space
const VIEW_W = 840;
const VIEW_H = 260;
const PAD_X = 48;
const TOP_Y = 30;
const BOTTOM_Y = 238;

function buildSmoothPath(pts: { x: number; y: number }[]) {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export const ExperienceTrajectory = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Automatically step through milestones when idle; pauses on hover/manual interaction
  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % milestones.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const points = useMemo(() => {
    const stepX = (VIEW_W - PAD_X * 2) / (milestones.length - 1);
    return milestones.map((m, i) => ({
      x: PAD_X + i * stepX,
      y: BOTTOM_Y - m.value * (BOTTOM_Y - TOP_Y),
    }));
  }, []);

  const linePath = useMemo(() => buildSmoothPath(points), [points]);
  const areaPath = useMemo(() => {
    const last = points[points.length - 1];
    const first = points[0];
    return `${linePath} L ${last.x} ${VIEW_H} L ${first.x} ${VIEW_H} Z`;
  }, [linePath, points]);

  const active = milestones[activeIndex];

  return (
    <section
      id="experience"
      className="relative py-16 sm:py-24 bg-[#090D14] w-full overflow-hidden text-left border-t border-slate-800/70"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[520px] h-[300px] bg-rose-500/8 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Tagline Column (first on mobile, left on desktop) */}
          <div className="lg:col-span-4 order-1 lg:order-1 space-y-5 text-left flex flex-col items-start">
            <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-rose-400 font-semibold">
              02 &mdash; EXPERIENCE
            </div>

            <h2
              className="text-[clamp(2.4rem,4.6vw,3.9rem)] font-black uppercase tracking-[-0.03em] leading-[0.94] text-white"
              style={{ fontFamily: "'Pathway Extreme', 'Plus Jakarta Sans', sans-serif" }}
            >
              <span className="block">Growing</span>
              <span className="block">through</span>
              <span className="block bg-gradient-to-r from-rose-400 via-red-500 to-rose-300 bg-clip-text text-transparent">
                doing.
              </span>
            </h2>

            <p className="text-slate-400 text-sm sm:text-[15px] leading-relaxed max-w-sm font-medium">
              Learning, unlearning and figuring things out.
            </p>
          </div>

          {/* Smooth Curve Trajectory Card (second on mobile, right on desktop, no dotted lines) */}
          <div className="lg:col-span-8 order-2 lg:order-2">
            <div
              className="relative rounded-2xl border border-slate-800/90 bg-[#0d121c]/90 backdrop-blur-sm overflow-hidden shadow-2xl"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
            >
              {/* Top Bar + Active Experience Title displayed on top */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 px-5 sm:px-7 pt-5 sm:pt-6 pb-2 min-h-[104px] sm:min-h-[96px]">
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400">
                    Career &amp; Leadership Trajectory
                  </p>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="mt-1.5"
                    >
                      <h3
                        className="text-xl sm:text-2xl font-bold text-white leading-tight"
                        style={{ fontFamily: "'Averia Serif Libre', Georgia, serif" }}
                      >
                        {active.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-400 mt-0.5">
                        {active.org}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-rose-500/12 border border-rose-500/30 text-rose-300">
                    {active.period}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-slate-300">
                    {active.category}
                  </span>
                </div>
              </div>

              {/* Curve SVG (clean, zero dotted/dashed lines) with description overlaid inside the red fill */}
              <div className="relative w-full pt-2">
                <svg
                  viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                  className="w-full h-[210px] sm:h-[250px] block select-none"
                  role="img"
                  aria-label="Career and leadership growth curve"
                >
                  <defs>
                    <linearGradient id="expRedAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#c81e2b" stopOpacity="0.48" />
                      <stop offset="65%" stopColor="#9f1239" stopOpacity="0.26" />
                      <stop offset="100%" stopColor="#881337" stopOpacity="0.14" />
                    </linearGradient>
                  </defs>

                  {/* Filled red gradient area */}
                  <path d={areaPath} fill="url(#expRedAreaGrad)" />

                  {/* Smooth ascending curve stroke */}
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />

                  {/* Interactive milestone dots */}
                  {points.map((pt, i) => {
                    const isActive = i === activeIndex;
                    return (
                      <g
                        key={milestones[i].id}
                        className="cursor-pointer"
                        onMouseEnter={() => setActiveIndex(i)}
                        onClick={() => setActiveIndex(i)}
                      >
                        {/* Generous invisible hit area */}
                        <circle cx={pt.x} cy={pt.y} r={24} fill="transparent" />

                        {isActive && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={16}
                            fill="#dc2626"
                            fillOpacity={0.25}
                          />
                        )}

                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isActive ? 7.5 : 5.5}
                          fill={isActive ? "#dc2626" : "#0d121c"}
                          stroke={isActive ? "#fecaca" : "#f87171"}
                          strokeWidth={isActive ? 2.5 : 2}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Description: sits below curve on mobile (unobstructed curve), inside red fill on desktop */}
                <div className="sm:pointer-events-none sm:absolute sm:inset-x-0 sm:bottom-5 px-5 sm:px-9 pb-4 sm:pb-0 pt-2 sm:pt-0 flex flex-col items-start sm:items-end text-left sm:text-right bg-rose-950/20 sm:bg-transparent border-t border-rose-500/15 sm:border-t-0">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`desc-${active.id}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="max-w-md sm:max-w-lg sm:rounded-lg sm:px-3 sm:py-1.5"
                    >
                      <p className="text-xs sm:text-[13.5px] font-medium text-rose-50/95 leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)]">
                        {active.description}
                      </p>
                      <div className="flex flex-wrap justify-start sm:justify-end gap-1.5 mt-2">
                        {active.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-black/35 border border-rose-300/25 text-rose-100/90"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Clean interactive date strip below the curve (full 4-digit year, horizontally scrollable on mobile) */}
              <div className="flex sm:grid sm:grid-cols-7 overflow-x-auto scrollbar-none border-t border-slate-800/80 bg-slate-950/60 px-2 sm:px-4 py-2.5 gap-1.5 sm:gap-1">
                {milestones.map((m, i) => {
                  const isActive = i === activeIndex;
                  return (
                    <button
                      key={`date-${m.id}`}
                      type="button"
                      onMouseEnter={() => setActiveIndex(i)}
                      onClick={() => setActiveIndex(i)}
                      className={`text-[10.5px] sm:text-[11px] font-mono px-2.5 sm:px-0 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 text-center ${
                        isActive
                          ? "text-rose-400 font-bold bg-rose-500/12"
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {m.shortDate}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
