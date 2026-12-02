import { MacCalendarApp } from "./MacCalendarApp";
import { useDeviceBattery } from "./useDeviceBattery";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useDragControls, useMotionValue, useReducedMotion } from "framer-motion";
import {
  Folder as FolderIcon,
  LayoutGrid, List, ChevronLeft, Star, Lock, ChevronRight,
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
  Moon, Headphones,
  Search,
  Globe, Battery,
  Trash2,
  Briefcase,
  Image as ImageIcon,
  Edit3,
  Plus,
  CloudSun,
  Laptop,
  Unlock,
  Bot,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaApple } from "react-icons/fa";
import { useDockMotion } from "./useDockMotion";
import { MacDockIcon } from "./MacDockIcon";
import { MacMenus, type DesktopCommand } from "./MacMenus";
import { toast } from "sonner";
import { GalleryView, type PhotoCollection } from "./GalleryView";
import { MacCalendarWidget } from "./MacCalendarWidget";
import { certificates, education, experience, achievements, honors } from "../data.js";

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
function DesktopIcon({ children, label, open }: { children: React.ReactNode; label: string; open: (icon: HTMLButtonElement) => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={`Double-click to open ${label}`}
      className="mac-desktop-icon rounded-md p-1"
      onKeyDown={event => {
        if (event.metaKey && (event.key === "ArrowDown" || event.key.toLowerCase() === "o")) {
          event.preventDefault();
          open(event.currentTarget);
        }
      }}
      onDoubleClick={(event) => open(event.currentTarget)}
      onClick={(event) => {
        if (event.detail === 0 || (event.nativeEvent as PointerEvent).pointerType === "touch") open(event.currentTarget);
      }}
    >
      {children}
    </button>
  );
}

function LockScreen({ time, unlock }: { time: string; unlock: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const dismissing = useRef(false);
  const dismiss = () => {
    if (dismissing.current) return;
    dismissing.current = true;
    if (reduced || !dialog.current) return unlock();
    dialog.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: "forwards" }).onfinish = unlock;
  };
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog ref={dialog} aria-label="Lock screen" className="mac-lock-screen" onCancel={(event) => event.preventDefault()}>
      <div className="flex h-full flex-col items-center justify-between py-[10vh] text-white">
        <div className="text-center">
          <p className="text-xl font-medium">{new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</p>
          <p className="text-[clamp(5rem,13vw,10rem)] leading-none font-semibold tracking-tight tabular-nums">{time}</p>
        </div>
        <div className="flex flex-col items-center gap-3">
          <img src="/macbook/nimra-profile.jpg" alt="" className="h-20 w-20 rounded-full object-cover ring-2 ring-white/60" />
          <p className="text-xl font-semibold">Nimra Wani</p>
          <button autoFocus onClick={dismiss} className="flex items-center gap-2 rounded-full bg-black/30 px-5 py-2 text-sm focus-visible:outline-white">
            <Unlock size={15} /> Unlock
          </button>
        </div>
      </div>
    </dialog>
  );
}

