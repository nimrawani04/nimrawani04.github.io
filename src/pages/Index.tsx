import { lazy, Suspense, useState, useEffect } from "react";
import { Dock } from "@/components/Dock";
import { Button } from "@/components/ui/button";
import { Folder } from "@/components/Folder";
import { ProjectMarquee } from "@/components/ProjectMarquee";
import { ExperienceTrajectory } from "@/components/ExperienceTrajectory";
import { HonorsSection } from "@/components/HonorsSection";
import { PixelMagnetCursor } from "@/components/PixelMagnetCursor";
import { BentoGrid } from "@/components/BentoGrid";
import { ActivityHeatmap } from "@/components/ActivityHeatmap";
import { MacDesktop } from "@/components/MacDesktop";
import {
  Home,
  User,
  Briefcase,
  Code,
  Award,
  Mail,
  ExternalLink,
  Download,
  Gamepad2,
  Car,
  FolderOpen,
  GraduationCap,
  ShoppingBag,
  Globe,
  ClipboardList,
  BookOpen,
  ShieldCheck,
  Map,
  Cpu,
  Image,
  Laptop,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const CookingGame = lazy(() => import("@/components/CookingGame"));

const CityQuest = lazy(() => import("@/components/CityQuest"));

const BugDungeon = lazy(() => import("@/components/BugDungeon"));

const MemoryLab = lazy(() => import("@/components/MemoryLab"));

const EducationCampus = lazy(() => import("@/components/EducationCampus"));

const Index = () => {
  const [showGame, setShowGame] = useState(() => new URLSearchParams(window.location.search).has("kitchen") || new URLSearchParams(window.location.search).has("kitchengame"));
  const [showCityQuest, setShowCityQuest] = useState(() => new URLSearchParams(window.location.search).has("city") || new URLSearchParams(window.location.search).has("cityquest"));
  const [showBugDungeon, setShowBugDungeon] = useState(() => new URLSearchParams(window.location.search).has("dungeon") || new URLSearchParams(window.location.search).has("bugdungeon"));
  const [showMemoryLab, setShowMemoryLab] = useState(() => new URLSearchParams(window.location.search).has("memory") || new URLSearchParams(window.location.search).has("memorylab"));
  const [showEducationCampus, setShowEducationCampus] = useState(() => new URLSearchParams(window.location.search).has("education") || new URLSearchParams(window.location.search).has("campus"));
  const [showArcadeHub, setShowArcadeHub] = useState(false);
  const [isAboutFolderOpen, setIsAboutFolderOpen] = useState(false);

  const [isMobileScreen, setIsMobileScreen] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth < 1024 || (window.innerHeight > window.innerWidth && window.innerWidth < 1024);
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobileScreen(window.innerWidth < 1024 || (window.innerHeight > window.innerWidth && window.innerWidth < 1024));
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, []);

  // Default view: Classic portfolio (optional ?view=mac on large screens >= 1024px)
  const [viewMode, handleSetViewMode] = useState<"mac" | "classic">(
    () => {
      const v = new URLSearchParams(window.location.search).get("view");
      const smallScreen =
        typeof window !== "undefined" &&
        (window.innerWidth < 1024 || (window.innerHeight > window.innerWidth && window.innerWidth < 1024));
      if (v === "mac" && !smallScreen) return "mac";
      return "classic";
    }
  );

  // Enforce screen-size view constraints:
  // - Small screens (< 1024px): no Mac view
  useEffect(() => {
    if (isMobileScreen && viewMode === "mac") {
      handleSetViewMode("classic");
    }
  }, [isMobileScreen, viewMode]);

  // Reset scroll and disable main body scrolling when in mac view or a game is active
  useEffect(() => {
    const isAnyGameActive = showGame || showCityQuest || showBugDungeon || showMemoryLab || showEducationCampus;
    if (isAnyGameActive || viewMode === "mac") {
      window.scrollTo(0, 0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showGame, showCityQuest, showBugDungeon, showMemoryLab, showEducationCampus, viewMode]);

  const dockItems = [
    { icon: <Home className="w-5 h-5" />, label: "Home", href: "#hero" },
    {
      icon: <User className="w-5 h-5" />,
      label: "About",
      onClick: () => setIsAboutFolderOpen(true)
    },
    {
      icon: <Code className="w-5 h-5" />,
      label: "Projects",
      href: "#projects",
    },
    {
      icon: <Briefcase className="w-5 h-5" />,
      label: "Experience",
      href: "#experience",
    },
    {
      icon: <Award className="w-5 h-5" />,
      label: "Honors",
      href: "#honors",
    },
    {
      icon: <GraduationCap className="w-5 h-5" />,
      label: "Journey",
      href: "#journey",
    },
    { icon: <Mail className="w-5 h-5" />, label: "Contact", href: "#contact" },
    ...(isMobileScreen
      ? []
      : [
        {
          icon: <Laptop className="w-5 h-5" />,
          label: "MacBook View",
          onClick: () => handleSetViewMode("mac"),
        },
        {
          icon: <Gamepad2 className="w-5 h-5" />,
          label: "Arcade",
          onClick: () => setShowArcadeHub(true),
        },
      ]),
  ];

  const handleClick = () => {
    window.open("/nimrawani_Resume.pdf");
  };

  const backToArcadeButton = (onBackToArcade: () => void) => (
    <button
      type="button"
      onClick={onBackToArcade}
      className="fixed bottom-5 left-5 z-[120] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0d121c]/90 hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-400/60 text-slate-200 hover:text-cyan-300 text-xs font-mono font-semibold uppercase tracking-[0.14em] backdrop-blur-md shadow-xl transition-all"
      style={{ fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      <Gamepad2 className="w-3.5 h-3.5" strokeWidth={1.75} />
      <span>Back to Arcade</span>
    </button>
  );

  if (showEducationCampus) {
    const goBack = () => { setShowEducationCampus(false); setShowArcadeHub(true); };
    return (
      <>
        <Suspense fallback={<main className="portfolio-intro" role="status">Opening game…</main>}>
          <EducationCampus onBack={goBack} />
        </Suspense>
        {backToArcadeButton(goBack)}
      </>
    );
  }
  if (showMemoryLab) {
    const goBack = () => { setShowMemoryLab(false); setShowArcadeHub(true); };
    return (
      <>
        <Suspense fallback={<main className="portfolio-intro" role="status">Opening game…</main>}>
          <MemoryLab onBack={goBack} />
        </Suspense>
        {backToArcadeButton(goBack)}
      </>
    );
  }
  if (showBugDungeon) {
    const goBack = () => { setShowBugDungeon(false); setShowArcadeHub(true); };
    return (
      <>
        <Suspense fallback={<main className="portfolio-intro" role="status">Opening game…</main>}>
          <BugDungeon onBack={goBack} />
        </Suspense>
        {backToArcadeButton(goBack)}
      </>
    );
  }
  if (showCityQuest) {
    const goBack = () => { setShowCityQuest(false); setShowArcadeHub(true); };
    return (
      <>
        <Suspense fallback={<main className="portfolio-intro" role="status">Opening game…</main>}>
          <CityQuest onBack={goBack} />
        </Suspense>
        {backToArcadeButton(goBack)}
      </>
    );
  }
  if (showGame) {
    const goBack = () => { setShowGame(false); setShowArcadeHub(true); };
    return (
      <>
        <Suspense fallback={<main className="portfolio-intro" role="status">Opening game…</main>}>
          <CookingGame onBack={goBack} />
        </Suspense>
        {backToArcadeButton(goBack)}
      </>
    );
  }

  return (
    <div className={`relative ${viewMode === "mac" ? "h-screen w-screen overflow-hidden" : "min-h-screen overflow-x-clip"}`}>
      {/* 1. Pink MacBook Desktop View */}
      {viewMode === "mac" ? (
        <MacDesktop
          onOpenArcadeHub={() => setShowArcadeHub(true)}
          onSwitchToClassic={() => handleSetViewMode("classic")}
        />
      ) : (
        /* 2. Classic Portfolio */
        <div className="relative min-h-screen pb-32 overflow-x-clip bg-[#090D14]" style={{ overflowX: "clip" }}>
          <PixelMagnetCursor />

          <div className="relative z-10">
            {/* Hero Section — Seamless 00 editorial layout matching 01–05 */}
            <section
              id="hero"
              className="relative min-h-[100svh] flex items-center bg-[#090D14] px-5 sm:px-8 lg:px-12 py-20 overflow-hidden"
            >
              {/* Subtle matching ambient gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[560px] h-[340px] rounded-full blur-[130px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(34,211,238,0.14) 0%, rgba(16,185,129,0.07) 48%, transparent 75%)",
                }}
              />

              <div className="relative z-10 w-full max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                  {/* Left: Animated Editorial Headline */}
                  <div className="lg:col-span-7 text-left space-y-6">
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-cyan-400 font-semibold"
                    >
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      <span>00 &mdash; Nimra Wani &middot; Portfolio</span>
                    </motion.div>

                    <h1
                      aria-label="NIMRA WANI."
                      className="text-[clamp(3.8rem,10.5vw,8rem)] font-black uppercase tracking-[-0.04em] leading-[0.88] text-white"
                      style={{
                        fontFamily: "'Pathway Extreme', 'Plus Jakarta Sans', sans-serif",
                      }}
                    >
                      <span className="block overflow-hidden pb-1">
                        {"NIMRA".split("").map((char, i) => (
                          <motion.span
                            key={`n-${i}`}
                            aria-hidden="true"
                            className="inline-block will-change-transform"
                            initial={{ y: "-110%", opacity: 0, rotate: i % 2 === 0 ? -8 : 8 }}
                            animate={{ y: "0%", opacity: 1, rotate: 0 }}
                            transition={{
                              delay: 0.04 + i * 0.05,
                              type: "spring",
                              stiffness: 240,
                              damping: 20,
                              mass: 0.9,
                            }}
                          >
                            {char}
                          </motion.span>
                        ))}
                      </span>
                      <span className="block overflow-hidden pb-1">
                        {"WANI.".split("").map((char, i) => (
                          <motion.span
                            key={`w-${i}`}
                            aria-hidden="true"
                            className="inline-block will-change-transform bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent"
                            initial={{ y: "-110%", opacity: 0, rotate: i % 2 === 0 ? 8 : -8 }}
                            animate={{ y: "0%", opacity: 1, rotate: 0 }}
                            transition={{
                              delay: 0.2 + i * 0.05,
                              type: "spring",
                              stiffness: 240,
                              damping: 20,
                              mass: 0.9,
                            }}
                          >
                            {char}
                          </motion.span>
                        ))}
                      </span>
                    </h1>

                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="text-sm sm:text-base md:text-lg text-slate-400 max-w-md leading-relaxed font-medium"
                    >
                      CS undergrad turning ideas into full-stack systems, AI assistants &amp; research.
                    </motion.p>
                  </div>

                  {/* Right: Matching Dark Card with Profile Meta + Quick Links */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-5"
                  >
                    <div className="rounded-2xl border border-slate-800/85 bg-[#0d121c]/90 backdrop-blur-sm p-5 sm:p-7 shadow-2xl space-y-5">
                      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                        <div className="space-y-0.5">
                          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400">
                            Based in Srinagar, J&amp;K
                          </p>
                          <p className="text-sm sm:text-base font-bold text-white">
                            Full-Stack &amp; AI/ML Developer
                          </p>
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-emerald-500/12 border border-emerald-500/30 text-emerald-300 font-semibold">
                          Open to Work
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5 text-left">
                        <div className="rounded-xl border border-slate-800/75 bg-slate-900/50 p-3">
                          <p className="text-[9.5px] font-mono uppercase tracking-wider text-slate-500">
                            Degree
                          </p>
                          <p className="text-xs font-bold text-slate-100 mt-0.5">B.Tech CSE</p>
                        </div>
                        <div className="rounded-xl border border-slate-800/75 bg-slate-900/50 p-3">
                          <p className="text-[9.5px] font-mono uppercase tracking-wider text-slate-500">
                            Projects
                          </p>
                          <p className="text-xs font-bold text-cyan-300 mt-0.5">12+ Builds</p>
                        </div>
                        <div className="rounded-xl border border-slate-800/75 bg-slate-900/50 p-3">
                          <p className="text-[9.5px] font-mono uppercase tracking-wider text-slate-500">
                            Research
                          </p>
                          <p className="text-xs font-bold text-emerald-300 mt-0.5">2 Ongoing</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        <a
                          href="https://github.com/nimrawani04"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button
                            size="lg"
                            className="w-full h-11 gap-2 px-4 text-xs sm:text-sm font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 border border-cyan-300/40 hover:shadow-[0_0_24px_rgba(34,211,238,0.35)] transition-all"
                          >
                            <FaGithub className="w-4 h-4" />
                            GitHub
                          </Button>
                        </a>
                        <a
                          href="https://www.linkedin.com/in/nimra-wani"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button
                            variant="outline"
                            size="lg"
                            className="w-full h-11 gap-2 px-4 text-xs sm:text-sm font-semibold border-slate-700 bg-slate-900/60 text-slate-200 hover:border-cyan-400/70 hover:bg-cyan-500/12 hover:text-cyan-200 transition-all"
                          >
                            <FaLinkedin className="w-4 h-4" />
                            LinkedIn
                          </Button>
                        </a>
                        <Button
                          onClick={handleClick}
                          variant="outline"
                          size="lg"
                          className="w-full h-11 gap-2 px-4 text-xs sm:text-sm font-semibold border-slate-700 bg-slate-900/60 text-slate-200 hover:border-emerald-400/70 hover:bg-emerald-500/12 hover:text-emerald-200 transition-all"
                        >
                          <Download className="w-4 h-4" />
                          Resume
                        </Button>
                        <Button
                          onClick={() => setIsAboutFolderOpen(true)}
                          variant="outline"
                          size="lg"
                          className="w-full h-11 gap-2 px-4 text-xs sm:text-sm font-bold border-cyan-500/35 bg-cyan-500/10 text-cyan-300 hover:border-cyan-400 hover:bg-cyan-500/20 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all"
                        >
                          <FolderOpen className="w-4 h-4" />
                          About Me
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            <Folder isOpen={isAboutFolderOpen} onClose={() => setIsAboutFolderOpen(false)} />

            {/* Projects Section */}
            <ProjectMarquee
              onOpenCookingGame={() => setShowGame(true)}
              onOpenMemoryLab={() => setShowMemoryLab(true)}
              onOpenBugDungeon={() => setShowBugDungeon(true)}
              onOpenCityQuest={() => setShowCityQuest(true)}
              onOpenEducationCampus={() => setShowEducationCampus(true)}
            />

            {/* Experience Trajectory Section */}
            <ExperienceTrajectory />

            {/* Honors & Achievements Section */}
            <HonorsSection />

            {/* Education & Credentials Section */}
            <section
              id="journey"
              className="relative py-16 sm:py-24 px-5 sm:px-8 lg:px-12 bg-[#090D14] w-full overflow-hidden text-left border-t border-slate-800/70"
            >
              {/* Subtle ambient glow */}
              <div className="pointer-events-none absolute top-1/2 left-1/3 -translate-y-1/2 w-[520px] h-[280px] bg-pink-500/7 blur-[120px] rounded-full" />

              <div className="max-w-[1440px] mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                  {/* Education + Verified Credentials (second on mobile, right on desktop) */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55 }}
                    className="lg:col-span-8 order-2 lg:order-2"
                  >
                    <BentoGrid />
                  </motion.div>

                  {/* Editorial Tagline (first on mobile, left on desktop) */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: 0.08 }}
                    className="lg:col-span-4 order-1 lg:order-1 space-y-5 text-left flex flex-col items-start"
                  >
                    <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-pink-500 font-semibold">
                      04 &mdash; EDUCATION &amp; CREDENTIALS
                    </div>

                    <h2
                      className="text-[clamp(2.2rem,4.2vw,3.55rem)] font-black uppercase tracking-[-0.03em] leading-[0.94] text-white"
                      style={{
                        fontFamily: "'Pathway Extreme', 'Plus Jakarta Sans', sans-serif",
                      }}
                    >
                      <span className="block">Proof that</span>
                      <span className="block bg-gradient-to-r from-pink-600 via-rose-500 to-orange-400 bg-clip-text text-transparent">
                        learning
                      </span>
                      <span className="block">never</span>
                      <span className="block">stops.</span>
                    </h2>

                    <p className="text-slate-400 text-sm sm:text-[15px] leading-relaxed max-w-sm font-medium">
                      Because there is always more to know.
                    </p>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-20 sm:py-24 px-5 sm:px-8 lg:px-12 bg-[#090D14] border-t border-slate-800/70">
              <div className="max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                  {/* Tagline + Socials (first on mobile, right on desktop) */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55 }}
                    className="lg:col-span-5 order-1 lg:order-2 text-right space-y-6 flex flex-col items-end"
                  >
                    <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-purple-400 font-semibold">
                      05 &mdash; CONTACT
                    </div>

                    <h2
                      className="text-[clamp(2.2rem,4.4vw,3.65rem)] font-black uppercase tracking-[-0.03em] leading-[0.94] text-white"
                      style={{ fontFamily: "'Pathway Extreme', 'Plus Jakarta Sans', sans-serif" }}
                    >
                      <span className="block">Elsewhere</span>
                      <span className="block">on the</span>
                      <span className="block bg-gradient-to-r from-purple-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                        internet.
                      </span>
                    </h2>

                    <p className="text-sm sm:text-[15px] text-slate-400 leading-relaxed max-w-md font-medium">
                      For enquiries, collaborations, opportunities or anything in between, here's where you can find me.
                    </p>

                    {/* Socials */}
                    <div className="flex flex-col gap-2.5 pt-1 w-full items-stretch sm:items-end">
                      <div className="grid grid-cols-[1.55fr_1fr] sm:flex sm:flex-nowrap gap-2.5 justify-end w-full sm:w-auto">
                        <a href="mailto:nimrawani04@gmail.com" className="min-w-0">
                          <Button
                            size="lg"
                            className="w-full sm:w-auto gap-1.5 sm:gap-2 text-[11px] sm:text-base px-3 sm:px-6 font-bold bg-purple-600 hover:bg-purple-500 text-white border border-purple-400/40 hover:shadow-[0_0_24px_rgba(168,85,247,0.45)] transition-all whitespace-nowrap"
                          >
                            <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                            <span className="truncate">nimrawani04@gmail.com</span>
                          </Button>
                        </a>
                        <a
                          href="/nimrawani_Resume.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-w-0"
                        >
                          <Button
                            variant="outline"
                            size="lg"
                            className="w-full sm:w-auto gap-1.5 sm:gap-2 px-3 sm:px-5 text-[11px] sm:text-base font-bold border-purple-500/40 text-purple-200 hover:border-purple-400 hover:bg-purple-500/20 hover:text-white hover:shadow-[0_0_18px_rgba(168,85,247,0.3)] transition-all whitespace-nowrap"
                          >
                            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                            <span>Resume PDF</span>
                          </Button>
                        </a>
                      </div>

                      <div className="grid grid-cols-2 sm:flex sm:flex-nowrap gap-2.5 justify-end w-full sm:w-auto">
                        <a
                          href="https://github.com/nimrawani04"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-w-0"
                        >
                          <Button
                            variant="outline"
                            size="lg"
                            className="w-full sm:w-auto gap-1.5 sm:gap-2 px-2.5 sm:px-5 text-[10.5px] sm:text-sm font-semibold border-slate-700 hover:border-purple-400/70 hover:bg-purple-500/15 hover:text-purple-200 hover:shadow-[0_0_18px_rgba(168,85,247,0.28)] transition-all whitespace-nowrap"
                          >
                            <FaGithub className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                            <span className="truncate">github.com/nimrawani04</span>
                          </Button>
                        </a>
                        <a
                          href="https://www.linkedin.com/in/nimra-wani"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-w-0"
                        >
                          <Button
                            variant="outline"
                            size="lg"
                            className="w-full sm:w-auto gap-1.5 sm:gap-2 px-2.5 sm:px-5 text-[10.5px] sm:text-sm font-semibold border-slate-700 hover:border-purple-400/70 hover:bg-purple-500/15 hover:text-purple-200 hover:shadow-[0_0_18px_rgba(168,85,247,0.28)] transition-all whitespace-nowrap"
                          >
                            <FaLinkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                            <span className="truncate">linkedin.com/in/nimra-wani</span>
                          </Button>
                        </a>
                      </div>
                    </div>
                  </motion.div>

                  {/* GitHub Activity Chart (second on mobile, left on desktop) */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: 0.08 }}
                    className="lg:col-span-7 order-2 lg:order-1 w-full"
                  >
                    <ActivityHeatmap />
                  </motion.div>
                </div>
              </div>
            </section>
          </div >
        </div>
      )}

      {showArcadeHub && (
        <div
          className="fixed inset-0 z-50 flex sm:items-center items-start justify-center bg-[#06090f]/88 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          onClick={() => setShowArcadeHub(false)}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl bg-[#0d121c] border border-slate-800/90 rounded-2xl shadow-2xl p-6 sm:p-8 overflow-hidden text-left my-6 sm:my-0"
            style={{ fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif" }}
          >
            {/* Top hairline accent bar matching the rest of the site */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-400 opacity-75"
            />

            {/* Ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[200px] bg-cyan-500/8 blur-[100px] rounded-full"
            />

            {/* Header */}
            <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800/80 pb-6 mb-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.22em] text-cyan-400 font-semibold">
                  <Gamepad2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Interactive Sandbox &middot; 5 Modes</span>
                </div>
                <h2
                  className="text-3xl sm:text-4xl font-black uppercase tracking-[-0.03em] leading-[0.95] text-white"
                  style={{ fontFamily: "'Pathway Extreme', 'Plus Jakarta Sans', sans-serif" }}
                >
                  Nimra&apos;s{" "}
                  <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent">
                    Arcade.
                  </span>
                </h2>
                <p className="text-slate-400 text-xs sm:text-sm max-w-xl leading-relaxed">
                  Explore my skills, projects, certifications, and academic journey through five interactive mini-worlds.
                </p>
              </div>

              <button
                onClick={() => setShowArcadeHub(false)}
                aria-label="Close Arcade"
                className="absolute sm:static top-0 right-0 h-9 px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-1.5"
              >
                <span>Close</span>
              </button>
            </div>

            {/* Game Selector Grid */}
            <div className="relative grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
              {[
                {
                  id: "kitchen",
                  num: "01",
                  title: "Nimra's Kitchen",
                  tag: "Interactive Cooker",
                  desc: "Select cookware, combine 22 tech stack ingredients, ignite burners, and compile recipes into project showcases.",
                  cta: "Enter Kitchen",
                  accent: "#10b981",
                  icon: Code,
                  onClick: () => { setShowGame(true); setShowArcadeHub(false); },
                },
                {
                  id: "city",
                  num: "02",
                  title: "City Quest",
                  tag: "2.5D Driving",
                  desc: "Pick a ride from the garage and cruise a neon sandbox city to discover achievements, certifications, and milestones.",
                  cta: "Drive City",
                  accent: "#22d3ee",
                  icon: Car,
                  onClick: () => { setShowCityQuest(true); setShowArcadeHub(false); },
                },
                {
                  id: "dungeon",
                  num: "03",
                  title: "Bug Dungeon",
                  tag: "Debugging Puzzle",
                  desc: "Descend into a server vault to fix infinite loops, API timeouts, CSS issues, and Git conflicts to unlock dev notes.",
                  cta: "Enter Dungeon",
                  accent: "#e11d48",
                  icon: ShieldCheck,
                  onClick: () => { setShowBugDungeon(true); setShowArcadeHub(false); },
                },
                {
                  id: "memory",
                  num: "04",
                  title: "Memory Lab",
                  tag: "Narrative Archive",
                  desc: "Walk through floating chapters of my journey — from DPS Srinagar and CUK engineering days to hackathon wins.",
                  cta: "Enter Lab",
                  accent: "#a855f7",
                  icon: BookOpen,
                  onClick: () => { setShowMemoryLab(true); setShowArcadeHub(false); },
                },
                {
                  id: "campus",
                  num: "05",
                  title: "Education Campus",
                  tag: "Campus Explorer",
                  desc: "Explore an interactive academic world spanning classrooms, engineering labs, AI stations, and leadership spaces.",
                  cta: "Enter Campus",
                  accent: "#f59e0b",
                  icon: GraduationCap,
                  onClick: () => { setShowEducationCampus(true); setShowArcadeHub(false); },
                },
              ].map((game) => {
                const Icon = game.icon;
                return (
                  <button
                    key={game.id}
                    type="button"
                    onClick={game.onClick}
                    className="group relative flex flex-col justify-between text-left rounded-xl p-4 sm:p-5 bg-slate-900/60 hover:bg-slate-900 border border-slate-800/85 transition-all duration-250 overflow-hidden cursor-pointer"
                    style={{
                      boxShadow: "0 12px 28px -18px rgba(0,0,0,0.85)",
                    }}
                  >
                    {/* Top accent line */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-0 h-[2px] opacity-40 group-hover:opacity-100 transition-opacity"
                      style={{ background: game.accent }}
                    />

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className="w-9 h-9 rounded-lg flex items-center justify-center border transition-transform group-hover:scale-105"
                          style={{
                            background: `${game.accent}18`,
                            borderColor: `${game.accent}40`,
                            color: game.accent,
                          }}
                        >
                          <Icon className="w-4 h-4" strokeWidth={1.75} />
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">
                          {game.num}
                        </span>
                      </div>

                      <span
                        className="inline-block text-[9px] font-mono uppercase tracking-[0.14em] font-semibold px-2 py-0.5 rounded border mb-2.5"
                        style={{
                          color: game.accent,
                          background: `${game.accent}14`,
                          borderColor: `${game.accent}35`,
                        }}
                      >
                        {game.tag}
                      </span>

                      <h3
                        className="text-base font-bold text-slate-100 leading-snug mb-2"
                        style={{ fontFamily: "'Averia Serif Libre', Georgia, serif" }}
                      >
                        {game.title}
                      </h3>

                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {game.desc}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                      <span
                        className="text-[11px] font-mono font-bold uppercase tracking-wider"
                        style={{ color: game.accent }}
                      >
                        {game.cta}
                      </span>
                      <ExternalLink
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: game.accent }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}

      {!showArcadeHub && viewMode === "classic" && <Dock items={dockItems} />}
    </div >
  );
};

export default Index;
