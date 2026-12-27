import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  ShoppingBag,
  Globe,
  ClipboardList,
  ShieldCheck,
  Map,
  Cpu,
  ExternalLink,
  ChevronRight,
  X,
  Heart,
  Languages,
  Car,
  Accessibility,
  Sparkles,
  Bot,
  FolderOpen,
  FlaskConical,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { ElasticProjectReel } from "./ElasticProjectReel";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  category: string;
  description: string[];
  summary: string;
  tech: string[];
  github?: string;
  link?: string;
  icon: React.ReactNode;
  color: string;
  date: string;
  authors?: string;
  guide?: string;
}

// 1. BEST / FEATURED PROJECTS (The 6 designated by the user)
const featuredProjects: ProjectItem[] = [
  {
    id: "cuk-exam",
    title: "CUK Examination Management System",
    subtitle: "Secure Examination Administration Platform",
    badge: "Security & ERP",
    category: "Web & ERP",
    summary: "Role-based exam administration system with automated paper handling workflows and Supabase RLS security.",
    description: [
      "Collaboratively developed a confidential role-based examination management platform for university faculty, department heads, and controllers.",
      "Engineered automated examination administration workflows with strict paper handling protocols to eliminate leakage risks.",
      "Implemented Supabase Row-Level Security (RLS) policies, session-based authentication, and real-time audit logging for high-stakes academic records.",
    ],
    tech: ["React", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    github: "https://github.com/nimrawani04/secure-exam-flow",
    link: "https://secure-exam-flow.vercel.app/",
    icon: <ClipboardList className="w-4 h-4" />,
    color: "#f59e0b",
    date: "Mar 2026",
  },
  {
    id: "bis-ai",
    title: "BIS AI",
    subtitle: "Product Safety & Standards Verification Assistant",
    badge: "FOSS Hackathon",
    category: "AI & ML",
    summary: "AI product verification platform with multilingual RAG queries and offline-first PWA architecture.",
    description: [
      "Built an AI-driven product verification platform inspired by Bureau of Indian Standards (BIS) to assess product authenticity and Indian compliance.",
      "Constructed a Retrieval-Augmented Generation (RAG) pipeline delivering multilingual, source-verified regulatory answers.",
      "Architected as an offline-capable Progressive Web App (PWA) with client-side caching and low-latency vector queries.",
    ],
    tech: ["React", "TypeScript", "Supabase", "PWA", "Vercel"],
    github: "https://github.com/nimrawani04/BIS-AI",
    link: "https://bis-ai.vercel.app/",
    icon: <ShieldCheck className="w-4 h-4" />,
    color: "#3b82f6",
    date: "Feb 2025",
  },
  {
    id: "2ai-conf",
    title: "2AI Conference Website",
    subtitle: "Official International Applied AI Conference",
    badge: "Public Conference",
    category: "Web & ERP",
    summary: "Official applied AI conference website with responsive speaker rosters, schedules, and paper submissions.",
    description: [
      "Served as design team lead and frontend engineer on the official website for the 2026 International Conference on Applied AI.",
      "Engineered high-performance, accessible responsive interfaces for keynote speakers, paper submissions, committee rosters, and schedules.",
      "Optimized cross-device compatibility, modern visual aesthetics, and Core Web Vitals for an international academic audience.",
    ],
    tech: ["TypeScript", "JavaScript", "CSS3", "HTML5"],
    github: "https://github.com/nimrawani04",
    link: "https://2ai-conference.org/",
    icon: <Globe className="w-4 h-4" />,
    color: "#22d3ee",
    date: "Jun 2026",
  },
  {
    id: "cuk-academics",
    title: "CUK Acadex",
    subtitle: "Full-Stack Academic Management Portal",
    badge: "University Portal",
    category: "Web & ERP",
    summary: "University-wide portal with role-based student/teacher dashboards, attendance tracking, and marks management.",
    description: [
      "Designed and deployed a university-scale academic portal featuring personalized role-based dashboards for students, teachers, and administrators.",
      "Engineered real-time modules for daily attendance tracking, internal marks management, official departmental notices, and exam workflows.",
      "Structured a normalized PostgreSQL schema on Supabase with optimistic UI updates and responsive data tables.",
    ],
    tech: ["React", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    github: "https://github.com/m4milaad/schedule-savvy-schedules",
    link: "https://ds-cuk.vercel.app/",
    icon: <GraduationCap className="w-4 h-4" />,
    color: "#4ade80",
    date: "Jan 2026",
  },
  {
    id: "gaash-ai",
    title: "GaashAI",
    subtitle: "Multilingual AI Translation & Voice Assistant",
    badge: "Regional AI & NLP",
    category: "AI & ML",
    summary: "Conversational assistant bridging Kashmiri, Urdu, and English with document OCR and speech synthesis.",
    description: [
      "Developed a multilingual conversational assistant bridging Kashmiri, Urdu, and English communication and local language preservation.",
      "Integrated OCR document parsing to detect and translate Kashmiri and Urdu script directly from physical books and images.",
      "Implemented speech synthesis streams, bi-directional RTL text alignment, and persistent conversational session states.",
    ],
    tech: ["React", "TypeScript", "AI APIs", "OCR", "Voice API"],
    github: "https://github.com/nimrawani04/gaashAI",
    link: "https://gaash-ai.vercel.app/",
    icon: <Languages className="w-4 h-4" />,
    color: "#8b5cf6",
    date: "May 2025",
  },
  {
    id: "her-space",
    title: "Her Space",
    subtitle: "Comprehensive Women's Health & Wellness Platform",
    badge: "HealthTech & AI",
    category: "AI & ML",
    summary: "Privacy-first health ecosystem combining cycle tracking, pregnancy care, and AI health support.",
    description: [
      "Created an empathetic digital ecosystem combining cycle tracking, pregnancy care, mental wellness logs, and AI-powered health advice.",
      "Enforced client-side encryption and strict privacy controls for sensitive medical logs and personal wellness metrics.",
      "Integrated community resources, verified mentorship pathways, safety tools, and natural-language health queries.",
    ],
    tech: ["React", "TypeScript", "Supabase", "AI APIs", "Tailwind CSS"],
    github: "https://github.com/nimrawani04/her-space-connect",
    link: "https://her-space-connect.vercel.app/",
    icon: <Heart className="w-4 h-4" />,
    color: "#f43f5e",
    date: "Apr 2025",
  },
];

// 2. OTHER WORKS / OTHER PROJECTS (Including Companion AI + Karawan + Sign Bridge India + Rasta AI + ARAAAZ + Smart House)
const otherProjects: ProjectItem[] = [
  {
    id: "companion-ai",
    title: "Companion AI",
    subtitle: "Personalized AI Companion & Smart Assistant",
    badge: "Conversational AI",
    category: "AI & ML",
    summary: "Personalized companion with contextual memory, multi-turn dialogues, routine planning, and streaming responses.",
    description: [
      "Engineered an intelligent conversational companion leveraging LLM context windows, custom prompt engineering, and proactive assistance.",
      "Equipped with contextual memory, multi-turn dialogues, study and routine planning, and streaming responses.",
      "Built with cross-device sync and clean mobile-first UI for seamless everyday productivity.",
    ],
    tech: ["React", "TypeScript", "AI APIs", "Supabase", "Tailwind CSS"],
    github: "https://github.com/nimrawani04/code-companion-ai",
    icon: <Bot className="w-4 h-4" />,
    color: "#06b6d4",
    date: "2026",
  },
  {
    id: "karawan",
    title: "Karawan",
    subtitle: "Intercity Carpooling Platform for Kashmir",
    badge: "Logistics",
    category: "Web & ERP",
    summary: "Peer-to-peer ride-sharing platform with route discovery, seat booking, and in-ride messaging.",
    description: [
      "Peer-to-peer carpooling platform connecting commuters across Kashmir valleys with route discovery, seat booking, and ride publishing.",
      "Features real-time booking updates, route overlays with Maps API, and in-ride chat communication channels.",
    ],
    tech: ["React", "TypeScript", "Supabase", "PostgreSQL", "Maps API"],
    github: "https://github.com/nimrawani04/kashmirkonnect",
    link: "https://kashmirkonnect.vercel.app/",
    icon: <Car className="w-4 h-4" />,
    color: "#14b8a6",
    date: "Jun 2025",
  },
  {
    id: "sign-bridge",
    title: "Sign Bridge India",
    subtitle: "Real-Time ISL Communication Platform",
    badge: "Vision AI",
    category: "AI & ML",
    summary: "Bidirectional sign language translation using MediaPipe pose detection and a 3D avatar rig.",
    description: [
      "Browser-based accessibility platform delivering bidirectional translation between Indian Sign Language (ISL) and text/speech.",
      "Integrates MediaPipe Vision AI for real-time hand/pose detection and a 3D WebGL avatar for rendering sign animations.",
    ],
    tech: ["React", "TypeScript", "MediaPipe", "3D Avatar", "WebGL"],
    github: "https://github.com/nimrawani04/sign-bridge-india",
    icon: <Accessibility className="w-4 h-4" />,
    color: "#38bdf8",
    date: "Jul 2025",
  },
  {
    id: "rasta-ai",
    title: "Rasta AI",
    subtitle: "Multi-Domain Assistance Platform",
    badge: "2nd Place Hackathon",
    category: "AI & ML",
    summary: "Multi-domain AI platform for document comprehension, crop intelligence, and multimodal guidance.",
    description: [
      "Award-winning platform structured across four specialized domains: document understanding, crop intelligence, youth services, and guided assistance.",
      "Integrated multimodal voice and text queries with high-efficiency RAG pipelines for contextual local guidance in Kashmir.",
    ],
    tech: ["React", "TypeScript", "AI APIs", "Supabase", "Vercel"],
    github: "https://github.com/nimrawani04",
    link: "https://cursor-hackathon-roan.vercel.app/",
    icon: <Map className="w-4 h-4" />,
    color: "#10b981",
    date: "Mar 2025",
  },
  {
    id: "araaz",
    title: "Araaaz E-Commerce",
    subtitle: "Modern Storefront with Form Automation",
    badge: "Commercial",
    category: "Web & ERP",
    summary: "Responsive storefront featuring product showcases, automated Web3Forms order routing, and Vercel hosting.",
    description: [
      "Modern, fast storefront featuring responsive product catalog showcases, automated Web3Forms order/inquiry routing, and Vercel CDN deployment.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Web3Forms", "Vercel"],
    github: "https://github.com/nimrawani04/Araaaz",
    link: "https://araaaz.vercel.app/",
    icon: <ShoppingBag className="w-4 h-4" />,
    color: "#a855f7",
    date: "Dec 2024",
  },
  {
    id: "smart-house",
    title: "Smart House Arduino",
    subtitle: "IoT Automation & Sensor Prototype",
    badge: "IoT & Hardware",
    category: "IoT & Hardware",
    summary: "Home automation prototype integrating ultrasonic and infrared sensors for automated device control.",
    description: [
      "Microcontroller-powered smart home automation prototype integrating ultrasonic and infrared sensors for automated appliance triggering and environment monitoring.",
    ],
    tech: ["Arduino", "C++", "IR Sensors", "Ultrasonic"],
    github: "https://github.com/nimrawani04",
    icon: <Cpu className="w-4 h-4" />,
    color: "#f97316",
    date: "Nov 2024",
  },
];

const researchProjects: ProjectItem[] = [
  {
    id: "closed-loop-memory",
    title: "Closed-Loop Memory Lifecycles for LLM Agents",
    subtitle: "Guide: Dr. Shahid Sultan",
    badge: "Ongoing Research",
    category: "Research",
    summary:
      "Trust-based memory lifecycle framework for LLM agents covering sigmoidal crystallization, belief revision, and poisoning defense.",
    authors: "Nimra Wani, Milad Ajaz Bhat",
    guide: "Dr. Shahid Sultan",
    description: [
      "Exploring sigmoidal crystallization, graded belief revision, and stability guards for reliable LLM agent memory management.",
      "Investigating adaptation–robustness trade-offs, focusing on distinguishing genuine knowledge updates from malicious memory poisoning.",
      "Developing a trust-based memory lifecycle framework incorporating provenance tracking, confidence estimation, contradiction detection, and controlled memory revision.",
    ],
    tech: [
      "Sigmoidal Crystallization",
      "Belief Revision",
      "Poisoning Defense",
      "Provenance Tracking",
    ],
    icon: <FlaskConical className="w-4 h-4" />,
    color: "#22d3ee",
    date: "2026 - Present",
  },
  {
    id: "cognitive-graph",
    title:
      "Real-Time Cognitive Graph Construction for Collaborative Decision-Making Using Multi-Speaker Semantic Embeddings",
    subtitle: "Guide: Dr. Shahid Sultan",
    badge: "Ongoing Research",
    category: "Research",
    summary:
      "Dynamic cognitive graph construction using multi-speaker semantic embeddings for real-time collaborative reasoning.",
    authors: "Milad Ajaz Bhat, Nimra Wani",
    guide: "Dr. Shahid Sultan",
    description: [
      "Exploring multi-speaker semantic embeddings for real-time conversational understanding.",
      "Investigating dynamic cognitive graph construction to capture ideas, relationships, and disagreements.",
      "Developing graph-based approaches for contextual reasoning and collaborative decision-making.",
    ],
    tech: [
      "Multi-Speaker Embeddings",
      "Cognitive Graphs",
      "Contextual Reasoning",
      "Collaboration",
    ],
    icon: <FlaskConical className="w-4 h-4" />,
    color: "#34d399",
    date: "2026 - Present",
  },
];

interface ProjectMarqueeProps {
  onOpenCookingGame?: () => void;
  onOpenMemoryLab?: () => void;
  onOpenBugDungeon?: () => void;
  onOpenCityQuest?: () => void;
  onOpenEducationCampus?: () => void;
}

export const ProjectMarquee = ({}: ProjectMarqueeProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"featured" | "other" | "research">("featured");
  const [expandedProject, setExpandedProject] = useState<ProjectItem | null>(null);

  const currentList =
    activeTab === "featured"
      ? featuredProjects
      : activeTab === "other"
      ? otherProjects
      : researchProjects;

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-16 sm:py-20 bg-[#090D14] w-full overflow-hidden text-left"
    >
      <a id="portfolio-summary" className="sr-only" aria-hidden="true" />

      {/* Subtle ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-500/5 blur-[100px] pointer-events-none rounded-full" />

      {/* Top subtle hairline accent bar like the reference layout */}
      <div className="absolute top-0 inset-x-0 h-px bg-slate-800/80" />
      <div className="absolute top-0 left-[62%] w-24 h-[2px] bg-gradient-to-r from-cyan-400 to-emerald-400 hidden lg:block" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Editorial Headline & Description (first on mobile, right on desktop) */}
          <div className="lg:col-span-5 order-1 lg:order-2 space-y-6 text-right flex flex-col items-end">
            <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-cyan-400 font-semibold">
              01 &mdash; WHAT I BUILD
            </div>

            <h2
              className="text-[clamp(2.5rem,5vw,4.25rem)] font-black uppercase tracking-[-0.03em] leading-[0.92] text-white"
              style={{ fontFamily: "'Pathway Extreme', 'Plus Jakarta Sans', sans-serif" }}
            >
              <span className="block">Ideas into</span>
              <span className="block bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent">
                systems.
              </span>
              <span className="block mt-2">Systems</span>
              <span className="block">into</span>
              <span className="block bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                impact.
              </span>
            </h2>

            <p className="text-slate-400 text-sm sm:text-[15px] leading-relaxed max-w-md font-medium">
              Fascinated by how things work and how they could work better.
              Technology is my way of making that happen.
            </p>
          </div>

          {/* Tab Switcher + Elastic Project Reel (second on mobile, left on desktop) */}
          <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col items-center lg:items-start w-full">
            {/* Sleek, Compact 3-Option Pill Switcher — single row, icons hidden on mobile */}
            <div className="flex flex-nowrap items-center justify-center p-1 rounded-xl bg-slate-900/90 border border-slate-800 mb-3 shadow-lg gap-0.5 w-full sm:w-auto overflow-x-auto scrollbar-none">
              <button
                onClick={() => setActiveTab("featured")}
                className={`relative justify-center px-3 sm:px-5 py-2 rounded-lg text-[11px] sm:text-xs font-bold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeTab === "featured"
                    ? "text-cyan-300"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {activeTab === "featured" && (
                  <motion.div
                    layoutId="activeTabPill"
                    className="absolute inset-0 bg-slate-800 border border-cyan-500/30 rounded-lg shadow-sm"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Sparkles className="hidden sm:block w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Featured</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-cyan-500/15 text-cyan-300 font-mono">
                    {featuredProjects.length}
                  </span>
                </span>
              </button>

              <button
                onClick={() => setActiveTab("other")}
                className={`relative justify-center px-3 sm:px-5 py-2 rounded-lg text-[11px] sm:text-xs font-bold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeTab === "other"
                    ? "text-cyan-300"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {activeTab === "other" && (
                  <motion.div
                    layoutId="activeTabPill"
                    className="absolute inset-0 bg-slate-800 border border-cyan-500/30 rounded-lg shadow-sm"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <FolderOpen className="hidden sm:block w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Other Works</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-700/60 text-slate-300 font-mono">
                    {otherProjects.length}
                  </span>
                </span>
              </button>

              <button
                onClick={() => setActiveTab("research")}
                className={`relative justify-center px-3 sm:px-5 py-2 rounded-lg text-[11px] sm:text-xs font-bold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  activeTab === "research"
                    ? "text-cyan-300"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {activeTab === "research" && (
                  <motion.div
                    layoutId="activeTabPill"
                    className="absolute inset-0 bg-slate-800 border border-cyan-500/30 rounded-lg shadow-sm"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <FlaskConical className="hidden sm:block w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Research</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-500/15 text-emerald-300 font-mono">
                    {researchProjects.length}
                  </span>
                </span>
              </button>
            </div>

            {/* Interactive Elastic Project Reel */}
            <div className="w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <ElasticProjectReel
                    projects={currentList}
                    onSelectProject={(project) => setExpandedProject(project)}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Project Details Modal */}
      {expandedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setExpandedProject(null)}
        >
          <div
            data-cursor-color={expandedProject.color}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[520px] sm:max-w-[560px] max-h-[85vh] relative rounded-2xl shadow-2xl flex flex-col p-6 sm:p-7 overflow-y-auto scrollbar-none text-left bg-[#0d121c] border border-slate-800/90"
            style={{
              fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif",
              boxShadow: `0 28px 80px -24px rgba(0,0,0,0.9), 0 0 40px -18px ${expandedProject.color}40`,
            }}
          >
            {/* Top accent hairline bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-[2px]"
              style={{
                background: `linear-gradient(90deg, transparent, ${expandedProject.color}, transparent)`,
              }}
            />

            {/* Subtle top ambient tint */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 left-6 w-64 h-32 rounded-full blur-3xl opacity-20"
              style={{ background: expandedProject.color }}
            />

            {/* Meta Row: Category + Badge + Date + Close */}
            <div className="relative flex items-center justify-between gap-2 mb-5">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] px-2.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800 font-semibold">
                  {expandedProject.category}
                </span>
                {expandedProject.badge && (
                  <span
                    className="text-[10px] font-mono uppercase tracking-[0.14em] px-2.5 py-0.5 rounded border font-semibold"
                    style={{
                      color: expandedProject.color,
                      background: `${expandedProject.color}14`,
                      borderColor: `${expandedProject.color}38`,
                    }}
                  >
                    {expandedProject.badge}
                  </span>
                )}
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 font-semibold">
                  {expandedProject.date}
                </span>
              </div>

              <button
                onClick={() => setExpandedProject(null)}
                aria-label="Close details"
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Header */}
            <div className="relative flex items-start gap-3.5 pb-5 mb-5 border-b border-slate-800/80">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                  background: `${expandedProject.color}1a`,
                  color: expandedProject.color,
                  border: `1px solid ${expandedProject.color}40`,
                }}
              >
                {expandedProject.icon}
              </div>
              <div className="min-w-0">
                <h3
                  className="text-xl sm:text-2xl font-bold text-white leading-snug break-words"
                  style={{ fontFamily: "'Averia Serif Libre', Georgia, serif" }}
                >
                  {expandedProject.title}
                </h3>
                <p
                  className="text-xs sm:text-[13px] leading-snug mt-1 break-words font-medium"
                  style={{ color: `${expandedProject.color}dd` }}
                >
                  {expandedProject.subtitle}
                </p>
              </div>
            </div>

            {/* Authors / Guide metadata (for Research Work) */}
            {(expandedProject.authors || expandedProject.guide) && (
              <div className="relative text-xs text-slate-400 space-y-1.5 mb-5 pb-4 border-b border-slate-800/80">
                {expandedProject.authors && (
                  <p>
                    <span className="font-mono uppercase tracking-[0.12em] text-[10px] text-slate-500 mr-2">
                      Authors
                    </span>
                    <span className="text-slate-200 font-medium">{expandedProject.authors}</span>
                  </p>
                )}
                {expandedProject.guide && (
                  <p>
                    <span className="font-mono uppercase tracking-[0.12em] text-[10px] text-slate-500 mr-2">
                      Guide
                    </span>
                    <span className="text-slate-200 font-medium">{expandedProject.guide}</span>
                  </p>
                )}
              </div>
            )}

            {/* Description bullets */}
            <div className="relative space-y-3 mb-6 overflow-y-auto scrollbar-none">
              {expandedProject.description.map((line, i) => (
                <p
                  key={i}
                  className="text-[13px] sm:text-sm text-slate-300 leading-relaxed flex gap-3"
                >
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: expandedProject.color }}
                  />
                  <span>{line}</span>
                </p>
              ))}
            </div>

            {/* Tech tags */}
            <div className="relative flex flex-wrap gap-2 mb-6 pt-4 border-t border-slate-800/80">
              {expandedProject.tech.map((tag) => (
                <span
                  key={tag}
                  className="text-[10.5px] font-mono px-2.5 py-1 rounded-md bg-slate-950/90 border border-slate-800 font-semibold"
                  style={{ color: expandedProject.color }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            {(expandedProject.link || expandedProject.github) && (
              <div className="relative flex flex-col sm:flex-row gap-2.5">
                {expandedProject.link && (
                  <a
                    href={expandedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2.5 font-mono uppercase tracking-[0.12em] font-bold rounded-xl text-[11px] transition-all hover:opacity-95 hover:-translate-y-0.5 flex-1 text-center"
                    style={{
                      background: expandedProject.color,
                      color: "#090D14",
                      boxShadow: `0 10px 24px -10px ${expandedProject.color}88`,
                    }}
                  >
                    <span>Launch Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {expandedProject.github && (
                  <a
                    href={expandedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-mono uppercase tracking-[0.12em] font-bold rounded-xl text-[11px] transition-colors border border-slate-700/80 flex-1 text-center"
                  >
                    <span>View Repository</span>
                    <FaGithub className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
