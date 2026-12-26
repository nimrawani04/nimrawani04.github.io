import { useReducedMotion } from "framer-motion";
import { Code2, Brain, Database } from "lucide-react";

export interface SkillBadgeItem {
  code: string;
  name: string;
  bg: string;
  fg?: string;
}

export interface SkillMarqueeGroup {
  icon: "code" | "brain" | "database";
  title: string;
  direction?: "left" | "right";
  durationSec?: number;
  items: SkillBadgeItem[];
}

const GROUP_ICONS = {
  code: Code2,
  brain: Brain,
  database: Database,
};

export const defaultSkillGroups: SkillMarqueeGroup[] = [
  {
    icon: "code",
    title: "Languages & Frameworks",
    direction: "left",
    durationSec: 26,
    items: [
      { code: "PY", name: "Python", bg: "#3776ab", fg: "#ffffff" },
      { code: "C", name: "C", bg: "#0369a1", fg: "#ffffff" },
      { code: "C++", name: "C++", bg: "#2563eb", fg: "#ffffff" },
      { code: "JS", name: "JavaScript", bg: "#f7df1e", fg: "#111827" },
      { code: "TS", name: "TypeScript", bg: "#3178c6", fg: "#ffffff" },
      { code: "HTML", name: "HTML", bg: "#ea580c", fg: "#ffffff" },
      { code: "CSS", name: "CSS", bg: "#2563eb", fg: "#ffffff" },
      { code: "RE", name: "React", bg: "#38bdf8", fg: "#0f172a" },
      { code: "ND", name: "Node.js", bg: "#68a063", fg: "#ffffff" },
      { code: "EX", name: "Express.js", bg: "#cbd5e1", fg: "#0f172a" },
      { code: "TW", name: "Tailwind CSS", bg: "#22d3ee", fg: "#0f172a" },
      { code: "BS", name: "Bootstrap", bg: "#7c3aed", fg: "#ffffff" },
    ],
  },
  {
    icon: "brain",
    title: "Data & Machine Learning Libraries",
    direction: "right",
    durationSec: 20,
    items: [
      { code: "PD", name: "Pandas", bg: "#ec4899", fg: "#ffffff" },
      { code: "NP", name: "NumPy", bg: "#06b6d4", fg: "#0f172a" },
      { code: "SK", name: "scikit-learn", bg: "#f59e0b", fg: "#111827" },
      { code: "PY", name: "Python", bg: "#3776ab", fg: "#ffffff" },
      { code: "PD", name: "Pandas", bg: "#ec4899", fg: "#ffffff" },
      { code: "NP", name: "NumPy", bg: "#06b6d4", fg: "#0f172a" },
      { code: "SK", name: "scikit-learn", bg: "#f59e0b", fg: "#111827" },
    ],
  },
  {
    icon: "database",
    title: "Databases, Deployment & Tools",
    direction: "left",
    durationSec: 22,
    items: [
      { code: "PG", name: "PostgreSQL", bg: "#336791", fg: "#ffffff" },
      { code: "SQL", name: "MySQL", bg: "#00758f", fg: "#ffffff" },
      { code: "VC", name: "Vercel", bg: "#f8fafc", fg: "#0f172a" },
      { code: "NF", name: "Netlify", bg: "#14b8a6", fg: "#0f172a" },
      { code: "GT", name: "Git", bg: "#f97316", fg: "#ffffff" },
      { code: "VSC", name: "VS Code", bg: "#007acc", fg: "#ffffff" },
      { code: "GH", name: "GitHub", bg: "#e2e8f0", fg: "#0f172a" },
      { code: "EMB", name: "Embedded Systems", bg: "#fbbf24", fg: "#111827" },
      { code: "ARD", name: "Arduino", bg: "#06b6d4", fg: "#0f172a" },
    ],
  },
];

interface BendingSkillsMarqueeProps {
  groups?: SkillMarqueeGroup[];
}

export const BendingSkillsMarquee = ({
  groups = defaultSkillGroups,
}: BendingSkillsMarqueeProps) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="space-y-6 py-1">
      <style>{`
        @keyframes skill-marquee-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes skill-marquee-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .skill-marquee-track:hover .skill-marquee-inner {
          animation-play-state: paused;
        }
      `}</style>

      {groups.map((group) => {
        const animName =
          group.direction === "right"
            ? "skill-marquee-right"
            : "skill-marquee-left";
        const doubled = [...group.items, ...group.items];

        const Icon = GROUP_ICONS[group.icon];

        return (
          <div key={group.title} className="space-y-2.5">
            {/* Centered Category Heading */}
            <h4 className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-slate-200 font-mono">
              <Icon className="w-4 h-4 text-cyan-400" strokeWidth={1.75} />
              <span>{group.title}</span>
            </h4>

            {/* Marquee Track with top accent bar & side fades */}
            <div className="skill-marquee-track relative w-full overflow-hidden bg-slate-950/75 border-y border-pink-500/35 py-2.5">
              {/* Crisp top accent hairline matching reference */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-pink-500/90 via-cyan-400/75 to-pink-500/90"
              />
              {/* Side fade masks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-slate-950 to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-slate-950 to-transparent z-10"
              />

              <div
                className={`skill-marquee-inner flex w-max items-center gap-3 ${
                  prefersReducedMotion ? "flex-wrap justify-center w-full px-3" : ""
                }`}
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        animation: `${animName} ${group.durationSec ?? 26}s linear infinite`,
                      }
                }
              >
                {(prefersReducedMotion ? group.items : doubled).map((skill, idx) => (
                  <div
                    key={`${group.title}-${skill.name}-${idx}`}
                    className="flex items-center gap-2 rounded-[4px] border border-pink-400/55 bg-[#090d16] px-2.5 py-1.5 shadow-[0_0_12px_rgba(236,72,153,0.12)] hover:border-cyan-400/80 hover:bg-slate-900 transition-colors flex-shrink-0"
                  >
                    <span
                      className="inline-flex items-center justify-center rounded-[3px] px-1.5 py-0.5 text-[10px] font-black font-mono leading-none tracking-tight min-w-[24px]"
                      style={{
                        backgroundColor: skill.bg,
                        color: skill.fg ?? "#ffffff",
                      }}
                    >
                      {skill.code}
                    </span>
                    <span className="text-xs font-semibold font-mono text-slate-100 whitespace-nowrap tracking-tight">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
