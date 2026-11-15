import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Folder as FolderIcon,
  FileText,
  ExternalLink,
  Mail,
  Sparkles,
  Award,
  GraduationCap,
  Download,
  Calendar as CalendarIcon,
  Wifi,
  Volume2,
  Volume1,
  VolumeX,
  Sun,
  Sliders,
  Search,
  BatteryCharging,
  Trash2,
  Briefcase,
  Image as ImageIcon,
  Edit3,
  Plus,
  CloudSun,
  Laptop,
  Unlock,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaApple } from "react-icons/fa";
import { GalleryView } from "./GalleryView";
import { MacCalendarWidget } from "./MacCalendarWidget";
import { IPhoneView } from "./IPhoneView";
import { certificates, education, experience, achievements } from "../data.js";

interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  category: string;
  summary: string;
  description: string[];
  tech: string[];
  github?: string;
  link?: string;
  color: string;
  date: string;
}

const FEATURED_PROJECTS: ProjectItem[] = [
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
    color: "#f59e0b",
    date: "Mar 2026",
  },
  {
    id: "bis-ai",
    title: "BIS AI",
    subtitle: "Product Safety & Standards Verification Assistant",
    badge: "Standards AI",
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
    color: "#22d3ee",
    date: "Jun 2026",
  },
  {
    id: "cuk-academics",
    title: "CUK Academics",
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
    color: "#10b981",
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
    color: "#8b5cf6",
    date: "May 2025",
  },
  {
    id: "her-space",
    title: "Her Space",
    subtitle: "Comprehensive Women's Health & Wellness Platform",
    badge: "HealthTech & AI",
    category: "AI & ML",
    summary: "Holistic women's wellness dashboard featuring smart phase analytics, medical logs, and emergency SOS routing.",
    description: [
      "Engineered a private health and wellness sanctuary tailored for women with cycle forecasting, wellness logs, and healthcare resources.",
      "Implemented secure, encrypted local client storage patterns for deeply sensitive personal health metrics.",
      "Integrated natural language AI health support agents providing non-judgmental guidance and emergency contact dispatching.",
    ],
    tech: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
    github: "https://github.com/nimrawani04/her-space-connect",
    link: "https://her-space-connect.vercel.app/",
    color: "#ec4899",
    date: "Apr 2025",
  },
];

const OTHER_PROJECTS: ProjectItem[] = [
  {
    id: "rasta-ai",
    title: "Rasta AI",
    subtitle: "Multi-Domain AI Intelligence Suite",
    badge: "Hackathon 2nd Place",
    category: "AI & ML",
    summary: "Multi-domain AI platform for document understanding, crop health intelligence, and career guidance.",
    description: [
      "Awarded 2nd position at Cursor Kashmir Hackathon for developing a multi-domain AI platform.",
      "Integrated document simplification pipelines, regional crop disease diagnostic vision models, and interactive youth career guidance.",
    ],
    tech: ["React", "TypeScript", "Python", "AI APIs"],
    github: "https://github.com/nimrawani04",
    link: "https://cursor-hackathon-roan.vercel.app/",
    color: "#10b981",
    date: "2025",
  },
  {
    id: "karawan",
    title: "Karawan",
    subtitle: "Intercity Carpooling Platform for Kashmir",
    badge: "Mobility & Transit",
    category: "Web & ERP",
    summary: "Peer-to-peer ride sharing routes connecting commuters across Kashmir valleys with real-time route matching.",
    description: [
      "Engineered a peer-to-peer route sharing platform for daily travelers across Srinagar, Baramulla, and Anantnag.",
      "Integrated Supabase real-time booking channels, fare splitting estimators, and driver verification credentials.",
    ],
    tech: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    github: "https://github.com/nimrawani04/kashmirkonnect",
    link: "https://kashmirkonnect.vercel.app/",
    color: "#14b8a6",
    date: "2025",
  },
  {
    id: "sign-bridge",
    title: "Sign Bridge India",
    subtitle: "Real-Time Indian Sign Language Communication",
    badge: "Accessibility AI",
    category: "AI & ML",
    summary: "Browser-based bidirectional translation platform connecting Indian Sign Language gestures and spoken speech.",
    description: [
      "Built client-side computer vision pipeline utilizing MediaPipe for real-time 21-point hand tracking and gesture classification.",
      "Rendered animated 3D avatar interpretations of spoken English and Hindi sentences using WebGL.",
    ],
    tech: ["React", "TypeScript", "MediaPipe", "WebGL"],
    github: "https://github.com/nimrawani04/sign-bridge-india",
    color: "#06b6d4",
    date: "2025",
  },
  {
    id: "araaz",
    title: "Araaz E-commerce",
    subtitle: "Modern Responsive E-commerce Platform",
    badge: "E-Commerce",
    category: "Web & ERP",
    summary: "Clean storefront featuring product showcase grids, client-side cart management, and automated order handling.",
    description: [
      "Crafted a responsive storefront with fast image delivery, mobile navigation drawers, and automated Web3Forms order inquiries.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Web3Forms"],
    github: "https://github.com/nimrawani04/Araaaz",
    link: "https://araaaz.vercel.app/",
    color: "#a855f7",
    date: "2024",
  },
];