const MacFolderIcon = ({ label, size = 42 }: { label: string; size?: number }) => {
  const gradient = React.useId();
  return (
    <div className="mac-folder flex flex-col items-center gap-1 select-none">
      <div
        className="relative transition-transform duration-200 group-hover:scale-110 group-active:scale-95"
        style={{ width: size, height: size * 0.85 }}
      >
        <svg
          viewBox="0 0 100 80"
          className="w-full h-full drop-shadow-[0_1px_1px_rgba(18,75,112,.35)]"
        >
          <path
            d="M 6 12 C 6 8, 9 5, 13 5 L 36 5 C 40 5, 43 8, 45 12 L 48 16 L 87 16 C 91 16, 94 19, 94 23 L 94 27 L 6 27 Z"
            fill="#60b9ef"
          />
          <rect x="10" y="16" width="80" height="20" rx="3" fill="#ffffff" opacity="0.9" />
          <path
            d="M 4 22 C 4 18, 7 15, 11 15 L 89 15 C 93 15, 96 18, 96 22 L 96 68 C 96 73, 93 76, 88 76 L 12 76 C 7 76, 4 73, 4 68 Z"
            fill={`url(#${gradient})`}
          />
          <path
            d="M 12 20 L 88 20"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.6"
          />
          <defs>
            <linearGradient id={gradient} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8ed7fc" />
              <stop offset="100%" stopColor="#399de1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <span className="mac-folder-name">
        {label}
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Desktop PDF File Icon                                             */
/* ------------------------------------------------------------------ */
const PdfFileIcon = ({ label }: { label: string }) => {
  return (
    <div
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
  bounds,
}: {
  children: React.ReactNode;
  className?: string;
  bounds: React.RefObject<HTMLDivElement>;
}) => {
  return (
    <motion.div
      drag
      data-desktop-widget
      onDragStartCapture={event => event.preventDefault()}
      style={{ touchAction: "none", userSelect: "none" }}
      dragConstraints={bounds}
      dragMomentum={false}
      dragElastic={0}
      whileDrag={{ scale: 1.05, zIndex: 45, cursor: "grabbing" }}
      className={`mac-draggable-widget cursor-grab active:cursor-grabbing ${className}`}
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
  onSwitchToRobot?: () => void;
}

export const MacDesktop: React.FC<MacDesktopProps> = ({
  onSwitchToClassic,
  onSwitchToRobot,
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
  const { batteryLevel, isCharging } = useDeviceBattery();
  const [panel, setPanel] = useState<string | null>(null);
  const [online, setOnline] = useState(navigator.onLine);
  const statusTrigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  const [spotlightQuery, setSpotlightQuery] = useState("");
  const [isLocked, setIsLocked] = useState(false);
  const [showCalendarWidget, setShowCalendarWidget] = useState(true);

  // Zoom / Maximize state for window
  const [isMaximized, setIsMaximized] = useState(false);

  // Adjustable display brightness and sound volume
  const [desktopFocus, setDesktopFocus] = useState(false);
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
  const canvasRef = useRef<HTMLDivElement>(null);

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
    | "calendar"
    | "trash"
    | null;

  const [activeWindow, selectWindow] = useState<WindowType>(null);
  const [calendarDate, setCalendarDate] = useState(() => new Date());
  const [calendarView, setCalendarView] = useState<"Month" | "Day">("Month");
  const [parked, setParked] = useState<NonNullable<WindowType>[]>([]);
  const [minimized, setMinimized] = useState(false);
  const dragControls = useDragControls();
  const windowX = useMotionValue(0);
  const windowY = useMotionValue(0);
  const windowBounds = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const zoomFrom = useRef<DOMRect | null>(null);
  const normalPosition = useRef({ x: 0, y: 0 });
  const dock = useRef<HTMLDivElement>(null);
  const [closing, setClosing] = useState(false);
  const restoreButton = useRef<HTMLButtonElement>(null);
  const restoreOrigin = useRef<DOMRect | null>(null);
  const launchButton = useRef<HTMLElement | null>(null);
  const dockButton = (id: string) => dock.current?.querySelector<HTMLElement>(`[data-app="${id}"]`) ?? null;
  const windowMotion = useDockMotion(!!activeWindow && !minimized && !closing, activeWindow === "project-detail" ? "all-projects" : activeWindow,
    () => restoreButton.current ?? restoreOrigin.current ?? (launchButton.current?.isConnected ? launchButton.current :
      dockButton(activeWindow === "project-detail" ? "all-projects" : activeWindow === "about-user" ? "about" : activeWindow || "")),
    () => {
      if (closing) {
        selectWindow(null);
        setClosing(false);
        setIsMaximized(false);
      }
    });
  const calendarMotion = useDockMotion(showCalendarWidget, "calendar", () => dockButton("calendar"), undefined, true);
  const setActiveWindow = (next: WindowType, origin?: HTMLElement) => {
    restoreOrigin.current = null;
    if (!next) {
      if (minimized) {
        selectWindow(null);
        setMinimized(false);
      } else {
        setClosing(true);
      }
      return;
    }
    setParked(list => {
      const remaining = list.filter(id => id !== next);
      if (activeWindow && minimized && activeWindow !== next && !remaining.includes(activeWindow)) remaining.push(activeWindow);
      return remaining;
    });
    launchButton.current = origin ?? null;
    setClosing(false);
    setMinimized(false);
    const withinFinder = (next === "project-detail" || next === "all-projects") &&
      (activeWindow === "project-detail" || activeWindow === "all-projects");
    if (next !== activeWindow && !withinFinder) {
      windowX.set(0);
      windowY.set(0);
    }
    selectWindow(next);
  };
  React.useLayoutEffect(() => {
    const node = windowMotion.surface.current;
    const from = zoomFrom.current;
    zoomFrom.current = null;
    if (!node || !from || reduceMotion) return;
    const to = node.getBoundingClientRect();
    const animation = node.animate([
      { translate: `${from.left - to.left + (from.width - to.width) / 2}px ${from.top - to.top + (from.height - to.height) / 2}px`,
        scale: `${from.width / to.width} ${from.height / to.height}` },
      { translate: "0px 0px", scale: "1 1" },
    ], { duration: 220, easing: "ease-out" });
    return () => animation.cancel();
  }, [isMaximized, reduceMotion, windowMotion.surface]);
  const toggleZoom = () => {
    zoomFrom.current = windowMotion.surface.current?.getBoundingClientRect() ?? null;
    if (isMaximized) {
      windowX.set(normalPosition.current.x);
      windowY.set(normalPosition.current.y);
    } else {
      normalPosition.current = { x: windowX.get(), y: windowY.get() };
      windowX.set(0);
      windowY.set(0);
    }
    setIsMaximized(value => !value);
  };
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [projectsTab, setProjectsTab] = useState<"featured" | "other">("featured");

  const [pdfScale, setPdfScale] = useState<"FitH" | "100">("FitH");
  const [photoCollection, setPhotoCollection] = useState<PhotoCollection>("library");
  const [folderView, setFolderView] = useState<"icons" | "list">("icons");
  const folderProjects = projectsTab === "featured" ? FEATURED_PROJECTS : OTHER_PROJECTS;
  const isFinder = activeWindow === "all-projects" || activeWindow === "project-detail";
  const browseFolder = (tab: "featured" | "other") => {
    setProjectsTab(tab);
    setActiveWindow("all-projects");
  };

  const openProjectWindow = (proj: ProjectItem, origin?: HTMLElement) => {
    setProjectsTab(FEATURED_PROJECTS.some(item => item.id === proj.id) ? "featured" : "other");
    setSelectedProject(proj);
    if (!isFinder) setIsMaximized(false);
    setActiveWindow("project-detail", origin);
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

  const windowCommand = (label: string, destination: WindowType) => ({
    label, run: () => { setActiveWindow(destination); setIsMaximized(false); },
  });
  const calendarCommand = { label: `${showCalendarWidget ? "Hide" : "Show"} Calendar Widget`, run: () => setShowCalendarWidget(value => !value) };
  const about = windowCommand("About This User", "about-user");
  const projects = windowCommand("Open Projects Finder", "all-projects");
  const experienceCommand = windowCommand("Work Experience", "experience");
  const foregroundName = ({
    calendar: "Calendar", gallery: "Photos", resume: "Preview", contact: "Mail", about: "Contacts",
    experience: "Experience", education: "Education", honors: "Honors",
  } as Partial<Record<NonNullable<WindowType>, string>>)[activeWindow!] ?? "Finder";
  const menuAppName = activeWindow && !minimized && !closing ? foregroundName : "Finder";
  const finderMenus = [
    { name: "Apple", groups: [[about, { ...projects, label: "System Projects..." }, experienceCommand],
      [calendarCommand, ...(onSwitchToClassic ? [{ label: "Classic Portfolio View", run: onSwitchToClassic }] : [])],
      [{ label: "Lock Screen", run: () => setIsLocked(true) }]] },
    { name: menuAppName, groups: [[about, projects], [{ label: "Spotlight Search", run: () => setPanel("spotlight") }]] },
    { name: "File", groups: [[projects, windowCommand("View Resume.pdf", "resume")],
      [{ label: "Close Active Window", shortcut: "⌘W", disabled: !activeWindow || minimized || closing, run: () => setActiveWindow(null) }]] },
    { name: "Edit", groups: [[{ label: "Edit Sticky Note Tasks", run: () => {
      if (activeWindow && !minimized) setMinimized(true);
      setIsEditingTodo(true);
      requestAnimationFrame(() => document.getElementById("mac-new-task")?.focus());
    } }, { label: "Copy Email Address", run: async () => {
      try { await navigator.clipboard.writeText("nimrawani04@gmail.com"); toast.success("Email address copied"); }
      catch { toast("Email address: nimrawani04@gmail.com"); }
    } }]] },
    { name: "View", groups: [[{ label: "View as", children: (["icons", "list"] as const).map(view => ({
      label: view === "icons" ? "Icons" : "List", checked: view === folderView,
      run: () => { setFolderView(view); browseFolder(projectsTab); },
    })) }], [calendarCommand]] },
    { name: "Go", groups: [[{ label: "Projects", children: [
      { label: "Featured Projects", run: () => browseFolder("featured") },
      { label: "Other Projects", run: () => browseFolder("other") },
    ] }], [experienceCommand, windowCommand("Education & Academics", "education"),
      windowCommand("Honors & Awards", "honors"), windowCommand("Photo Gallery", "gallery")]] },
    { name: "Window", groups: [[{ label: "Minimize", shortcut: "⌘M", disabled: !activeWindow || minimized || closing, run: () => setMinimized(true) },
      { label: isMaximized ? "Restore Size" : "Zoom", disabled: !activeWindow || minimized || closing, run: toggleZoom },
      { label: "Bring to Front", disabled: !minimized, run: () => setMinimized(false) }]] },
    { name: "Help", groups: [[about, windowCommand("Contact Developer", "contact")]] },
  ];
  const sectionMenu = (name: string, labels: string[]) => ({
    name, groups: [labels.map((label, index) => ({
      label, run: () => {
        const section = windowMotion.surface.current?.querySelectorAll<HTMLElement>("[data-menu-section]")[index];
        section?.focus({ preventScroll: true });
        section?.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "instant" : "smooth" });
      },
    }))],
  });
  const email = { label: "New Message…", run: () => { window.location.href = "mailto:nimrawani04@gmail.com"; } };
  const copyEmail = finderMenus[3].groups[0][1];
  const resumeActions = [
    { label: "Download PDF…", run: () => windowMotion.surface.current?.querySelector<HTMLAnchorElement>(".mac-preview a[download]")?.click() },
    { label: "Open PDF in New Tab", run: () => window.open("/nimrawani_Resume.pdf", "_blank", "noopener,noreferrer") },
  ];
  const collections = (["library", "albums", "favorites", "search"] as const).map(tab => ({
    label: tab.charAt(0).toUpperCase() + tab.slice(1), checked: photoCollection === tab,
    run: () => setPhotoCollection(tab),
  }));
  const applicationMenus: Record<string, {name: string; groups: DesktopCommand[][]}[]> = {
    Calendar: [{name: "View", groups: [[...(["Day", "Month"] as const).map(view => ({
      label: view, checked: calendarView === view, run: () => setCalendarView(view)
    }))], [{label: "Go to Today", run: () => setCalendarDate(new Date())}]]}],
    Photos: [{name: "View", groups: [collections]}, {name: "Image", groups: [[
      {label: "Show Favorites", run: () => setPhotoCollection("favorites")},
      {label: "Find Photos…", run: () => setPhotoCollection("search")},
    ]]}],
    Preview: [{name: "View", groups: [[
      {label: "Fit to Width", checked: pdfScale === "FitH", run: () => setPdfScale("FitH")},
      {label: "Actual Size", checked: pdfScale === "100", run: () => setPdfScale("100")},
    ]]}],
    Mail: [{name: "Message", groups: [[email, copyEmail]]}],
    Contacts: [{name: "Card", groups: [[email, copyEmail], [windowCommand("Show Résumé", "resume")]]}],
    Experience: [sectionMenu("Roles", experience.map(role => role.title))],
    Education: [sectionMenu("Degrees", education.map(degree => degree.title))],
    Honors: [sectionMenu("Awards", ["Achievements", "Verified Certifications"])],
  };
  const appMenus = applicationMenus[menuAppName];
  const menus = appMenus ? [
    finderMenus[0],
    {name: menuAppName, groups: [[{label: "Hide " + menuAppName, run: () => setMinimized(true)}]]},
    {name: "File", groups: [
      ...(menuAppName === "Preview" ? [resumeActions] : menuAppName === "Mail" ? [[email]] : []),
      [{label: "Close Window", shortcut: "⌘W", run: () => setActiveWindow(null)}],
    ]},
    ...appMenus,
    ...finderMenus.slice(-2),
  ] : finderMenus;
  const searchResults = [
    ...[...FEATURED_PROJECTS, ...OTHER_PROJECTS].map(project => ({
      label: project.title, category: project.category, keywords: project.tech.join(" "), run: () => openProjectWindow(project),
    })),
    ...[about, experienceCommand, windowCommand("Education", "education"), windowCommand("Resume", "resume"),
      windowCommand("Gallery", "gallery"), windowCommand("Contact", "contact")].map(command => ({
      ...command, category: "Portfolio", keywords: "",
    })),
  ].filter(result => `${result.label} ${result.category} ${result.keywords}`.toLowerCase().includes(spotlightQuery.trim().toLowerCase()));
  const toggleStatus = (name: string, trigger: HTMLButtonElement) => {
    if (name === "spotlight") setSpotlightQuery("");
    statusTrigger.current = trigger;
    setPanel(current => current === name ? null : name);
  };
  useEffect(() => {
    if (isLocked || isMobile) return;
    const outside = (event: PointerEvent) => {
      if (!(event.target as Element).closest("[data-menu-surface]")) setPanel(null);
    };
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape" && panel) {
        setPanel(null);
        if (["spotlight", "control", "network", "sound", "battery", "clock"].includes(panel)) statusTrigger.current?.focus();
      }
      if (event.metaKey && event.code === "Space") {
        event.preventDefault();
        setSpotlightQuery("");
        statusTrigger.current = desktopRef.current?.querySelector('[title="Spotlight Search"]') ?? null;
        setPanel(current => current === "spotlight" ? null : "spotlight");
      }
      if (event.metaKey && activeWindow && !minimized && !closing && !document.querySelector("dialog[open]")) {
        if (!panel && activeWindow === "all-projects" && (event.key === "1" || event.key === "2")) {
          event.preventDefault();
          setFolderView(event.key === "1" ? "icons" : "list");
        } else if (!panel && activeWindow === "project-detail" && event.key === "ArrowUp") {
          event.preventDefault();
          setActiveWindow("all-projects");
        } else if (event.key.toLowerCase() === "w") {
          event.preventDefault();
          setPanel(null);
          setActiveWindow(null);
        } else if (event.key.toLowerCase() === "m") {
          event.preventDefault();
          setPanel(null);
          setMinimized(true);
        }
      }
      if (event.ctrlKey && event.key === "F2") {
        event.preventDefault();
        desktopRef.current?.querySelector<HTMLButtonElement>('[data-menu="Apple"]')?.focus();
      }
    };
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("keydown", keyboard);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("keydown", keyboard);
    };
  }, [panel, isLocked, isMobile, activeWindow, minimized, closing]);

  // Small screens must not render Mac view; redirect to Classic view
  if (isMobile) {
    if (onSwitchToClassic) {
      onSwitchToClassic();
    }
    return null;
  }

  return (
    <div
      ref={desktopRef}
      className="mac-workspace relative w-full h-screen overflow-hidden text-slate-800 font-['Plus_Jakarta_Sans',sans-serif] flex flex-col justify-between select-none"
      style={{
        background: "linear-gradient(135deg, #fcd5e2 0%, #f9c5d7 30%, #f7b5cc 60%, #fabed3 100%)",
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
        className="pointer-events-none fixed inset-0 bg-black transition-opacity duration-100 z-[55]"
        style={{
          opacity: (100 - brightness) * 0.0075,
        }}
      />

      {/* ============ macOS Top Menu Bar ============ */}
      <header data-menu-surface className="mac-menubar relative z-40 flex items-center justify-between">
        <MacMenus menus={menus} panel={panel} setPanel={setPanel} />

        {/* Right side status items */}
        <div className="mac-status-items">
          {onSwitchToRobot && (
            <button
              onClick={onSwitchToRobot}
              className="mac-classic-switch"
              title="Return to Robot Hub"
            >
              <Bot size={15} aria-hidden="true" />
              <span className="hidden md:inline">Robot Hub</span>
            </button>
          )}

          {onSwitchToClassic && (
            <button
              onClick={onSwitchToClassic}
              className="mac-classic-switch"
              title="Switch to original classic portfolio"
            >
              <Globe size={15} aria-hidden="true" />
              <span className="hidden md:inline">Classic View</span>
            </button>
          )}

          <button title="Network" aria-expanded={panel === "network"} onClick={e => toggleStatus("network", e.currentTarget)} className="mac-status-button"><Wifi size={14} /></button>
          <button
            aria-expanded={panel === "sound"} onClick={e => toggleStatus("sound", e.currentTarget)}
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
          <button title="Battery" aria-expanded={panel === "battery"} onClick={e => toggleStatus("battery", e.currentTarget)} className="mac-status-button flex items-center gap-1">
            <span>{batteryLevel}%</span>
            <svg width="27" height="14" viewBox="0 0 27 14" aria-hidden="true">
              <rect x=".75" y="1" width="22.5" height="12" rx="3.4" fill="none" stroke="currentColor" opacity=".62" />
              <path d="M24.5 4.6q2.4.4 2.4 2.4t-2.4 2.4z" fill="currentColor" opacity=".55" />
              <rect x="2.3" y="2.6" width={19.4 * batteryLevel / 100} height="8.8" rx="1.8"
                fill={isCharging ? "#298347" : batteryLevel <= 20 ? "#c73d43" : "currentColor"} />
              {isCharging && <path d="m13.3 1.6-5 6.2h3.2l-.9 4.6 5-6.4h-3.1z" fill="white" stroke="#275634" strokeWidth=".55" />}
            </svg>
          </button>
          {/* Spotlight Search Toggle */}
          <button
            aria-expanded={panel === "spotlight"} onClick={e => toggleStatus("spotlight", e.currentTarget)}
            className="p-1 hover:bg-black/5 rounded transition-colors text-slate-700"
            title="Spotlight Search"
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          {/* Control Center Toggle */}
          <button
            aria-expanded={panel === "control"} onClick={e => toggleStatus("control", e.currentTarget)}
            className="p-1 hover:bg-black/5 rounded transition-colors text-slate-700"
            title="Control Center"
          >
            <span className="mac-control-glyph" aria-hidden="true"><i /><i /></span>
          </button>

          <button title="Date and Time" aria-expanded={panel === "clock"} className="mac-status-button tabular-nums" onClick={e => toggleStatus("clock", e.currentTarget)}>{timeStr}</button>
        </div>
      </header>

      {/* Control Center Dropdown */}
      <AnimatePresence>
        {panel && ["control", "network", "sound", "battery", "clock"].includes(panel) && (
          <motion.div key="status-panel" data-menu-surface role="region" style={{ right: Math.max(8, Math.min(window.innerWidth - 264, window.innerWidth - (statusTrigger.current?.getBoundingClientRect().right ?? window.innerWidth))) }}
            data-panel={panel}
            aria-label={{control: "Control Center", sound: "Sound", clock: "Date and Time", battery: "Battery", network: "Network"}[panel]}
            initial={{ opacity: 0, y: -3, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -2, scale: 0.99, pointerEvents: "none" }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.2, 0.75, 0.3, 1] }}
            className="mac-status-panel origin-top-right absolute top-8 right-3 w-64 bg-white/95 backdrop-blur-2xl border border-pink-200/80 rounded-2xl shadow-2xl p-3 z-50 text-slate-800 select-none space-y-2.5"
            onClick={(e) => e.stopPropagation()}
          >
            {panel === "control" && <>
              <div className="mac-control-grid">
                <div className="mac-control-connections">
                  <button onClick={() => setPanel("network")}><Wifi /><span><strong>Wi-Fi</strong><small>{online ? "Connected" : "Offline"}</small></span></button>
                  <button onClick={() => setPanel("sound")}><Headphones /><span><strong>Sound</strong><small>Audio output</small></span></button>
                  <button onClick={() => setPanel("battery")}><Battery /><span><strong>Battery</strong><small>{batteryLevel + "%"}</small></span></button>
                </div>
                <button className="mac-focus-pill" aria-pressed={desktopFocus} title="Show or hide desktop widgets" onClick={() => setDesktopFocus(!desktopFocus)}><Moon /><span><strong>Focus</strong><small>{desktopFocus ? "On" : "Off"}</small></span></button>
                <div className="mac-control-utilities">
                  <button onClick={() => setPanel("clock")}><CalendarIcon /><span>Calendar</span></button>
                  <button aria-label="Lock Screen" onClick={() => { setPanel(null); setIsLocked(true); }}><Lock /><span>Lock</span></button>
                </div>
              </div>
            </>}

            {panel !== "control" && panel !== "clock" && <div className="mac-detail-heading">
              <button aria-label="Back to Control Center" onClick={() => setPanel("control")}><ChevronLeft size={16} /></button>
              <strong>{{network: "Wi-Fi", sound: "Sound", battery: "Battery", clock: "Calendar"}[panel]}</strong>
            </div>}
            {(panel === "control" || panel === "sound") && ([
              {name: "Display", label: "Display Brightness", value: brightness, min: 25, icon: <Sun />, change: setBrightness},
              {name: "Sound", label: "Sound Volume", value: volume, min: 0, icon: volume ? <Volume2 /> : <VolumeX />, change: (value: number) => { setVolume(value); playVolumeFeedback(value); }}
            ]).filter(item => panel === "control" || item.name === "Sound").map(item => (
              <label key={item.name} className="mac-level">
                <strong>{item.name}</strong><span className="mac-level-track">
                  <i style={{width: ((item.value - item.min) / (100 - item.min) * 100) + "%"}} />{item.icon}
                  <input type="range" min={item.min} max="100" aria-label={item.label} value={item.value} onChange={event => item.change(Number(event.target.value))} />
                </span>
              </label>
            ))}
            {panel === "network" && <div className="mac-detail-row"><Wifi /><span><strong>Internet connection</strong><small>{online ? "Connected" : "Offline"}</small></span></div>}
            {panel === "battery" && <div className="mac-detail-row"><Battery /><span><strong>{batteryLevel + "%"}</strong>{isCharging !== null && <small>{isCharging ? "Connected to power" : "On battery power"}</small>}</span></div>}
            {panel === "clock" && <><p className="mac-date-heading">{new Date().toLocaleDateString(undefined, {weekday: "long", month: "long", day: "numeric"})}</p><MacCalendarWidget /></>}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spotlight Search Modal */}
      <AnimatePresence>
        {panel === "spotlight" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" }} transition={{ duration: reduceMotion ? 0 : 0.14 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-black/20 backdrop-blur-xs">
            <div className="absolute inset-0" onClick={() => setPanel(null)} />
            <motion.div
              initial={{ scale: 0.985, opacity: 0, y: -5 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.99, opacity: 0, y: -3 }}
              transition={{ duration: reduceMotion ? 0 : 0.16, ease: "easeOut" }}
              onKeyDown={event => {
                const items = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
                const index = items.indexOf(document.activeElement as HTMLButtonElement);
                if (items.length && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
                  event.preventDefault();
                  items[(index + (event.key === "ArrowDown" ? 1 : index < 0 ? 0 : -1) + items.length) % items.length].focus();
                } else if (event.key === "Enter" && event.target instanceof HTMLInputElement) {
                  event.preventDefault();
                  items[0]?.click();
                }
              }}
              data-menu-surface role="dialog" aria-label="Spotlight Search"
              className="mac-spotlight relative w-full max-w-lg bg-white/95 backdrop-blur-2xl border border-pink-200 rounded-2xl shadow-2xl p-3 z-10"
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
                {!searchResults.length && <p className="p-3 text-sm text-slate-500">No results found</p>}
                {searchResults.map(result => (
                  <button
                    key={result.label}
                    onClick={() => { setPanel(null); result.run(); }}
                    className="w-full text-left px-3 py-2 rounded-xl focus:bg-pink-50 hover:bg-pink-50 flex items-center justify-between text-xs transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span>📁</span>
                      <span className="font-bold text-slate-800">{result.label}</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-pink-100 text-pink-700 font-bold">{result.category}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ Main Desktop Canvas (Modeled closely on reference-laptop.jpg) ============ */}
      <main data-focus={desktopFocus} ref={canvasRef} className="mac-canvas relative z-10 flex-1 px-4 sm:px-6 md:px-8 pt-3 pb-2 flex flex-col justify-between w-full min-h-0 overflow-hidden">
        
        {/* Top Region: Left Widget Cluster + Right Widget Cluster */}
        <div className="flex items-start justify-between gap-4 w-full">
          
          {/* Top-Left Cluster: Clock, Weather, Aesthetic Cards & Battery (matching photo) */}
          <div className="flex flex-col gap-2.5">
            {/* Row 1: Big Clock Card + Weather Card */}
            <div className="flex items-stretch gap-2.5">
              {/* Big Digital Clock with cursive day/date */}
              <DraggableItem bounds={canvasRef}>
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
              <DraggableItem bounds={canvasRef}>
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
              <DraggableItem bounds={canvasRef}>
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-white/40 shadow-[0_8px_20px_rgba(232,163,184,0.3)] bg-pink-100 group">
                  <img
                    src="/macbook/turntable.jpg"
                    alt="Pastel Pink Turntable"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </DraggableItem>

              {/* Pink Chrome Dinosaur Pixel Art Card */}
              <DraggableItem bounds={canvasRef}>
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-white/40 shadow-[0_8px_20px_rgba(232,163,184,0.3)] bg-white flex items-center justify-center p-2 group">
                  <img
                    src="/macbook/pink-dino.png"
                    alt="Pink Pixel Dino"
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </DraggableItem>

              {/* Battery Progress Card (like 46% circle in photo) */}
              <DraggableItem bounds={canvasRef}>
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
                    <div className="text-base sm:text-lg font-bold font-mono">{`${batteryLevel}%`}</div>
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
                <DraggableItem bounds={canvasRef}>
                  <DesktopIcon label="Resume.pdf" open={(icon) => { setActiveWindow("resume", icon); setIsMaximized(false); }}><PdfFileIcon label="Resume.pdf" /></DesktopIcon>
                </DraggableItem>
                <DraggableItem bounds={canvasRef}>
                  <DesktopIcon label="About Me" open={(icon) => { setActiveWindow("about", icon); setIsMaximized(false); }}>
                    <MacFolderIcon label="About Me" size={44} />
                  </DesktopIcon>
                </DraggableItem>
              </div>

              {/* Aesthetic Script Calendar Widget */}
              <DraggableItem bounds={canvasRef} className={calendarMotion.hidden ? "hidden" : "hidden sm:block"}>
                <div ref={calendarMotion.surface}>
                  <MacCalendarWidget onClose={() => setShowCalendarWidget(false)} />
                </div>
              </DraggableItem>
            </div>

            {/* Aesthetic Quote Cards (like in reference photo right side) */}
            <div className="hidden md:flex items-center gap-2.5">
              {/* 'yes girl you can' Quote Card */}
              <DraggableItem bounds={canvasRef}>
                <div className="w-24 h-24 rounded-2xl overflow-hidden border border-white/40 shadow-[0_8px_20px_rgba(232,163,184,0.3)] bg-white group">
                  <img
                    src="/macbook/yes-girl-you-can.jpg"
                    alt="Yes Girl You Can"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </DraggableItem>

              {/* 'don't give up' Retro Heart Quote Card */}
              <DraggableItem bounds={canvasRef}>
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
        <div className="mac-desktop-lower my-auto py-2 flex flex-col md:flex-row items-center justify-between w-full gap-4">
          
          {/* Middle-Left: Clustered Project Folders (NOT stretched to the end, matching reference-laptop.jpg) */}
          <div className="mac-project-cluster flex flex-col gap-3 max-w-sm sm:max-w-md">
            <div className="mac-project-icons flex flex-wrap items-center gap-3 sm:gap-4">
              {FEATURED_PROJECTS.map((proj, i) => (
                <DraggableItem bounds={canvasRef} key={proj.id}>
                  <DesktopIcon label={folderLabels[i]} open={(icon) => openProjectWindow(proj, icon)}>
                    <MacFolderIcon label={folderLabels[i]} size={42} />
                  </DesktopIcon>
                </DraggableItem>
              ))}
            </div>

            {/* Frosted Blush Pink Reminders Widget (matches aesthetic macbook inspo) */}
            <DraggableItem bounds={canvasRef}>
              <div
                className="mac-reminders w-52 sm:w-56 p-3.5 bg-[#e8a3b8]/90 backdrop-blur-md border border-white/60 rounded-2xl shadow-[0_8px_24px_rgba(232,163,184,0.35)] select-none relative group mt-1 text-white"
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
                      id="mac-new-task" value={newTodoText}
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
      <div ref={dock} className="mac-dock fixed bottom-3 left-1/2 -translate-x-1/2 z-40">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative px-3 py-2 bg-white/75 backdrop-blur-2xl border border-pink-200/70 rounded-2xl shadow-[0_12px_40px_-8px_rgba(244,114,182,0.3)] flex items-center gap-1.5 sm:gap-2"
        >
          {([
            ["all-projects", "Projects"], ["about", "About Nimra"],
            ["experience", "Work Experience"], ["education", "Education"],
            ["honors", "Honors & Awards"], ["gallery", "Photo Gallery"],
            ["contact", "Let's Connect and Collaborate"], ["resume", "Resume PDF"],
            ["calendar", "Calendar"], ["trash", "Trash"],
          ] as const).map(([app, title]) => (
            <React.Fragment key={app}>
            {app === "trash" && <>
              <span aria-hidden="true" className="mac-dock-divider" />
              {parked.map(id => <button key={id} className="dock-tile mac-dock-preview" title={`Restore ${id}`}
                onClick={event => { const origin = event.currentTarget.getBoundingClientRect(); setActiveWindow(id); restoreOrigin.current = origin; }}>
                <span className="mac-mini-window"><MacDockIcon app={id === "project-detail" ? "all-projects" : id === "about-user" ? "about" : id} /></span>
              </button>)}
              {minimized && <button ref={restoreButton} className="dock-tile mac-dock-preview"
                aria-label="Restore minimized window" title="Restore minimized window"
                onClick={event => { restoreOrigin.current = event.currentTarget.getBoundingClientRect(); setMinimized(false); }}>
                <span className="mac-mini-window" aria-hidden="true"><MacDockIcon app={activeWindow === "project-detail" ? "all-projects" : activeWindow === "about-user" || !activeWindow ? "about" : activeWindow} /></span>
                <span className="dock-tip">{foregroundName}</span>
              </button>}
            </>}
            <button data-app={app} title={title} aria-label={title}
              className="dock-tile"
              onClick={event => {
                if (app === "all-projects" && activeWindow === "project-detail") {
                  if (minimized) restoreOrigin.current = event.currentTarget.getBoundingClientRect();
                  setMinimized(false);
                  setClosing(false);
                } else {
                  if (app !== activeWindow) setIsMaximized(false);
                  setActiveWindow(app, event.currentTarget);
                }
              }}>
              <span className="dock-art" aria-hidden="true"><MacDockIcon app={app} /></span>
              <span className="dock-tip" aria-hidden="true">{title}</span>
              {(parked.includes(app) || activeWindow === app || (app === "all-projects" && activeWindow === "project-detail")) && <i className="dock-indicator" />}
            </button>
            </React.Fragment>
          ))}
        </motion.div>
      </div>

      {/* ============ macOS Window System (with working Zoom/Maximize) ============ */}
      {activeWindow && (
        <div ref={windowBounds} className={`fixed inset-x-1 top-8 bottom-16 z-30 pointer-events-none items-center justify-center ${windowMotion.hidden ? "hidden" : "flex"}`}>
          <motion.div
            drag={!isMaximized}
            dragListener={false}
            dragControls={dragControls}
            dragConstraints={windowBounds}
            dragElastic={0}
            dragMomentum={false}
            style={{ x: windowX, y: windowY }}
            ref={windowMotion.surface}
            role="region"
            data-zoomed={isMaximized}
            aria-labelledby="mac-window-title"
            className={`mac-app-window relative pointer-events-auto w-full ${isMaximized ? "h-full" : "max-w-3xl max-h-full"} bg-white rounded-xl shadow-[0_18px_60px_rgba(48,25,42,.27)] border border-black/15 overflow-hidden flex flex-col`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Window Title Bar */}
            <div
              onPointerDown={(event) => {
                if (!isMaximized && !(event.target as HTMLElement).closest("button")) dragControls.start(event);
              }}
              onDoubleClick={(event) => {
                if (!(event.target as HTMLElement).closest("button")) toggleZoom();
              }}
              className="mac-titlebar touch-none h-10 px-4 bg-[#f4f1f3] border-b border-pink-200/60 flex items-center justify-between select-none shrink-0">
              <div className="flex items-center gap-2">
                {/* Close */}
                <button
                  onClick={() => { setActiveWindow(null); }}
                  className="w-3 h-3 rounded-full bg-[#ff5f57] hover:bg-[#ef514b] transition-colors flex items-center justify-center group"
                  aria-label="Close window" title="Close"
                >
                  <span className="text-[7px] text-rose-900 font-bold opacity-0 group-hover:opacity-100">✕</span>
                </button>
                {/* Minimize */}
                <button
                  onClick={() => { restoreOrigin.current = null; setMinimized(true); }}
                  className="w-3 h-3 rounded-full bg-[#febc2e] hover:bg-[#ecab24] transition-colors flex items-center justify-center group"
                  title="Minimize"
                >
                  <span className="text-[8px] text-amber-900 font-bold opacity-0 group-hover:opacity-100">−</span>
                </button>
                {/* Zoom (Working toggle) */}
                <button
                  onClick={toggleZoom}
                  className="w-3 h-3 rounded-full bg-[#28c840] hover:bg-[#20b937] transition-colors flex items-center justify-center group"
                  title={isMaximized ? "Restore" : "Zoom"}
                >
                  <span className="text-[7px] text-emerald-900 font-bold opacity-0 group-hover:opacity-100">
                    {isMaximized ? "−" : "+"}
                  </span>
                </button>
              </div>

              <div id="mac-window-title" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5 truncate max-w-sm">
                {activeWindow === "calendar" && <span>Calendar</span>}
                {activeWindow === "about-user" && (<><FaApple className="w-3.5 h-3.5" /><span>About This User</span></>)}
                {activeWindow === "project-detail" && selectedProject && (<><span>{selectedProject.title}</span></>)}
                {activeWindow === "all-projects" && (<><span>Projects Finder</span></>)}
                {activeWindow === "about" && (<><span>About Nimra Wani</span></>)}
                {activeWindow === "experience" && (<><span>Work Experience</span></>)}
                {activeWindow === "education" && (<><span>Education & Academics</span></>)}
                {activeWindow === "honors" && (<><span>Honors, Awards & Certifications</span></>)}
                {activeWindow === "gallery" && (<><span>Photo Gallery</span></>)}
                {activeWindow === "resume" && (<><span>Resume.pdf</span></>)}
                {activeWindow === "contact" && (<><span>Let's Connect and Collaborate</span></>)}
                {activeWindow === "trash" && (<><span>Trash</span></>)}
              </div>

              <div className="w-14" aria-hidden="true" />
            </div>

            {/* Window Body */}
            <div className="flex min-h-0 flex-1">
              {isFinder && (
                <aside className="mac-finder-sidebar">
                  <h3>Favorites</h3>
                  <button aria-current={projectsTab === "featured" ? "page" : undefined} onClick={() => browseFolder("featured")}><Star size={16} />Featured Projects</button>
                  <button aria-current={projectsTab === "other" ? "page" : undefined} onClick={() => browseFolder("other")}><FolderIcon size={16} />Other Projects</button>
                  <h3>Portfolio</h3>
                  <button onClick={() => setActiveWindow("gallery")}><ImageIcon size={16} />Photo Gallery</button>
                  <button onClick={() => setActiveWindow("resume")}><FileText size={16} />Resume.pdf</button>
                </aside>
              )}
              <div className={`mac-app-content min-w-0 flex-1 overflow-y-auto text-slate-700 ${["gallery", "trash", "resume", "calendar"].includes(activeWindow) ? "" : "p-5 sm:p-6"}`}>
                {isFinder && <div className="mac-finder-toolbar">
                  <button disabled={activeWindow !== "project-detail"} title="Back to projects" onClick={() => browseFolder(projectsTab)}><ChevronLeft size={17} /></button>
                  <strong>{projectsTab === "featured" ? "Featured Projects" : "Other Projects"}</strong>
                  {activeWindow === "all-projects" && <div className="mac-view-switch">
                    <button title="Icon view" aria-pressed={folderView === "icons"} onClick={() => setFolderView("icons")}><LayoutGrid size={15} /></button>
                    <button title="List view" aria-pressed={folderView === "list"} onClick={() => setFolderView("list")}><List size={16} /></button>
                  </div>}
                </div>}
              {activeWindow === "calendar" && <MacCalendarApp date={calendarDate} setDate={setCalendarDate} view={calendarView} setView={setCalendarView} />}
              {/* 1. ABOUT THIS USER */}
              {activeWindow === "about-user" && (
                <div className="text-center py-2 space-y-4 max-w-lg mx-auto">
                  <div className="w-20 h-20 min-w-[80px] min-h-[80px] max-w-[80px] max-h-[80px] mx-auto rounded-2xl p-1 bg-gradient-to-tr from-pink-400 via-purple-400 to-rose-400 shadow-xl shadow-pink-300/40 overflow-hidden shrink-0">
                    <img
                      src="/nimra-profile.jpg"
                      alt="Nimra Wani"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900">Nimra Wani</h2>
                    <p className="text-xs text-blue-600 font-semibold mt-0.5">Computer Science Engineer • Central University of Kashmir</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Open to Work
                    </span>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-pink-800 text-xs font-bold">
                      Full-Stack Developer
                    </span>
                    <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
                      AI / ML Explorer
                    </span>
                  </div>

                  <div className="bg-slate-50/70 border border-slate-200/60 rounded-lg p-3.5 text-left space-y-2 text-xs">
                    <div className="flex justify-between border-b border-slate-200 pb-1">
                      <span className="text-slate-500">Degree</span>
                      <span className="font-semibold text-slate-800">B.Tech in CSE (Central University of Kashmir)</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-1">
                      <span className="text-slate-500">Location</span>
                      <span className="font-semibold text-slate-800">Srinagar, Jammu & Kashmir, India</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-1">
                      <span className="text-slate-500">Key Skills</span>
                      <span className="font-semibold text-slate-800">React, TypeScript, Python, Supabase, Tailwind, AI APIs</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Passions</span>
                      <span className="font-semibold text-blue-600">Full-Stack Architecture, Clean Code, UI/UX</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      onClick={() => { setActiveWindow("contact"); setIsMaximized(false); }}
                      className="px-4 py-2 bg-slate-500 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-xs transition-colors"
                    >
                      Let's Connect & Collaborate
                    </button>
                    <button
                      onClick={() => { setActiveWindow("resume"); setIsMaximized(false); }}
                      className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-blue-600 text-xs font-bold rounded-lg transition-colors"
                    >
                      View Resume
                    </button>
                  </div>
                </div>
              )}

              {/* 2. EXPERIENCE */}
              {activeWindow === "experience" && (
                <div className="space-y-4">
                  <div className="border-b border-slate-200 pb-2">
                    <h3 className="text-lg font-bold text-slate-900">Work & Leadership Experience</h3>
                    <p className="text-xs text-slate-500">Roles in web engineering, design leadership, open-source initiatives & student mentorship.</p>
                  </div>

                  <div className="space-y-3">
                    {experience.map((exp, idx) => (
                      <div
                        key={idx} data-menu-section tabIndex={-1}
                        className="p-3.5 rounded-lg border border-slate-200/70 bg-slate-50/20 hover:bg-slate-50/50 transition-colors"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                          <h4 className="text-sm font-bold text-slate-900">{exp.title}</h4>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-blue-700 font-bold self-start sm:self-auto">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-xs text-blue-600 font-semibold mb-2">{exp.org}</p>
                        <p className="text-xs text-slate-600 leading-relaxed">{exp.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. EDUCATION */}
              {activeWindow === "education" && (
                <div className="space-y-4">
                  <div className="border-b border-slate-200 pb-2">
                    <h3 className="text-lg font-bold text-slate-900">Academic Education & Degrees</h3>
                    <p className="text-xs text-slate-500">Formal computer science engineering curriculum and school background.</p>
                  </div>

                  <div className="space-y-3">
                    {education.map((edu, idx) => (
                      <div
                        key={idx} data-menu-section tabIndex={-1}
                        className="p-4 rounded-lg border border-indigo-200/70 bg-indigo-50/20 hover:bg-indigo-50/40 transition-colors"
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
                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Left Side: Achievements */}
                    <div>
                      <div className="border-b border-slate-200 pb-2 mb-3">
                        <h3 data-menu-section tabIndex={-1} className="text-base font-bold text-slate-900">Achievements</h3>
                        <p className="text-xs text-slate-500">Top placements and competition wins.</p>
                      </div>
                      <div className="space-y-2.5">
                        {achievements.map((ach, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-lg border border-amber-200/70 bg-amber-50/30 flex items-start gap-2.5"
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

                    {/* Right Side: Honors & Hackathons */}
                    <div>
                      <div className="border-b border-slate-200 pb-2 mb-3">
                        <h3 data-menu-section tabIndex={-1} className="text-base font-bold text-slate-900">Honors & Hackathons</h3>
                        <p className="text-xs text-slate-500">Competitive programming & open-source hackathons.</p>
                      </div>
                      <div className="space-y-2.5">
                        {honors.map((hon, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-lg border border-blue-200/70 bg-blue-50/30 flex items-start gap-2.5"
                          >
                            <span className="text-lg shrink-0 mt-0.5">🎖️</span>
                            <div>
                              <h5 className="text-xs font-bold text-slate-900">{hon.title}</h5>
                              <p className="text-[11px] text-slate-600 mt-1 leading-snug">{hon.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="border-b border-slate-200 pb-2 mb-3">
                      <h3 data-menu-section tabIndex={-1} className="text-base font-bold text-slate-900">Verified Certifications</h3>
                      <p className="text-xs text-slate-500">Professional credentials from Microsoft, Oracle, IBM, Google Cloud, and NIT.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {certificates.map((cert, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-lg border border-slate-200/60 bg-white shadow-2xs flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between text-[10px] text-blue-600 font-bold mb-1">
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
                              className="inline-flex items-center gap-1 text-[10px] text-blue-600 font-bold mt-2 hover:underline"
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
                <div className="mac-finder-files">
                  {folderView === "list" && <div className="mac-list-head"><span>Name</span><span>Kind</span><span>Date</span></div>}
                  <div key={projectsTab + folderView} className={`mac-project-list mac-folder-${folderView}`}>
                    {folderProjects.map(project => (
                      <DesktopIcon key={project.id} label={project.title} open={() => openProjectWindow(project)}>
                        <MacFolderIcon label={project.title} size={folderView === "list" ? 23 : 60} />
                        {folderView === "list" && <><span>{project.category}</span><span>{project.date}</span></>}
                      </DesktopIcon>
                    ))}
                  </div>
                  <footer>{folderProjects.length} items</footer>
                </div>
              )}

              {/* 6. PROJECT DETAIL */}
              {activeWindow === "project-detail" && selectedProject && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-blue-700 text-[10px] font-bold uppercase">{selectedProject.category}</span>
                        {selectedProject.badge && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-blue-600 text-[10px] font-bold">{selectedProject.badge}</span>
                        )}
                      </div>
                      <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">{selectedProject.title}</h2>
                      <p className="text-xs text-blue-600 font-medium">{selectedProject.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedProject.github && (
                        <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors shadow-xs">
                          <FaGithub className="w-3.5 h-3.5" /><span>GitHub</span>
                        </a>
                      )}
                      {selectedProject.link && (
                        <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-xs font-bold rounded-lg transition-all shadow-xs">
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
                          <span className="text-blue-600 font-bold mt-0.5">•</span>
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2">
                    <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Technologies</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tech.map((t, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200/60 text-slate-700 text-xs font-medium">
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
                  <div className="flex items-center gap-4 pb-4 border-b border-slate-200">
                    <div className="w-20 h-20 min-w-[80px] min-h-[80px] max-w-[80px] max-h-[80px] rounded-2xl p-1 bg-gradient-to-tr from-pink-400 via-purple-400 to-rose-400 shadow-md shadow-pink-300/40 overflow-hidden shrink-0">
                      <img
                        src="/nimra-profile.jpg"
                        alt="Nimra Wani"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Nimra Wani</h2>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold inline-flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Open to Work
                        </span>
                      </div>
                      <p className="text-xs text-blue-600 font-semibold mt-1">Computer Science Undergraduate • Full-Stack Developer</p>
                      <p className="text-xs text-slate-500 mt-0.5">📍 Central University of Kashmir • Srinagar, J&K</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <p>
                      I'm Nimra Wani, a Computer Science undergraduate and Full-Stack Developer passionate about solving real-world problems through software development, Artificial Intelligence, and innovation.
                    </p>
                    <p>
                      I focus on building practical, user-centric applications and have worked on AI-powered platforms, intelligent assistants, and full-stack solutions, while actively contributing to open-source communities.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <div className="p-2.5 rounded-lg bg-slate-50/80 border border-slate-200">
                      <p className="text-[10px] uppercase font-bold text-blue-600 tracking-wider">Role</p>
                      <p className="text-xs font-semibold text-slate-800 mt-0.5">Full Stack & AI/ML</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-purple-50/80 border border-purple-100">
                      <p className="text-[10px] uppercase font-bold text-purple-500 tracking-wider">Education</p>
                      <p className="text-xs font-semibold text-slate-800 mt-0.5">B.Tech CSE (CUK)</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => setActiveWindow("resume")}
                      className="px-3 py-1.5 rounded-lg bg-slate-500 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      View Resume
                    </button>
                    <button
                      onClick={() => setActiveWindow("contact")}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-pink-200 text-pink-800 text-xs font-semibold transition-all flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Contact
                    </button>
                  </div>
                </div>
              )}

              {/* 8. PHOTO GALLERY */}
              {activeWindow === "gallery" && (
                <GalleryView desktop collection={photoCollection} onCollectionChange={setPhotoCollection} />
              )}

              {/* 9. RESUME */}
              {activeWindow === "resume" && (
                <div className="mac-preview">
                  <nav aria-label="Document actions">
                    <a href="/nimrawani_Resume.pdf" download><Download size={15} />Download PDF</a>
                    <a href="/nimrawani_Resume.pdf" target="_blank" rel="noopener noreferrer"><ExternalLink size={15} />Open in New Tab</a>
                  </nav>
                  <object key={pdfScale} data={`/nimrawani_Resume.pdf#${pdfScale === "100" ? "zoom=100" : "view=FitH"}`} type="application/pdf" aria-label="Nimra Wani résumé">
                    <a href="/nimrawani_Resume.pdf">Read the résumé PDF</a>
                  </object>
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
                    <a href="mailto:nimrawani04@gmail.com" className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 hover:bg-slate-100/80 border border-slate-200 text-pink-900 transition-colors">
                      <div className="p-2 rounded-lg bg-slate-500 text-white"><Mail className="w-4 h-4" /></div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] uppercase font-bold text-blue-600">Email</span>
                        <p className="text-xs font-bold text-slate-800 truncate">nimrawani04@gmail.com</p>
                      </div>
                    </a>
                    <a href="https://github.com/nimrawani04" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 transition-colors">
                      <div className="p-2 rounded-lg bg-slate-900 text-white"><FaGithub className="w-4 h-4" /></div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] uppercase font-bold text-slate-400">GitHub</span>
                        <p className="text-xs font-bold text-slate-800 truncate">github.com/nimrawani04</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                    </a>
                    <a href="https://www.linkedin.com/in/nimra-wani" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200 text-slate-800 transition-colors">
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
                <div className="mac-empty-trash">
                  <div><Trash2 size={48} strokeWidth={1.2} /><h3>Trash is empty</h3></div>
                  <footer>0 items</footer>
                </div>
              )}
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {isLocked && <LockScreen time={timeDigits} unlock={() => setIsLocked(false)} />}
    </div>
  );
};
