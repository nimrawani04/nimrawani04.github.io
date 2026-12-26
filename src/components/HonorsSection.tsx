import { Trophy, Sparkles, Code2, Zap, Bot, Award, Target } from "lucide-react";
import { motion } from "framer-motion";

const awards = [
  {
    title: "1st Position – Logo Designing",
    event: "Cyber Conclave 2025, CUK",
    desc: "Recognized for creative vision, branding principles, and visual layout structures. Demonstrated an exceptional ability to translate complex conceptual ideas into cohesive, minimalist graphic representations that effectively captured the event's core technological theme.",
    icon: Trophy,
  },
  {
    title: "1st Position – Open Build Challenge",
    event: "FOSS NIT Srinagar & FOSS United",
    desc: "Collaborative building challenge focusing on open source technology stack implementation under tight deadlines. Engineered an innovative solution with a highly optimized architecture, showcasing strong problem-solving skills and effective team synchronization.",
    icon: Code2,
  },
  {
    title: "1st Position – SynerTech 2026",
    event: "Kashmir College of Eng. & Tech.",
    desc: "Developed a CRM-based Academic Management Portal with AI chat helper and fully-functional Android companion. Integrated seamless cross-platform syncing and intelligent automation to streamline university administrative workflows efficiently.",
    icon: Zap,
  },
  {
    title: "2nd Position – Cursor Kashmir Hackathon",
    event: "Cursor Kashmir (Vercel v0 Track)",
    desc: "Constructed Rasta AI, an AI assistant leveraging document parsing, voice synthesis, and multi-domain models. Built a robust Retrieval-Augmented Generation pipeline tailored to assist users with accurate, context-aware insights in real-time.",
    icon: Bot,
  },
  {
    title: "4th Rank – Portfolio BuildSprint 1.0",
    event: "Girls Leading Tech (EmpowerHer 2.0)",
    desc: "Honored for excellence in coding, responsive design patterns, and creative presentation. Delivered a high-performance web portfolio that balanced aesthetic appeal with strict web accessibility standards and semantic structural integrity.",
    icon: Award,
  },
];

const participations = [
  {
    title: "Standard-a-Thon Hackathon",
    event: "FOSS Club, NIT Srinagar",
    desc: "Developed BIS AI, an AI-powered assistant with RAG pipeline, multilingual support, and offline accessibility.",
    icon: Bot,
  },
  {
    title: "Coding Challenge",
    event: "Tech Summit 2025",
    desc: "Competitive coding event focused on problem-solving, logical reasoning, and teamwork.",
    icon: Code2,
  },
  {
    title: "Code Debugging Challenge",
    event: "Cyber Conclave 2025, CUK",
    desc: "Solved debugging challenges in C, emphasizing analytical thinking and error resolution.",
    icon: Zap,
  },
  {
    title: "Technical Treasure Hunt",
    event: "Cyber Conclave 2025, CUK",
    desc: "Team-based challenge requiring decision-making, time management, and critical thinking.",
    icon: Target,
  },
  {
    title: "National Tech Day Coding",
    event: "National Tech Day 2024",
    desc: "Competitive coding event focused on problem-solving, debugging, and logical reasoning under time constraints.",
    icon: Award,
  },
];

export const HonorsSection = () => {
  return (
    <section
      id="honors"
      className="relative py-16 sm:py-24 bg-[#090D14] w-full overflow-hidden text-left border-t border-slate-800/70"
      style={{ fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[300px] bg-amber-500/7 blur-[120px] rounded-full" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* LEFT: HONORS / WINS */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4 rounded-2xl border border-slate-800/80 bg-[#0d121c]/85 backdrop-blur-sm p-5 flex flex-col gap-3"
          >
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800/70">
              <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/25">
                <Trophy className="w-4 h-4 text-amber-400" strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.06em] text-slate-100">
                  Honors &amp; Wins
                </h3>
                <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400 mt-0.5">
                  Rankings &amp; podium finishes
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {awards.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group p-3 rounded-xl bg-slate-900/60 border border-slate-800/70 hover:border-amber-500/35 hover:bg-slate-900 transition-all flex items-start gap-3"
                  >
                    <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-400 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-amber-500/15 transition-colors">
                      <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <h4
                        className="text-[13px] font-bold text-slate-100 group-hover:text-amber-300 transition-colors leading-snug"
                        style={{ fontFamily: "'Averia Serif Libre', Georgia, serif" }}
                      >
                        {item.title}
                      </h4>
                      <p className="text-[9.5px] font-mono font-semibold uppercase tracking-[0.14em] text-amber-400/85">
                        {item.event}
                      </p>
                      <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* MIDDLE: TAGLINE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 text-right lg:text-center px-2 py-4 lg:py-0 space-y-5 order-first lg:order-none flex flex-col items-end lg:items-center"
          >
            <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-amber-400 font-semibold">
              03 &mdash; HONORS &amp; ACHIEVEMENTS
            </div>

            <h2
              className="text-[clamp(2.1rem,3.6vw,3.15rem)] font-black uppercase tracking-[-0.03em] leading-[0.95] text-white"
              style={{
                fontFamily: "'Pathway Extreme', 'Plus Jakarta Sans', sans-serif",
              }}
            >
              <span className="block">Moments</span>
              <span className="block">that made</span>
              <span className="block bg-gradient-to-r from-yellow-300 via-amber-400 to-blue-400 bg-clip-text text-transparent">
                the effort
              </span>
              <span className="block">worth it.</span>
            </h2>

            <div className="lg:mx-auto h-px w-20 bg-gradient-to-r from-transparent to-amber-400/70 lg:from-transparent lg:via-amber-400/70 lg:to-transparent" />

            <p className="text-slate-400 text-sm sm:text-[15px] leading-relaxed max-w-xs lg:mx-auto font-medium">
              The moments between trying and achieving.
            </p>
          </motion.div>

          {/* RIGHT: ACHIEVEMENTS / PARTICIPATIONS */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-4 rounded-2xl border border-slate-800/80 bg-[#0d121c]/85 backdrop-blur-sm p-5 flex flex-col gap-3"
          >
            <div className="flex items-center gap-3 pb-3 border-b border-slate-800/70">
              <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/25">
                <Sparkles className="w-4 h-4 text-cyan-400" strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.06em] text-slate-100">
                  Achievements
                </h3>
                <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400 mt-0.5">
                  Hackathons &amp; technical contests
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {participations.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group p-3 rounded-xl bg-slate-900/60 border border-slate-800/70 hover:border-cyan-500/35 hover:bg-slate-900 transition-all flex items-start gap-3"
                  >
                    <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-cyan-500/15 transition-colors">
                      <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <h4
                        className="text-[13px] font-bold text-slate-100 group-hover:text-cyan-300 transition-colors leading-snug"
                        style={{ fontFamily: "'Averia Serif Libre', Georgia, serif" }}
                      >
                        {item.title}
                      </h4>
                      <p className="text-[9.5px] font-mono font-semibold uppercase tracking-[0.14em] text-cyan-400/85">
                        {item.event}
                      </p>
                      <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