/* ------------------------------------------------------------------ */
/*  Desktop Pink Folder Icon                                          */
/* ------------------------------------------------------------------ */
const PinkFolderIcon = ({ label, size = 42 }: { label: string; size?: number }) => {
  return (
    <div className="flex flex-col items-center gap-1 group cursor-pointer select-none">
      <div
        className="relative transition-transform duration-200 group-hover:scale-110 group-active:scale-95"
        style={{ width: size, height: size * 0.85 }}
      >
        <svg
          viewBox="0 0 100 80"
          className="w-full h-full drop-shadow-[0_4px_8px_rgba(244,114,182,0.35)]"
        >
          <path
            d="M 6 12 C 6 8, 9 5, 13 5 L 36 5 C 40 5, 43 8, 45 12 L 48 16 L 87 16 C 91 16, 94 19, 94 23 L 94 27 L 6 27 Z"
            fill="#f9a8d4"
          />
          <rect x="10" y="16" width="80" height="20" rx="3" fill="#ffffff" opacity="0.9" />
          <path
            d="M 4 22 C 4 18, 7 15, 11 15 L 89 15 C 93 15, 96 18, 96 22 L 96 68 C 96 73, 93 76, 88 76 L 12 76 C 7 76, 4 73, 4 68 Z"
            fill="url(#folderGradPink)"
          />
          <path
            d="M 12 20 L 88 20"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.6"
          />
          <defs>
            <linearGradient id="folderGradPink" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <span className="text-[11px] font-semibold text-slate-700 group-hover:text-pink-600 transition-colors text-center truncate max-w-[80px] px-1 py-0.5 rounded bg-white/60 backdrop-blur-xs">
        {label}
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Desktop PDF File Icon                                             */
/* ------------------------------------------------------------------ */
const PdfFileIcon = ({ label, onClick }: { label: string; onClick?: () => void }) => {
  return (
    <div
      onClick={onClick}
      className="flex flex-col items-center gap-1 group cursor-pointer select-none"
    >
      <div className="relative w-10 h-12 bg-white rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.08)] border border-rose-200/80 p-1 flex flex-col justify-between transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
        <div className="absolute top-0 right-0 w-3 h-3 bg-rose-100 rounded-bl-md border-b border-l border-rose-200" />
        <div className="w-4 h-4 rounded bg-rose-500 text-white flex items-center justify-center text-[7px] font-black">
          PDF
        </div>
        <div className="space-y-0.5 px-0.5">
          <div className="h-0.5 w-full bg-slate-200 rounded" />
          <div className="h-0.5 w-3/4 bg-slate-200 rounded" />
        </div>
      </div>
      <span className="text-[11px] font-semibold text-slate-700 group-hover:text-rose-600 transition-colors text-center truncate max-w-[76px] px-1 py-0.5 rounded bg-white/60 backdrop-blur-xs">
        {label}
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Draggable Desktop Item wrapper                                    */
/* ------------------------------------------------------------------ */
const DraggableItem = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.08}
      whileDrag={{ scale: 1.05, zIndex: 45, cursor: "grabbing" }}
      className={`cursor-grab active:cursor-grabbing ${className}`}
    >
      {children}
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/*  Main Component                                                    */
/* ------------------------------------------------------------------ */
interface MacDesktopProps {
  onOpenArcadeHub?: () => void;
  onSwitchToClassic?: () => void;
}

export const MacDesktop: React.FC<MacDesktopProps> = ({
  onSwitchToClassic,
}) => {
  const checkIsMobileScreen = () => {
    if (typeof window === "undefined") return false;
    // Any screen narrower than 1024px or portrait orientation on mobile is iPhone
    return window.innerWidth < 1024 || (window.innerHeight > window.innerWidth && window.innerWidth < 1024);
  };

  const [isMobile, setIsMobile] = useState<boolean>(() => checkIsMobileScreen());

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(checkIsMobileScreen());
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    window.addEventListener("orientationchange", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("orientationchange", checkMobile);
    };
  }, []);

  const [timeDigits, setTimeDigits] = useState<string>("12:00");
  const [cursiveDate, setCursiveDate] = useState<string>("today");
  const [timeStr, setTimeStr] = useState<string>("");
  const [batteryLevel, setBatteryLevel] = useState<number>(100);
  const [isCharging, setIsCharging] = useState<boolean>(true);
  const [appleMenuOpen, setAppleMenuOpen] = useState(false);
  const [activeMenuDropdown, setActiveMenuDropdown] = useState<string | null>(null);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [spotlightQuery, setSpotlightQuery] = useState("");
  const [isLocked, setIsLocked] = useState(false);
  const [showCalendarWidget, setShowCalendarWidget] = useState(true);

  // Zoom / Maximize state for window
  const [isMaximized, setIsMaximized] = useState(false);

  // Adjustable display brightness and sound volume
  const [brightness, setBrightness] = useState<number>(100);
  const [volume, setVolume] = useState<number>(80);

  const playVolumeFeedback = (vol: number) => {
    if (typeof window === "undefined" || vol <= 0) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(540, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(780, ctx.currentTime + 0.05);
      gain.gain.setValueAtTime((vol / 100) * 0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // Ignore audio errors
    }
  };

  // Clean, focused to-do list (no matcha/hydration, no dream portfolio, no scalable cloud systems)
  const [todos, setTodos] = useState([
    { id: 1, text: "Design something people love 💖", done: false },
    { id: 2, text: "Train cool AI & ML models 🧠", done: false },
    { id: 3, text: "Code full-stack with clean logic 💻", done: false },
    { id: 4, text: "Push clean commits to GitHub ⚡", done: true },
  ]);
  const [isEditingTodo, setIsEditingTodo] = useState(false);
  const [newTodoText, setNewTodoText] = useState("");

  const desktopRef = useRef<HTMLDivElement>(null);

  // Real local clock update
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      setTimeDigits(`${hours}:${minutes}`);

      const weekday = now.toLocaleDateString("en-US", { weekday: "long" }).toLowerCase();
      const dayNum = now.getDate();
      const monthName = now.toLocaleDateString("en-US", { month: "long" }).toLowerCase();
      setCursiveDate(`${weekday}, ${dayNum} ${monthName}`);

      const options: Intl.DateTimeFormatOptions = {
        weekday: "short",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      };
      setTimeStr(now.toLocaleString("en-US", options).replace(",", ""));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000 * 10);
    return () => clearInterval(interval);
  }, []);

  // Real battery percentage update
  useEffect(() => {
    if (typeof navigator !== "undefined" && "getBattery" in navigator) {
      (navigator as any)
        .getBattery()
        .then((battery: any) => {
          const updateBattery = () => {
            setBatteryLevel(Math.round(battery.level * 100));
            setIsCharging(battery.charging);
          };
          updateBattery();
          battery.addEventListener("levelchange", updateBattery);
          battery.addEventListener("chargingchange", updateBattery);
        })
        .catch(() => {
          setBatteryLevel(100);
          setIsCharging(true);
        });
    }
  }, []);

  type WindowType =
    | "project-detail"
    | "all-projects"
    | "about"
    | "about-user"
    | "experience"
    | "education"
    | "honors"
    | "gallery"
    | "resume"
    | "contact"
    | "trash"
    | null;

  const [activeWindow, setActiveWindow] = useState<WindowType>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [projectsTab, setProjectsTab] = useState<"featured" | "other">("featured");

  const openProjectWindow = (proj: ProjectItem) => {
    setSelectedProject(proj);
    setIsMaximized(false);
    setActiveWindow("project-detail");
  };

  const folderLabels = [
    "CUK Exam",
    "BIS AI",
    "2AI Conf",
    "Academics",
    "GaashAI",
    "Her Space",
  ];

  const toggleTodoDone = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: newTodoText.trim(), done: false },
    ]);
    setNewTodoText("");
    setIsEditingTodo(false);
  };

  if (isMobile) {
    return <IPhoneView onSwitchToClassic={onSwitchToClassic} />;
  }

  return (
    <div
      ref={desktopRef}
      className="relative w-full h-screen overflow-hidden text-slate-800 font-['Plus_Jakarta_Sans',sans-serif] flex flex-col justify-between select-none"
      style={{
        background: "linear-gradient(135deg, #fcd5e2 0%, #f9c5d7 30%, #f7b5cc 60%, #fabed3 100%)",
      }}
      onClick={() => {
        if (appleMenuOpen) setAppleMenuOpen(false);
        if (activeMenuDropdown) setActiveMenuDropdown(null);
        if (controlCenterOpen) setControlCenterOpen(false);
      }}
    >
      {/* Soft aesthetic background texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(255,255,255,0.4) 0%, transparent 60%)
          `,
        }}
      />

      {/* Ambient pastel glow blobs */}
      <div className="absolute top-12 left-1/4 w-[450px] h-[300px] bg-white/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-24 right-1/4 w-[400px] h-[250px] bg-rose-200/30 rounded-full blur-[100px] pointer-events-none" />

      {/* Real-time screen brightness dimming overlay */}
      <div
        className="pointer-events-none fixed inset-0 bg-black transition-opacity duration-100 z-35"
        style={{
          opacity: (100 - brightness) * 0.0075,
        }}
      />

      {/* ============ macOS Top Menu Bar ============ */}
      <header className="relative z-40 h-7 px-3 sm:px-4 bg-white/60 backdrop-blur-2xl border-b border-pink-200/50 flex items-center justify-between text-[11px] font-medium text-slate-700 shadow-xs">
        {/* Left side: Authentic Apple logo & app menus */}
        <div className="flex items-center gap-3">
          {/* Apple Logo with Dropdown */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setAppleMenuOpen(!appleMenuOpen);
                setActiveMenuDropdown(null);
              }}
              className="p-1 hover:bg-black/5 rounded transition-colors text-slate-800 font-bold flex items-center justify-center"
              title="Apple Menu"
            >
              <FaApple className="w-3.5 h-4 text-slate-800" />
            </button>

            {/* Apple Dropdown Menu */}
            <AnimatePresence>
              {appleMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-7 left-0 w-56 bg-white/95 backdrop-blur-2xl border border-pink-200/80 rounded-xl shadow-xl py-1 text-[11px] font-medium text-slate-700 z-50 divide-y divide-pink-100/60"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="py-1">
                    <button
                      onClick={() => {
                        setActiveWindow("about-user");
                        setIsMaximized(false);
                        setAppleMenuOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-pink-500 hover:text-white transition-colors flex items-center justify-between font-bold"
                    >
                      <span>About This User</span>
                      <FaApple className="w-3 h-3 text-pink-400 group-hover:text-white" />
                    </button>
                    <button
                      onClick={() => {
                        setActiveWindow("all-projects");
                        setIsMaximized(false);
                        setAppleMenuOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-pink-500 hover:text-white transition-colors"
                    >
                      System Projects...
                    </button>
                    <button
                      onClick={() => {
                        setActiveWindow("experience");
                        setIsMaximized(false);
                        setAppleMenuOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-pink-500 hover:text-white transition-colors"
                    >
                      Work Experience...
                    </button>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setShowCalendarWidget(!showCalendarWidget);
                        setAppleMenuOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-pink-500 hover:text-white transition-colors flex items-center justify-between"
                    >
                      <span>Calendar Widget</span>
                      <span className="text-[9px] text-slate-400">{showCalendarWidget ? "Hide" : "Show"}</span>
                    </button>
                    {onSwitchToClassic && (
                      <button
                        onClick={() => {
                          onSwitchToClassic();
                          setAppleMenuOpen(false);
                        }}
                        className="w-full text-left px-3.5 py-1.5 hover:bg-pink-500 hover:text-white transition-colors text-pink-700 font-bold flex items-center justify-between"
                      >
                        <span>Classic Portfolio View</span>
                        <span className="text-[10px]">🌐</span>
                      </button>
                    )}
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setIsLocked(true);
                        setAppleMenuOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-pink-500 hover:text-white transition-colors flex items-center justify-between"
                    >
                      <span>Lock Screen</span>
                      <span className="text-[10px]">🔒</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <span className="font-bold text-slate-800 tracking-tight">Finder</span>

          {/* Menus with macOS Dropdowns */}
          <nav className="hidden sm:flex items-center gap-3 text-slate-600 font-medium">
            {/* File Menu */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMenuDropdown(activeMenuDropdown === "file" ? null : "file");
                }}
                className={`hover:text-pink-600 transition-colors ${activeMenuDropdown === "file" ? "text-pink-600 font-bold" : ""}`}
              >
                File
              </button>
              {activeMenuDropdown === "file" && (
                <div
                  className="absolute top-6 left-0 w-48 bg-white/95 backdrop-blur-2xl border border-pink-200/80 rounded-xl shadow-xl py-1 text-[11px] font-medium z-50 divide-y divide-pink-100/60"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="py-1">
                    <button onClick={() => { setActiveWindow("all-projects"); setIsMaximized(false); setActiveMenuDropdown(null); }} className="w-full text-left px-3 py-1 hover:bg-pink-500 hover:text-white">
                      Open Projects Finder
                    </button>
                    <button onClick={() => { setActiveWindow("resume"); setIsMaximized(false); setActiveMenuDropdown(null); }} className="w-full text-left px-3 py-1 hover:bg-pink-500 hover:text-white">
                      View Resume.pdf
                    </button>
                  </div>
                  <div className="py-1">
                    <button onClick={() => { setActiveWindow(null); setActiveMenuDropdown(null); }} className="w-full text-left px-3 py-1 hover:bg-pink-500 hover:text-white">
                      Close Active Window
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Edit Menu */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMenuDropdown(activeMenuDropdown === "edit" ? null : "edit");
                }}
                className={`hover:text-pink-600 transition-colors ${activeMenuDropdown === "edit" ? "text-pink-600 font-bold" : ""}`}
              >
                Edit
              </button>
              {activeMenuDropdown === "edit" && (
                <div
                  className="absolute top-6 left-0 w-48 bg-white/95 backdrop-blur-2xl border border-pink-200/80 rounded-xl shadow-xl py-1 text-[11px] font-medium z-50"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button onClick={() => { setIsEditingTodo(true); setActiveMenuDropdown(null); }} className="w-full text-left px-3 py-1 hover:bg-pink-500 hover:text-white">
                    Edit Sticky Note Tasks
                  </button>
                  <button onClick={() => { navigator.clipboard?.writeText("nimrawani04@gmail.com"); setActiveMenuDropdown(null); }} className="w-full text-left px-3 py-1 hover:bg-pink-500 hover:text-white">
                    Copy Email Address
                  </button>
                </div>
              )}
            </div>

            {/* View Menu */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMenuDropdown(activeMenuDropdown === "view" ? null : "view");
                }}
                className={`hover:text-pink-600 transition-colors ${activeMenuDropdown === "view" ? "text-pink-600 font-bold" : ""}`}
              >
                View
              </button>
              {activeMenuDropdown === "view" && (
                <div
                  className="absolute top-6 left-0 w-48 bg-white/95 backdrop-blur-2xl border border-pink-200/80 rounded-xl shadow-xl py-1 text-[11px] font-medium z-50 divide-y divide-pink-100/60"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="py-1">
                    <button onClick={() => { setShowCalendarWidget(!showCalendarWidget); setActiveMenuDropdown(null); }} className="w-full text-left px-3 py-1 hover:bg-pink-500 hover:text-white">
                      {showCalendarWidget ? "Hide" : "Show"} Calendar Widget
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Go Menu */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMenuDropdown(activeMenuDropdown === "go" ? null : "go");
                }}
                className={`hover:text-pink-600 transition-colors ${activeMenuDropdown === "go" ? "text-pink-600 font-bold" : ""}`}
              >
                Go
              </button>
              {activeMenuDropdown === "go" && (
                <div
                  className="absolute top-6 left-0 w-48 bg-white/95 backdrop-blur-2xl border border-pink-200/80 rounded-xl shadow-xl py-1 text-[11px] font-medium z-50 divide-y divide-pink-100/60"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="py-1">
                    <button onClick={() => { setActiveWindow("experience"); setIsMaximized(false); setActiveMenuDropdown(null); }} className="w-full text-left px-3 py-1 hover:bg-pink-500 hover:text-white">
                      Work Experience
                    </button>
                    <button onClick={() => { setActiveWindow("education"); setIsMaximized(false); setActiveMenuDropdown(null); }} className="w-full text-left px-3 py-1 hover:bg-pink-500 hover:text-white">
                      Education & Academics
                    </button>
                    <button onClick={() => { setActiveWindow("honors"); setIsMaximized(false); setActiveMenuDropdown(null); }} className="w-full text-left px-3 py-1 hover:bg-pink-500 hover:text-white">
                      Honors & Awards
                    </button>
                    <button onClick={() => { setActiveWindow("gallery"); setIsMaximized(false); setActiveMenuDropdown(null); }} className="w-full text-left px-3 py-1 hover:bg-pink-500 hover:text-white">
                      Photo Gallery
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Help Menu */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMenuDropdown(activeMenuDropdown === "help" ? null : "help");
                }}
                className={`hover:text-pink-600 transition-colors ${activeMenuDropdown === "help" ? "text-pink-600 font-bold" : ""}`}
              >
                Help
              </button>
              {activeMenuDropdown === "help" && (
                <div
                  className="absolute top-6 left-0 w-48 bg-white/95 backdrop-blur-2xl border border-pink-200/80 rounded-xl shadow-xl py-1 text-[11px] font-medium z-50"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button onClick={() => { setActiveWindow("about-user"); setIsMaximized(false); setActiveMenuDropdown(null); }} className="w-full text-left px-3 py-1 hover:bg-pink-500 hover:text-white">
                    About This User
                  </button>
                  <button onClick={() => { setActiveWindow("contact"); setIsMaximized(false); setActiveMenuDropdown(null); }} className="w-full text-left px-3 py-1 hover:bg-pink-500 hover:text-white">
                    Contact Developer
                  </button>
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Right side status items */}
        <div className="flex items-center gap-2 text-slate-600 text-[10px] font-semibold">
          {onSwitchToClassic && (
            <button
              onClick={onSwitchToClassic}
              className="px-2 py-0.5 rounded-md bg-white/70 hover:bg-white text-pink-700 border border-pink-200 transition-colors font-bold flex items-center gap-1 shadow-2xs"
              title="Switch to original classic portfolio"
            >
              <span>🌐</span>
              <span className="hidden md:inline">Classic View</span>
            </button>
          )}

          {/* Spotlight Search Toggle */}
          <button
            onClick={() => setSpotlightOpen(!spotlightOpen)}
            className="p-1 hover:bg-black/5 rounded transition-colors text-slate-700"
            title="Spotlight Search"
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          {/* Control Center Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setControlCenterOpen(!controlCenterOpen);
            }}
            className="p-1 hover:bg-black/5 rounded transition-colors text-slate-700"
            title="Control Center"
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>

          <Wifi className="w-3.5 h-3.5 opacity-80" />
          <button
            onClick={(e) => {
              e.stopPropagation();
              setControlCenterOpen(!controlCenterOpen);
            }}
            className="p-1 hover:bg-black/5 rounded transition-colors text-slate-700"
            title={`Sound Volume: ${volume}%`}
          >
            {volume === 0 ? (
              <VolumeX className="w-3.5 h-3.5 text-slate-400" />
            ) : volume < 50 ? (
              <Volume1 className="w-3.5 h-3.5 opacity-80" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 opacity-80" />
            )}
          </button>

          {/* Real Battery Indicator */}
          <div className="flex items-center gap-1 font-mono text-slate-700 font-medium">
            <span className="text-[10px]">{batteryLevel}%</span>
            {isCharging ? (
              <BatteryCharging className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <div className="relative w-4 h-2.5 border border-slate-700 rounded-[2px] p-[1px] flex items-center">
                <div
                  className={`h-full rounded-[1px] ${
                    batteryLevel > 20 ? "bg-emerald-600" : "bg-rose-500"
                  }`}
                  style={{ width: `${Math.min(100, Math.max(10, batteryLevel))}%` }}
                />
                <div className="absolute -right-[2px] top-1/2 -translate-y-1/2 w-[1px] h-1 bg-slate-700 rounded-r-[1px]" />
              </div>
            )}
          </div>

          {/* Real Local Time */}
          <span className="font-mono text-slate-700 pl-0.5 font-medium">{timeStr || "Fri 14 Nov, 17:30"}</span>
        </div>
      </header>

      {/* Control Center Dropdown */}
      <AnimatePresence>
        {controlCenterOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-8 right-3 w-64 bg-white/95 backdrop-blur-2xl border border-pink-200/80 rounded-2xl shadow-2xl p-3 z-50 text-slate-800 select-none space-y-2.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-pink-100/70 border border-pink-200 flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-pink-500 text-white flex items-center justify-center">
                  <Wifi className="w-3.5 h-3.5" />
                </div>
                <div className="leading-tight">
                  <div className="text-[11px] font-bold">Wi-Fi</div>
                  <div className="text-[9px] text-pink-700">CUK Campus 5G</div>
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-pink-100/70 border border-pink-200 flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-pink-500 text-white flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="leading-tight">
                  <div className="text-[11px] font-bold">Status</div>
                  <div className="text-[9px] text-pink-700">Open to Work</div>
                </div>
              </div>
            </div>

            {/* Display Brightness Slider */}
            <div className="p-2.5 rounded-xl bg-white/70 border border-pink-200/80 space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between text-[10px] font-semibold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>Display Brightness</span>
                </span>
                <span className="font-mono text-pink-700 font-bold">{brightness}%</span>
              </div>
              <div className="relative flex items-center">
                <input
                  type="range"
                  min="25"
                  max="100"
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="w-full h-2.5 bg-pink-100 rounded-full appearance-none cursor-pointer accent-pink-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Sound Volume Slider */}
            <div className="p-2.5 rounded-xl bg-white/70 border border-pink-200/80 space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between text-[10px] font-semibold text-slate-700">
                <span className="flex items-center gap-1.5">
                  {volume === 0 ? (
                    <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                  ) : volume < 50 ? (
                    <Volume1 className="w-3.5 h-3.5 text-pink-500" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 text-pink-500" />
                  )}
                  <span>Sound Volume</span>
                </span>
                <span className="font-mono text-pink-700 font-bold">{volume}%</span>
              </div>
              <div className="relative flex items-center">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setVolume(val);
                    playVolumeFeedback(val);
                  }}
                  className="w-full h-2.5 bg-pink-100 rounded-full appearance-none cursor-pointer accent-pink-500 focus:outline-none"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spotlight Search Modal */}
      <AnimatePresence>
        {spotlightOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-black/20 backdrop-blur-xs">
            <div className="absolute inset-0" onClick={() => setSpotlightOpen(false)} />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: -10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: -10 }}
              className="relative w-full max-w-lg bg-white/95 backdrop-blur-2xl border border-pink-200 rounded-2xl shadow-2xl p-3 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 px-2 pb-2 border-b border-pink-100">
                <Search className="w-4 h-4 text-pink-500" />
                <input
                  type="text"
                  placeholder="Spotlight Search (projects, skills, about)..."
                  value={spotlightQuery}
                  onChange={(e) => setSpotlightQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-transparent text-sm font-medium text-slate-800 placeholder-slate-400 outline-none"
                />
              </div>
              <div className="mt-2 max-h-60 overflow-y-auto space-y-1">
                {FEATURED_PROJECTS.filter((p) =>
                  p.title.toLowerCase().includes(spotlightQuery.toLowerCase()) ||
                  p.category.toLowerCase().includes(spotlightQuery.toLowerCase())
                ).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      openProjectWindow(p);
                      setSpotlightOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-pink-50 flex items-center justify-between text-xs transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span>📁</span>
                      <span className="font-bold text-slate-800">{p.title}</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-pink-100 text-pink-700 font-bold">{p.badge}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============ Main Desktop Canvas (Modeled closely on reference-laptop.jpg) ============ */}
      <main className="relative z-10 flex-1 px-4 sm:px-6 md:px-8 pt-3 pb-2 flex flex-col justify-between max-w-[1440px] mx-auto w-full min-h-0 overflow-hidden">
        
        {/* Top Region: Left Widget Cluster + Right Widget Cluster */}
        <div className="flex items-start justify-between gap-4 w-full">
          
          {/* Top-Left Cluster: Clock, Weather, Aesthetic Cards & Battery (matching photo) */}
          <div className="flex flex-col gap-2.5">
            {/* Row 1: Big Clock Card + Weather Card */}
            <div className="flex items-stretch gap-2.5">
              {/* Big Digital Clock with cursive day/date */}
              <DraggableItem>
                <div className="bg-[#e8a3b8]/90 backdrop-blur-md rounded-2xl p-3.5 text-white shadow-[0_8px_24px_rgba(232,163,184,0.3)] border border-white/30 select-none flex flex-col justify-between min-w-[170px] sm:min-w-[190px]">
                  <div className="text-4xl sm:text-5xl font-light tracking-tight drop-shadow-xs font-mono">
                    {timeDigits}
                  </div>
                  <div className="font-['Caveat'] text-lg sm:text-xl font-bold tracking-wide text-white/95 mt-1 capitalize leading-none">
                    {cursiveDate}
                  </div>
                </div>
              </DraggableItem>

              {/* Weather Card */}
              <DraggableItem>
                <div className="bg-[#e8a3b8]/90 backdrop-blur-md rounded-2xl p-3 sm:p-3.5 text-white shadow-[0_8px_24px_rgba(232,163,184,0.3)] border border-white/30 select-none flex flex-col justify-between min-w-[140px] sm:min-w-[160px]">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-white/80">Srinagar</div>
                      <div className="text-2xl sm:text-3xl font-light drop-shadow-xs">22°</div>
                    </div>
                    <CloudSun className="w-7 h-7 text-white/90 drop-shadow-xs" />
                  </div>
                  <div className="text-[10px] font-medium text-white/90 leading-tight mt-2">
                    Partly Cloudy • H: 24° L: 14°
                  </div>
                </div>
              </DraggableItem>
            </div>

            {/* Row 2: Turntable Card + Pink Dino Card + Circular Battery Card */}
            <div className="flex items-center gap-2.5">
              {/* Pink Vinyl Turntable Aesthetic Card */}
              <DraggableItem>
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-white/40 shadow-[0_8px_20px_rgba(232,163,184,0.3)] bg-pink-100 group">
                  <img
                    src="/macbook/turntable.jpg"
                    alt="Pastel Pink Turntable"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </DraggableItem>

              {/* Pink Chrome Dinosaur Pixel Art Card */}
              <DraggableItem>
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-white/40 shadow-[0_8px_20px_rgba(232,163,184,0.3)] bg-white flex items-center justify-center p-2 group">
                  <img
                    src="/macbook/pink-dino.png"
                    alt="Pink Pixel Dino"
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </DraggableItem>

              {/* Battery Progress Card (like 46% circle in photo) */}
              <DraggableItem>
                <div className="h-20 sm:h-24 px-3 bg-[#e8a3b8]/90 backdrop-blur-md rounded-2xl border border-white/30 text-white shadow-[0_8px_20px_rgba(232,163,184,0.3)] flex items-center gap-2.5 select-none">
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-white/30"
                        strokeWidth="3.5"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-white"
                        strokeDasharray={`${batteryLevel}, 100`}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <Laptop className="w-4 h-4 text-white absolute" />
                  </div>
                  <div>
                    <div className="text-base sm:text-lg font-bold font-mono">{batteryLevel}%</div>
                    <div className="text-[9px] font-semibold text-white/80 uppercase tracking-wider">
                      {isCharging ? "Charging" : "Battery"}
                    </div>
                  </div>
                </div>
              </DraggableItem>
            </div>
          </div>

          {/* Top-Right Cluster: Script Calendar Card + Aesthetic Cards + Desktop Icons */}
          <div className="flex flex-col items-end gap-3">
            {/* Top row: Desktop Icons + Calendar */}
            <div className="flex items-start gap-3">
              {/* Desktop Icons (Resume & About) */}
              <div className="flex flex-col gap-2.5">
                <DraggableItem>
                  <PdfFileIcon label="Resume.pdf" onClick={() => { setActiveWindow("resume"); setIsMaximized(false); }} />
                </DraggableItem>
                <DraggableItem>
                  <div onClick={() => { setActiveWindow("about"); setIsMaximized(false); }}>
                    <PinkFolderIcon label="About Me" size={44} />
                  </div>
                </DraggableItem>
              </div>

              {/* Aesthetic Script Calendar Widget */}
              {showCalendarWidget && (
                <DraggableItem className="hidden sm:block">
                  <MacCalendarWidget onClose={() => setShowCalendarWidget(false)} />
                </DraggableItem>
              )}
            </div>

            {/* Aesthetic Quote Cards (like in reference photo right side) */}
            <div className="hidden md:flex items-center gap-2.5">
              {/* 'yes girl you can' Quote Card */}
              <DraggableItem>
                <div className="w-24 h-24 rounded-2xl overflow-hidden border border-white/40 shadow-[0_8px_20px_rgba(232,163,184,0.3)] bg-white group">
                  <img
                    src="/macbook/yes-girl-you-can.jpg"
                    alt="Yes Girl You Can"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </DraggableItem>

              {/* 'don't give up' Retro Heart Quote Card */}
              <DraggableItem>
                <div className="w-24 h-24 rounded-2xl overflow-hidden border border-white/40 shadow-[0_8px_20px_rgba(232,163,184,0.3)] bg-white group">
                  <img
                    src="/macbook/dont-give-up.jpg"
                    alt="Don't Give Up"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </DraggableItem>
            </div>
          </div>

        </div>

        {/* Middle Region: Clustered Folders on Left + Center Hero */}
        <div className="my-auto py-2 flex flex-col md:flex-row items-center justify-between w-full gap-4">
          
          {/* Middle-Left: Clustered Project Folders (NOT stretched to the end, matching reference-laptop.jpg) */}
          <div className="flex flex-col gap-3 max-w-sm sm:max-w-md">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {FEATURED_PROJECTS.map((proj, i) => (
                <DraggableItem key={proj.id}>
                  <div onClick={() => openProjectWindow(proj)}>
                    <PinkFolderIcon label={folderLabels[i]} size={42} />
                  </div>
                </DraggableItem>
              ))}
            </div>

            {/* Frosted Blush Pink Reminders Widget (matches aesthetic macbook inspo) */}
            <DraggableItem>
              <div
                className="w-52 sm:w-56 p-3.5 bg-[#e8a3b8]/90 backdrop-blur-md border border-white/60 rounded-2xl shadow-[0_8px_24px_rgba(232,163,184,0.35)] select-none relative group mt-1 text-white"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-14 h-3.5 bg-white/40 rounded-[2px] shadow-2xs -rotate-1 border border-white/50" />

                <div className="flex items-center justify-between mb-1.5 border-b border-white/25 pb-1">
                  <h4 className="font-['Caveat'] text-xl font-bold text-white tracking-wide">
                    To do:
                  </h4>
                  <button
                    onClick={() => setIsEditingTodo(!isEditingTodo)}
                    className="text-white/80 hover:text-white p-0.5 rounded hover:bg-white/20 transition-colors"
                    title="Add or Edit Task"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <ul className="font-['Caveat'] text-sm leading-snug text-white/95 space-y-1">
                  {todos.map((todo) => (
                    <li
                      key={todo.id}
                      onClick={() => toggleTodoDone(todo.id)}
                      className={`cursor-pointer transition-all flex items-start gap-1.5 ${
                        todo.done ? "line-through opacity-60 text-white/70" : "hover:text-white"
                      }`}
                    >
                      <span className="text-xs mt-0.5">
                        {todo.done ? "✓" : "•"}
                      </span>
                      <span>{todo.text}</span>
                    </li>
                  ))}
                </ul>

                {isEditingTodo && (
                  <form onSubmit={addTodo} className="mt-2 pt-1 border-t border-white/25 flex items-center gap-1">
                    <input
                      type="text"
                      value={newTodoText}
                      onChange={(e) => setNewTodoText(e.target.value)}
                      placeholder="New task..."
                      className="w-full bg-white/25 border border-white/40 rounded px-2 py-0.5 text-xs text-white placeholder-white/60 font-['Caveat'] outline-none"
                      autoFocus
                    />
                    <button type="submit" className="p-1 bg-white/35 hover:bg-white/50 text-white rounded text-[10px] font-bold">
                      <Plus className="w-3 h-3" />
                    </button>
                  </form>
                )}
              </div>
            </DraggableItem>
          </div>

          {/* Center Hero: Calm, elegant nimra wani. (no 'welcome to my', no infinite jarring loop) */}
          <div className="text-center relative z-10 px-4 my-auto mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="font-['Playfair_Display'] italic font-medium tracking-tight text-slate-800 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-none inline-block select-none"
            >
              nimra wani
              <span className="inline-block relative text-pink-500 not-italic ml-0.5">
                .
                <span className="absolute -bottom-6 left-1 flex flex-col items-center gap-0.5 pointer-events-none select-none">
                  <span className="text-pink-400 text-xs">✦</span>
                  <span className="text-pink-300 text-[10px]">✧</span>
                </span>
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-xl mx-auto"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/75 backdrop-blur-sm border border-pink-200/70 text-[10px] font-semibold text-slate-700 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Open to Work
              </span>
              <span className="px-3 py-1 rounded-full bg-white/75 backdrop-blur-sm border border-pink-200/70 text-[10px] font-medium text-slate-600 shadow-2xs">
                Full-Stack Developer
              </span>
              <span className="px-3 py-1 rounded-full bg-white/75 backdrop-blur-sm border border-pink-200/70 text-[10px] font-medium text-slate-600 shadow-2xs">
                AI / ML Explorer
              </span>
              <span className="px-3 py-1 rounded-full bg-white/75 backdrop-blur-sm border border-pink-200/70 text-[10px] font-medium text-slate-600 shadow-2xs">
                CSE @ CUK
              </span>
            </motion.div>
          </div>

          <div className="w-0 md:w-32 hidden md:block" />
        </div>

        {/* Empty bottom space to float cleanly above dock */}
        <div className="h-10 flex-shrink-0" />
      </main>

      {/* ============ Floating Bottom Dock (Completely removed music icon, clean pink macOS style) ============ */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative px-3 py-1.5 bg-white/75 backdrop-blur-2xl border border-pink-200/70 rounded-2xl shadow-[0_12px_40px_-8px_rgba(244,114,182,0.3)] flex items-center gap-1.5 sm:gap-2"
        >
          {/* 1. About */}
          <button
            onClick={() => { setActiveWindow("about"); setIsMaximized(false); }}
            className="group relative p-2 rounded-xl bg-pink-100/70 hover:bg-pink-200 text-pink-600 transition-all hover:scale-110 shadow-2xs"
            title="About Nimra"
          >
            <FileText className="w-4 h-4" />
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-slate-800 text-white text-[9px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              About
            </span>
            {activeWindow === "about" && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-pink-600" />
            )}
          </button>

          {/* 2. Projects */}
          <button
            onClick={() => { setActiveWindow("all-projects"); setIsMaximized(false); }}
            className="group relative p-2 rounded-xl bg-pink-100/70 hover:bg-pink-200 text-pink-600 transition-all hover:scale-110 shadow-2xs"
            title="Projects"
          >
            <FolderIcon className="w-4 h-4" />
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-slate-800 text-white text-[9px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Projects
            </span>
            {(activeWindow === "all-projects" || activeWindow === "project-detail") && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-pink-600" />
            )}
          </button>

          {/* 3. Experience */}
          <button
            onClick={() => { setActiveWindow("experience"); setIsMaximized(false); }}
            className="group relative p-2 rounded-xl bg-pink-100/70 hover:bg-pink-200 text-pink-600 transition-all hover:scale-110 shadow-2xs"
            title="Work Experience"
          >
            <Briefcase className="w-4 h-4" />
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-slate-800 text-white text-[9px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Experience
            </span>
            {activeWindow === "experience" && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-pink-600" />
            )}
          </button>

          {/* 4. Education */}
          <button
            onClick={() => { setActiveWindow("education"); setIsMaximized(false); }}
            className="group relative p-2 rounded-xl bg-pink-100/70 hover:bg-pink-200 text-pink-600 transition-all hover:scale-110 shadow-2xs"
            title="Education"
          >
            <GraduationCap className="w-4 h-4" />
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-slate-800 text-white text-[9px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Education
            </span>
            {activeWindow === "education" && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-pink-600" />
            )}
          </button>

          {/* 5. Honors & Awards */}
          <button
            onClick={() => { setActiveWindow("honors"); setIsMaximized(false); }}
            className="group relative p-2 rounded-xl bg-pink-100/70 hover:bg-pink-200 text-pink-600 transition-all hover:scale-110 shadow-2xs"
            title="Honors & Awards"
          >
            <Award className="w-4 h-4" />
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-slate-800 text-white text-[9px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Honors & Awards
            </span>
            {activeWindow === "honors" && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-pink-600" />
            )}
          </button>

          {/* 6. Gallery */}
          <button
            onClick={() => { setActiveWindow("gallery"); setIsMaximized(false); }}
            className="group relative p-2 rounded-xl bg-pink-100/70 hover:bg-pink-200 text-pink-600 transition-all hover:scale-110 shadow-2xs"
            title="Photo Gallery"
          >
            <ImageIcon className="w-4 h-4" />
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-slate-800 text-white text-[9px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Gallery
            </span>
            {activeWindow === "gallery" && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-pink-600" />
            )}
          </button>

          {/* 7. Contact */}
          <button
            onClick={() => { setActiveWindow("contact"); setIsMaximized(false); }}
            className="group relative p-2 rounded-xl bg-pink-100/70 hover:bg-pink-200 text-pink-600 transition-all hover:scale-110 shadow-2xs"
            title="Let's Connect and Collaborate"
          >
            <Mail className="w-4 h-4" />
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-slate-800 text-white text-[9px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Contact
            </span>
            {activeWindow === "contact" && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-pink-600" />
            )}
          </button>

          {/* 8. Resume PDF */}
          <button
            onClick={() => { setActiveWindow("resume"); setIsMaximized(false); }}
            className="group relative p-2 rounded-xl bg-white hover:bg-pink-50 border border-pink-200 text-rose-500 transition-all hover:scale-110 shadow-2xs"
            title="Resume PDF"
          >
            <span className="text-[9px] font-extrabold">PDF</span>
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-slate-800 text-white text-[9px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Resume
            </span>
            {activeWindow === "resume" && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-rose-500" />
            )}
          </button>

          <div className="w-[1px] h-6 bg-pink-200/80 mx-0.5" />

          {/* 9. Calendar Widget Toggle */}
          <button
            onClick={() => setShowCalendarWidget(!showCalendarWidget)}
            className={`group relative p-2 rounded-xl transition-all hover:scale-110 shadow-2xs ${
              showCalendarWidget ? "bg-pink-500 text-white" : "bg-pink-100/70 hover:bg-pink-200 text-pink-600"
            }`}
            title="Calendar"
          >
            <CalendarIcon className="w-4 h-4" />
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-slate-800 text-white text-[9px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Calendar
            </span>
          </button>

          {/* 10. Trash */}
          <button
            onClick={() => { setActiveWindow("trash"); setIsMaximized(false); }}
            className="group relative p-2 rounded-xl bg-pink-100/70 hover:bg-pink-200 text-slate-500 hover:text-pink-600 transition-all hover:scale-110 shadow-2xs"
            title="Trash"
          >
            <Trash2 className="w-4 h-4" />
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-slate-800 text-white text-[9px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Trash
            </span>
            {activeWindow === "trash" && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-slate-500" />
            )}
          </button>
        </motion.div>
      </div>

      {/* ============ macOS Window System (with working Zoom/Maximize) ============ */}
      <AnimatePresence>
        {activeWindow && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-slate-900/25 backdrop-blur-xs">
            <div className="absolute inset-0 cursor-default" onClick={() => { setActiveWindow(null); setIsMaximized(false); }} />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 12 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={`relative w-full ${
                isMaximized ? "max-w-[96vw] h-[92vh] max-h-[92vh]" : "max-w-3xl max-h-[85vh]"
              } bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-pink-200/40 border border-pink-200/70 overflow-hidden flex flex-col z-10 transition-all duration-300`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Window Title Bar */}
              <div className="h-9 px-4 bg-pink-50/90 border-b border-pink-200/60 flex items-center justify-between select-none shrink-0">
                <div className="flex items-center gap-2">
                  {/* Close */}
                  <button
                    onClick={() => { setActiveWindow(null); setIsMaximized(false); }}
                    className="w-3 h-3 rounded-full bg-rose-400 hover:bg-rose-500 transition-colors flex items-center justify-center group"
                    title="Close"
                  >
                    <span className="text-[7px] text-rose-900 font-bold opacity-0 group-hover:opacity-100">✕</span>
                  </button>
                  {/* Minimize */}
                  <button
                    onClick={() => { setActiveWindow(null); setIsMaximized(false); }}
                    className="w-3 h-3 rounded-full bg-amber-400 hover:bg-amber-500 transition-colors flex items-center justify-center group"
                    title="Minimize"
                  >
                    <span className="text-[8px] text-amber-900 font-bold opacity-0 group-hover:opacity-100">−</span>
                  </button>
                  {/* Zoom (Working toggle) */}
                  <button
                    onClick={() => setIsMaximized(!isMaximized)}
                    className="w-3 h-3 rounded-full bg-emerald-400 hover:bg-emerald-500 transition-colors flex items-center justify-center group"
                    title={isMaximized ? "Restore" : "Zoom"}
                  >
                    <span className="text-[7px] text-emerald-900 font-bold opacity-0 group-hover:opacity-100">
                      {isMaximized ? "−" : "+"}
                    </span>
                  </button>
                </div>

                <div className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5 truncate max-w-sm">
                  {activeWindow === "about-user" && (<><FaApple className="w-3.5 h-3.5" /><span>About This User</span></>)}
                  {activeWindow === "project-detail" && selectedProject && (<><span>📁</span><span>{selectedProject.title}</span></>)}
                  {activeWindow === "all-projects" && (<><span>📁</span><span>Projects Finder</span></>)}
                  {activeWindow === "about" && (<><span>🌸</span><span>About Nimra Wani</span></>)}
                  {activeWindow === "experience" && (<><span>💼</span><span>Work Experience</span></>)}
                  {activeWindow === "education" && (<><span>🎓</span><span>Education & Academics</span></>)}
                  {activeWindow === "honors" && (<><span>🏆</span><span>Honors, Awards & Certifications</span></>)}
                  {activeWindow === "gallery" && (<><span>🖼️</span><span>Photo Gallery</span></>)}
                  {activeWindow === "resume" && (<><span>📄</span><span>Resume.pdf</span></>)}
                  {activeWindow === "contact" && (<><span>💌</span><span>Let's Connect and Collaborate</span></>)}
                  {activeWindow === "trash" && (<><span>🗑️</span><span>Trash — Don't Look</span></>)}
                </div>

                <div className="w-12 text-right">
                  <span className="text-[9px] text-pink-600/70 font-semibold uppercase">{isMaximized ? "Maximized" : ""}</span>
                </div>
              </div>

              {/* Window Body */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 text-slate-700">
                {/* 1. ABOUT THIS USER */}
                {activeWindow === "about-user" && (
                  <div className="text-center py-2 space-y-4 max-w-lg mx-auto">
                    <div className="w-20 h-20 min-w-[80px] min-h-[80px] max-w-[80px] max-h-[80px] mx-auto rounded-2xl p-1 bg-gradient-to-tr from-pink-400 via-purple-400 to-rose-400 shadow-xl shadow-pink-300/40 overflow-hidden shrink-0">
                      <img
                        src="/nimra-profile.jpg"
                        alt="Nimra Wani"
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-900">Nimra Wani</h2>
                      <p className="text-xs text-pink-600 font-semibold mt-0.5">Computer Science Engineer • Central University of Kashmir</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Open to Work
                      </span>
                      <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-800 text-xs font-bold">
                        Full-Stack Developer
                      </span>
                      <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
                        AI / ML Explorer
                      </span>
                    </div>

                    <div className="bg-pink-50/70 border border-pink-200/60 rounded-xl p-3.5 text-left space-y-2 text-xs">
                      <div className="flex justify-between border-b border-pink-100 pb-1">
                        <span className="text-slate-500">Degree</span>
                        <span className="font-semibold text-slate-800">B.Tech in CSE (Central University of Kashmir)</span>
                      </div>
                      <div className="flex justify-between border-b border-pink-100 pb-1">
                        <span className="text-slate-500">Location</span>
                        <span className="font-semibold text-slate-800">Srinagar, Jammu & Kashmir, India</span>
                      </div>
                      <div className="flex justify-between border-b border-pink-100 pb-1">
                        <span className="text-slate-500">Key Skills</span>
                        <span className="font-semibold text-slate-800">React, TypeScript, Python, Supabase, Tailwind, AI APIs</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Passions</span>
                        <span className="font-semibold text-pink-600">Full-Stack Architecture, Clean Code, UI/UX</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-3 pt-2">
                      <button
                        onClick={() => { setActiveWindow("contact"); setIsMaximized(false); }}
                        className="px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                      >
                        Let's Connect & Collaborate
                      </button>
                      <button
                        onClick={() => { setActiveWindow("resume"); setIsMaximized(false); }}
                        className="px-4 py-2 bg-white hover:bg-pink-50 border border-pink-200 text-pink-600 text-xs font-bold rounded-xl transition-colors"
                      >
                        View Resume
                      </button>
                    </div>
                  </div>
                )}

                {/* 2. EXPERIENCE */}
                {activeWindow === "experience" && (
                  <div className="space-y-4">
                    <div className="border-b border-pink-100 pb-2">
                      <h3 className="text-lg font-bold text-slate-900">Work & Leadership Experience</h3>
                      <p className="text-xs text-slate-500">Roles in web engineering, design leadership, open-source initiatives & student mentorship.</p>
                    </div>

                    <div className="space-y-3">
                      {experience.map((exp, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl border border-pink-200/70 bg-pink-50/20 hover:bg-pink-50/50 transition-colors"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                            <h4 className="text-sm font-bold text-slate-900">{exp.title}</h4>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-pink-100 text-pink-700 font-bold self-start sm:self-auto">
                              {exp.period}
                            </span>
                          </div>
                          <p className="text-xs text-pink-600 font-semibold mb-2">{exp.org}</p>
                          <p className="text-xs text-slate-600 leading-relaxed">{exp.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. EDUCATION */}
                {activeWindow === "education" && (
                  <div className="space-y-4">
                    <div className="border-b border-pink-100 pb-2">
                      <h3 className="text-lg font-bold text-slate-900">Academic Education & Degrees</h3>
                      <p className="text-xs text-slate-500">Formal computer science engineering curriculum and school background.</p>
                    </div>

                    <div className="space-y-3">
                      {education.map((edu, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl border border-indigo-200/70 bg-indigo-50/20 hover:bg-indigo-50/40 transition-colors"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                            <h4 className="text-sm font-bold text-slate-900">{edu.title}</h4>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 font-bold self-start sm:self-auto">
                              {edu.period}
                            </span>
                          </div>
                          <p className="text-xs text-indigo-600 font-semibold">{edu.org}</p>
                          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                            {idx === 0
                              ? "Focusing on data structures, algorithms, system design, web engineering, database architecture, and artificial intelligence exploration."
                              : "Senior secondary education with focus on Mathematics, Science, and analytical foundations."}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. HONORS, AWARDS & CERTIFICATES */}
                {activeWindow === "honors" && (
                  <div className="space-y-6">
                    <div>
                      <div className="border-b border-pink-100 pb-2 mb-3">
                        <h3 className="text-lg font-bold text-slate-900">Honors, Awards & Hackathons</h3>
                        <p className="text-xs text-slate-500">Competitive programming, design competitions, and open-source hackathons.</p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {achievements.map((ach, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl border border-amber-200/70 bg-amber-50/30 flex items-start gap-2.5"
                          >
                            <span className="text-lg shrink-0 mt-0.5">🏆</span>
                            <div>
                              <h5 className="text-xs font-bold text-slate-900">{ach.title}</h5>
                              <p className="text-[11px] text-slate-600 mt-1 leading-snug">{ach.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="border-b border-pink-100 pb-2 mb-3">
                        <h3 className="text-base font-bold text-slate-900">Verified Certifications</h3>
                        <p className="text-xs text-slate-500">Professional credentials from Microsoft, Oracle, IBM, Google Cloud, and NIT.</p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {certificates.map((cert, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl border border-pink-200/60 bg-white shadow-2xs flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-center justify-between text-[10px] text-pink-600 font-bold mb-1">
                                <span>{cert.org}</span>
                                <span className="text-slate-400 font-mono">{cert.date}</span>
                              </div>
                              <h5 className="text-xs font-bold text-slate-800">{cert.title}</h5>
                              <p className="text-[10px] text-slate-500 mt-1">{cert.skills}</p>
                            </div>
                            {cert.link && (
                              <a
                                href={cert.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[10px] text-pink-600 font-bold mt-2 hover:underline"
                              >
                                <span>View Credential</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. ALL PROJECTS FINDER */}
                {activeWindow === "all-projects" && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 border-b border-pink-100 pb-2">
                      <button
                        onClick={() => setProjectsTab("featured")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          projectsTab === "featured"
                            ? "bg-pink-500 text-white shadow-xs"
                            : "text-slate-600 hover:bg-pink-50"
                        }`}
                      >
                        Featured Projects ({FEATURED_PROJECTS.length})
                      </button>
                      <button
                        onClick={() => setProjectsTab("other")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          projectsTab === "other"
                            ? "bg-pink-500 text-white shadow-xs"
                            : "text-slate-600 hover:bg-pink-50"
                        }`}
                      >
                        Other Projects ({OTHER_PROJECTS.length})
                      </button>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      {(projectsTab === "featured" ? FEATURED_PROJECTS : OTHER_PROJECTS).map((proj) => (
                        <div
                          key={proj.id}
                          onClick={() => openProjectWindow(proj)}
                          className="group p-3.5 rounded-xl border border-pink-200/70 hover:border-pink-300 hover:shadow-md bg-pink-50/30 transition-all cursor-pointer flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-pink-100 text-pink-700">{proj.category}</span>
                              {proj.badge && <span className="text-[9px] font-semibold text-slate-400">{proj.badge}</span>}
                            </div>
                            <h3 className="font-bold text-sm text-slate-900 group-hover:text-pink-600 transition-colors">{proj.title}</h3>
                            <p className="text-xs text-slate-500 mt-1 line-clamp-2">{proj.summary}</p>
                          </div>
                          <div className="flex items-center justify-between mt-3 pt-2 border-t border-pink-100 text-[10px] text-pink-600 font-bold">
                            <span>View Details →</span>
                            <span className="text-slate-400">{proj.date}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. PROJECT DETAIL */}
                {activeWindow === "project-detail" && selectedProject && (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-pink-100">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2 py-0.5 rounded-md bg-pink-100 text-pink-700 text-[10px] font-bold uppercase">{selectedProject.category}</span>
                          {selectedProject.badge && (
                            <span className="px-2 py-0.5 rounded-md bg-pink-50 border border-pink-200 text-pink-600 text-[10px] font-bold">{selectedProject.badge}</span>
                          )}
                        </div>
                        <h2 className="text-xl sm:text-2xl font-black text-slate-900">{selectedProject.title}</h2>
                        <p className="text-xs text-pink-600 font-medium">{selectedProject.subtitle}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {selectedProject.github && (
                          <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors shadow-xs">
                            <FaGithub className="w-3.5 h-3.5" /><span>GitHub</span>
                          </a>
                        )}
                        {selectedProject.link && (
                          <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-pink-500 to-rose-400 hover:from-pink-600 hover:to-rose-500 text-white text-xs font-bold rounded-lg transition-all shadow-xs">
                            <ExternalLink className="w-3.5 h-3.5" /><span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{selectedProject.summary}</p>
                    <div className="space-y-2 pt-1">
                      <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Key Highlights</h4>
                      <div className="space-y-1.5">
                        {selectedProject.description.map((bullet, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                            <span className="text-pink-500 font-bold mt-0.5">•</span>
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="pt-2">
                      <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Technologies</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.tech.map((t, idx) => (
                          <span key={idx} className="px-2.5 py-1 rounded-md bg-pink-50 border border-pink-200/60 text-slate-700 text-xs font-medium">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 7. ABOUT NIMRA */}
                {activeWindow === "about" && (
                  <div className="space-y-4 max-w-xl mx-auto">
                    <div className="flex items-center gap-4 pb-4 border-b border-pink-100">
                      <div className="w-20 h-20 min-w-[80px] min-h-[80px] max-w-[80px] max-h-[80px] rounded-2xl p-1 bg-gradient-to-tr from-pink-400 via-purple-400 to-rose-400 shadow-md shadow-pink-300/40 overflow-hidden shrink-0">
                        <img
                          src="/nimra-profile.jpg"
                          alt="Nimra Wani"
                          className="w-full h-full object-cover rounded-xl"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-xl font-black text-slate-900 tracking-tight">Nimra Wani</h2>
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold inline-flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Open to Work
                          </span>
                        </div>
                        <p className="text-xs text-pink-600 font-semibold mt-1">Computer Science Engineer • Central University of Kashmir</p>
                        <p className="text-xs text-slate-500 mt-0.5">📍 Srinagar, Jammu & Kashmir, India</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      <p>
                        Hello! I'm a passionate full-stack developer and AI/ML practitioner dedicated to building clean, accessible, and high-impact digital experiences.
                      </p>
                      <p>
                        My journey began with curiosity in school computer labs, evolving into engineering university portals, competitive hackathon platforms, and multilingual AI translation assistants.
                      </p>
                      <p>
                        I love solving hard real-world problems with robust system architecture, clean UI design, and modern technologies.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <div className="p-2.5 rounded-xl bg-pink-50/80 border border-pink-100">
                        <p className="text-[10px] uppercase font-bold text-pink-500 tracking-wider">Role</p>
                        <p className="text-xs font-semibold text-slate-800 mt-0.5">Full Stack & AI/ML</p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-purple-50/80 border border-purple-100">
                        <p className="text-[10px] uppercase font-bold text-purple-500 tracking-wider">Education</p>
                        <p className="text-xs font-semibold text-slate-800 mt-0.5">B.Tech CSE (CUK)</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => setActiveWindow("resume")}
                        className="px-3 py-1.5 rounded-lg bg-pink-500 hover:bg-pink-600 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        View Resume
                      </button>
                      <button
                        onClick={() => setActiveWindow("contact")}
                        className="px-3 py-1.5 rounded-lg bg-pink-100 hover:bg-pink-200 text-pink-800 text-xs font-semibold transition-all flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Contact
                      </button>
                    </div>
                  </div>
                )}

                {/* 8. PHOTO GALLERY */}
                {activeWindow === "gallery" && (
                  <div className="space-y-4">
                    <GalleryView />
                  </div>
                )}

                {/* 9. RESUME */}
                {activeWindow === "resume" && (
                  <div className="space-y-4 text-center py-4">
                    <div className="w-16 h-20 mx-auto bg-pink-50 border-2 border-dashed border-pink-300 rounded-xl flex items-center justify-center text-pink-500">
                      <FileText className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800">Nimra Wani — Resume</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      View or download the official CV including full-stack engineering work, AI/ML research projects, and university credentials.
                    </p>
                    <div className="flex items-center justify-center gap-3 pt-2">
                      <a
                        href="/nimrawani_Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download PDF</span>
                      </a>
                      <a
                        href="/nimrawani_Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-pink-50 border border-pink-200 text-pink-600 text-xs font-bold rounded-xl transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Open in New Tab</span>
                      </a>
                    </div>
                  </div>
                )}

                {/* 10. CONTACT */}
                {activeWindow === "contact" && (
                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-slate-800">Let's Connect & Collaborate</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Whether you're looking for a dedicated full-stack developer, an AI engineer, or want to discuss a creative project idea, feel free to reach out!
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3 pt-2">
                      <a href="mailto:nimrawani04@gmail.com" className="flex items-center gap-3 p-3 rounded-xl bg-pink-50 hover:bg-pink-100/80 border border-pink-200 text-pink-900 transition-colors">
                        <div className="p-2 rounded-lg bg-pink-500 text-white"><Mail className="w-4 h-4" /></div>
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] uppercase font-bold text-pink-500">Email</span>
                          <p className="text-xs font-bold text-slate-800 truncate">nimrawani04@gmail.com</p>
                        </div>
                      </a>
                      <a href="https://github.com/nimrawani04" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 transition-colors">
                        <div className="p-2 rounded-lg bg-slate-900 text-white"><FaGithub className="w-4 h-4" /></div>
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] uppercase font-bold text-slate-400">GitHub</span>
                          <p className="text-xs font-bold text-slate-800 truncate">github.com/nimrawani04</p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-slate-400" />
                      </a>
                      <a href="https://www.linkedin.com/in/nimra-wani" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-slate-800 transition-colors">
                        <div className="p-2 rounded-lg bg-sky-600 text-white"><FaLinkedin className="w-4 h-4" /></div>
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] uppercase font-bold text-slate-400">LinkedIn</span>
                          <p className="text-xs font-bold text-slate-800 truncate">linkedin.com/in/nimra-wani</p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-sky-500" />
                      </a>
                    </div>
                  </div>
                )}

                {/* 11. TRASH */}
                {activeWindow === "trash" && (
                  <div className="text-center py-6 space-y-3">
                    <div className="text-4xl animate-bounce">🗑️</div>
                    <h3 className="text-xl font-bold text-slate-900">Nothing to see here!</h3>
                    <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                      Told you not to look! 😉 Only clean commits, zero merge conflicts, and lots of passion for engineering live here.
                    </p>
                    <button onClick={() => { setActiveWindow(null); setIsMaximized(false); }} className="px-4 py-2 bg-pink-500 text-white rounded-xl text-xs font-bold shadow-xs hover:bg-pink-600 transition-colors">
                      Close Trash
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ============ macOS Pink Lock Screen Overlay ============ */}
      <AnimatePresence>
        {isLocked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex flex-col items-center justify-center backdrop-blur-2xl bg-pink-100/80 select-none cursor-pointer"
            onClick={() => setIsLocked(false)}
          >
            <div className="text-center space-y-6">
              <div className="space-y-1">
                <div className="text-6xl font-extralight text-slate-800 font-mono tracking-tight">
                  {new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false })}
                </div>
                <div className="text-sm font-medium text-pink-600">
                  {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                </div>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-pink-400 to-rose-400 border-2 border-white text-white flex items-center justify-center text-2xl font-bold shadow-lg">
                  NW
                </div>
                <div className="text-base font-bold text-slate-800">Nimra Wani</div>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-pink-200 text-xs text-pink-700 font-semibold shadow-xs">
                <Unlock className="w-3.5 h-3.5" />
                <span>Click anywhere to unlock</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
