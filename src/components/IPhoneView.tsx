import { useDeviceBattery } from "./useDeviceBattery";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Wifi,
  Plane,
  Signal,
  Sun,
  Volume2,
  VolumeX,
  Sparkles,
  ExternalLink,
  Download,
  Mail,
  FileText,
  Briefcase,
  GraduationCap,
  Award,
  Image as ImageIcon,
  CloudSun,
  Check,
  Plus,
  Edit2,
  Trash2,
  Edit3,
  X,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Bot,
  Globe,
  Languages,
  Heart,
  Code,
  Search,
  Phone,
  Compass,
  Layers,
  Lock,
  Camera,
  Flashlight,
  Bell,
  Moon,
  Bluetooth,
  Sliders,
  Share2,
  BookOpen,
  Star,
  LayoutGrid,
  Users,
  MessageSquare,
  Clock,
  Calculator,
  Settings,
  Info,
  Music,
  Play,
  Radio,
  QrCode,
  MapPin,
  Flame,
  Copy,
  RefreshCw,
  Wind,
  Droplets,
  Eye,
  Thermometer,
  Laptop,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "../css/IPhoneView.css";
import { GalleryView } from "./GalleryView";
import { certificates, education, experience, achievements, projects } from "../data.js";

/* ------------------------------------------------------------------ */
/*  100% REAL RESUME DATA DEFINITIONS                                  */
/* ------------------------------------------------------------------ */

export interface DetailItem {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  category: "project" | "certificate" | "achievement" | "honor" | "experience" | "education";
  summary: string;
  description: string[];
  skills?: string[];
  period?: string;
  org?: string;
  link?: string;
  github?: string;
  iconName?: string;
  color?: string;
}

const projectIcons = [ShieldCheck, Bot, Globe, GraduationCap, Languages, Heart, Code, MapPin, Users, Sparkles, BookOpen, Sun];
function ProjectAppIcon({ project }: { project: DetailItem }) {
  const index = Math.max(0, RESUME_PROJECTS.findIndex(item => item.id === project.id));
  const Icon = projectIcons[index];
  return <Icon aria-hidden="true" className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.8]" />;
}

// 12 Real Projects from Nimra Wani's Resume
export const RESUME_PROJECTS: DetailItem[] = [
  {
    id: "cuk-exam",
    title: "CUK Exam Flow",
    subtitle: "Secure Exam Management System",
    badge: "Security ERP",
    category: "project",
    summary: "Secure exam management system with automated paper handling workflows, Supabase Row-Level Security, and role-based access control.",
    description: [
      "Role-based examination platform for university faculty, departmental heads, and controllers.",
      "Automated paper handling protocols eliminate leakage risks before dispatch.",
      "Supabase Row-Level Security (RLS) policies with cryptographic audit logging.",
    ],
    skills: ["React", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    github: "https://github.com/nimrawani04/secure-exam-flow",
    link: "https://secure-exam-flow.vercel.app/",
    color: "#ec4899",
  },
  {
    id: "bis-ai",
    title: "BIS AI",
    subtitle: "Product Safety Assistant",
    badge: "Standards AI",
    category: "project",
    summary: "AI-powered product verification platform inspired by BIS standards, with multilingual RAG queries and offline PWA architecture.",
    description: [
      "AI assistant verifying product safety against Indian BIS regulatory standards.",
      "Multilingual RAG pipeline for source-verified legal standards answers.",
      "Offline-capable Progressive Web App with vector caching.",
    ],
    skills: ["React", "TypeScript", "Supabase", "PostgreSQL", "PWA"],
    github: "https://github.com/nimrawani04/BIS-AI",
    link: "https://bis-ai.vercel.app/",
    color: "#f472b6",
  },
  {
    id: "2ai-conf",
    title: "2AI Conf",
    subtitle: "2026 Applied AI Conference Website",
    badge: "Official Conference",
    category: "project",
    summary: "Official applied AI conference website with responsive speaker rosters, schedules, and submission pipelines.",
    description: [
      "Design team lead and frontend engineer for the official international conference site.",
      "High-performance accessible user interface built for global attendees.",
      "Speaker roster, scheduling timetable, and paper submission workflows.",
    ],
    skills: ["TypeScript", "JavaScript", "HTML5", "CSS3"],
    github: "https://github.com/nimrawani04",
    link: "https://2ai-conference.org/",
    color: "#db2777",
  },
  {
    id: "cuk-academics",
    title: "Academic Portal",
    subtitle: "Central University of Kashmir (CUK Acadex)",
    badge: "University ERP",
    category: "project",
    summary: "Full-stack academic portal with role-based student and teacher dashboards, attendance tracking, and marks entry.",
    description: [
      "Role-based dashboards for students, teachers, and university administrators.",
      "Daily attendance tracking, internal marks management, and announcements.",
      "Normalized PostgreSQL database schema with optimistic UI updates.",
    ],
    skills: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    github: "https://github.com/m4milaad/schedule-savvy-schedules",
    link: "https://ds-cuk.vercel.app/",
    color: "#be185d",
  },
  {
    id: "gaash-ai",
    title: "GaashAI",
    subtitle: "Multilingual AI Assistant (Kashmiri, Urdu, English)",
    badge: "Regional AI",
    category: "project",
    summary: "Conversational assistant bridging Kashmiri, Urdu, and English with document OCR, translation, and speech synthesis.",
    description: [
      "Multilingual conversational assistant for Kashmiri, Urdu, and English speakers.",
      "OCR document parsing for physical manuscripts, voice input, and speech synthesis.",
      "Adaptive learning, RTL language layout alignment, and persistent chat sessions.",
    ],
    skills: ["React", "TypeScript", "AI APIs", "OCR", "Voice API", "Tailwind CSS"],
    github: "https://github.com/nimrawani04/gaashAI",
    link: "https://gaash-ai.vercel.app/",
    color: "#9d174d",
  },
  {
    id: "her-space",
    title: "Her Space",
    subtitle: "Women's Health, Safety & Support Platform",
    badge: "Health & Community",
    category: "project",
    summary: "Comprehensive platform combining health tracking, mental wellness, community support, and educational resources.",
    description: [
      "Women’s health tracking, pregnancy planning, and AI-powered health support.",
      "Integrated mentorship, career opportunities, and confidential support forums.",
      "Personalized wellness resources and verified community networks.",
    ],
    skills: ["React", "TypeScript", "Supabase", "PostgreSQL", "AI APIs", "Tailwind CSS"],
    github: "https://github.com/nimrawani04/her-space-connect",
    link: "https://her-space-connect.vercel.app/",
    color: "#f43f5e",
  },
  {
    id: "companion-ai",
    title: "Code Companion AI",
    subtitle: "AI-Powered Coding Assistant",
    badge: "GenAI Dev Tool",
    category: "project",
    summary: "Intelligent companion and personalized AI assistant adapting tone, context, natural-language code generation, and project workflows.",
    description: [
      "Context-aware prompt routing with persistent memory vectors for code explanation and refinement.",
      "Voice and text multimodal interaction layer with real-time streaming responses.",
      "Personalized task planning, study schedules, and proactive developer assistance.",
    ],
    skills: ["React", "TypeScript", "Supabase", "PostgreSQL", "AI APIs", "Tailwind CSS"],
    github: "https://github.com/nimrawani04/code-companion-ai",
    color: "#e11d48",
  },
  {
    id: "karawan",
    title: "Karawan",
    subtitle: "Intercity Carpooling Platform for Kashmir",
    badge: "Mobility Platform",
    category: "project",
    summary: "Intercity carpooling network built for daily commuters across Kashmir with route optimization and real-time ride search.",
    description: [
      "Peer-to-peer ride sharing routes catalog connecting commuters across Kashmir valleys.",
      "Driver verification, ride offer listings with seat count and fare details.",
      "Real-time ride search, bookings, in-app messaging, notifications, and rating logs.",
    ],
    skills: ["React", "TypeScript", "Supabase", "PostgreSQL", "Maps API", "Tailwind CSS"],
    github: "https://github.com/nimrawani04/kashmirkonnect",
    link: "https://kashmirkonnect.vercel.app/",
    color: "#fb7185",
  },
  {
    id: "sign-bridge",
    title: "Sign Bridge",
    subtitle: "Real-Time Indian Sign Language Platform",
    badge: "Accessibility AI",
    category: "project",
    summary: "Real-time bidirectional translation between Indian Sign Language (ISL) and spoken/written language using computer vision.",
    description: [
      "MediaPipe Vision AI engine for real-time hands and pose tracking.",
      "3D avatar animation renderer for rendering ISL signs from speech and text inputs.",
      "Accessible browser-based platform bridging deaf and hearing communities.",
    ],
    skills: ["React", "TypeScript", "MediaPipe", "3D Avatar", "WebGL", "Tailwind CSS"],
    github: "https://github.com/nimrawani04/sign-bridge-india",
    color: "#ec4899",
  },
  {
    id: "rasta-ai",
    title: "Rasta AI",
    subtitle: "Smart Assistance Platform (Cursor Hackathon 2nd)",
    badge: "Hackathon Winner",
    category: "project",
    summary: "Multi-domain AI platform for document understanding, crop intelligence, youth services, and AI assistance.",
    description: [
      "Won 2nd Position at Cursor Kashmir Hackathon (V0 by Vercel Track — NIT Srinagar).",
      "Document summarization and legal jargon translation for everyday users.",
      "Agricultural advisory engine and youth career guidance modules.",
    ],
    skills: ["React", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    github: "https://github.com/nimrawani04",
    link: "https://cursor-hackathon-roan.vercel.app/",
    color: "#db2777",
  },
  {
    id: "araaaz",
    title: "Araaaz Shop",
    subtitle: "Modern E-Commerce Website",
    badge: "E-Commerce",
    category: "project",
    summary: "Fully responsive e-commerce web platform with automated contact handling using Web3Forms and deployment on Vercel.",
    description: [
      "High-speed catalog browsing with instant product search and category filters.",
      "Automated contact handling and order inquiries powered by Web3Forms.",
      "Clean, modern UI/UX optimized for fast mobile performance and SEO.",
    ],
    skills: ["HTML", "CSS", "JavaScript", "Web3Forms", "Vercel"],
    github: "https://github.com/nimrawani04/Araaaz",
    link: "https://araaaz.vercel.app/",
    color: "#be185d",
  },
  {
    id: "smart-house",
    title: "Smart House",
    subtitle: "IoT Home Automation using Arduino",
    badge: "IoT & Hardware",
    category: "project",
    summary: "IoT-based home automation prototype integrating multiple sensors for intelligent environmental control.",
    description: [
      "Infrared and ultrasonic sensors for smart intrusion detection and environmental monitoring.",
      "Automated relay switching for intelligent lighting and temperature modulation.",
      "Embedded C++ logic with noise calibration and energy-efficient power cycling.",
    ],
    skills: ["Arduino", "C++", "Infrared Sensors", "Ultrasonic Sensors", "IoT Architecture"],
    github: "https://github.com/nimrawani04",
    color: "#9d174d",
  },
];

// Real Education from Resume (strictly B.Tech CSE at CUK & DPS Srinagar)
export const RESUME_EDUCATION: DetailItem[] = [
  {
    id: "cuk-btech",
    title: "B.Tech in Computer Science & Engineering",
    org: "Central University of Kashmir (CUK)",
    period: "2023 - 2027",
    category: "education",
    badge: "Undergraduate",
    summary: "Comprehensive four-year engineering program covering core computing theory, distributed databases, machine learning, and operating systems.",
    description: [
      "Key Courses: Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, Software Engineering, Deep Learning.",
      "Department of CS & IT leadership: Lead designer for the official Applied AI Conference website.",
      "Active participant in technical symposiums, hackathons, and university coding conclaves.",
    ],
    skills: ["Computer Science", "Algorithms", "Operating Systems", "DBMS", "Machine Learning"],
  },
  {
    id: "dps-sgr",
    title: "12th Standard (CBSE Board)",
    org: "Delhi Public School (DPS), Srinagar",
    period: "Completed 2022",
    category: "education",
    badge: "High School Honors",
    summary: "Senior secondary education focusing on Advanced Physics, Chemistry, and Mathematics with early coding and science initiatives.",
    description: [
      "Completed Senior Secondary under CBSE curriculum with high academic honors.",
      "Strong foundation in differential calculus, linear algebra, and mechanics.",
      "Participated in school robotics clubs, science exhibitions, and debate forums.",
    ],
    skills: ["Mathematics", "Physics", "Analytical Reasoning", "Foundations"],
  },
];

// Real Experience from Resume
export const RESUME_EXPERIENCE: DetailItem[] = [
  {
    id: "cuk-web-dev",
    title: "Web Developer",
    org: "Central University of Kashmir Dept of IT",
    period: "Jun 2026 – Present",
    category: "experience",
    badge: "Lead Engineer",
    summary: "Developed and maintained the international conference website, delivering a responsive and accessible user experience.",
    description: [
      "Engineered frontend architecture for the official 2AI Conference website with sub-second load times.",
      "Implemented responsive speaker rosters, schedules, and submission portals.",
      "Collaborated closely with faculty chairs and academic reviewers.",
    ],
    skills: ["TypeScript", "UI/UX", "Accessibility", "Performance"],
  },
  {
    id: "cuk-design-lead",
    title: "Design Team Lead",
    org: "Central University of Kashmir Dept of IT",
    period: "Jun 2026 – Present",
    category: "experience",
    badge: "Design Lead",
    summary: "Led the visual design team, establishing visual style guides, branding, and accessible interfaces.",
    description: [
      "Designed visual identity, banners, speaker profiles, and conference assets.",
      "Established Figma design system ensuring brand consistency.",
      "Reviewed interfaces for accessibility and multi-device compliance.",
    ],
    skills: ["Figma", "Design Systems", "Visual Branding"],
  },
  {
    id: "oscg-lead",
    title: "Campus Lead",
    org: "Open Source Global Connect (OSCG)",
    period: "Dec 2025 – Present",
    category: "experience",
    badge: "Community Lead",
    summary: "Led open-source awareness programs, organized hackathons, and mentored students in Git and open-source contributions.",
    description: [
      "Mentored 100+ students in git workflows, pull requests, and open-source ethics.",
      "Organized campus workshops in partnership with FOSS United.",
      "Advocated for inclusive tech communities and diversity in engineering.",
    ],
    skills: ["Git", "Open Source", "Mentorship", "Community Building"],
  },
  {
    id: "nit-intern",
    title: "Student Intern",
    org: "National Institute of Technology (NIT) Srinagar",
    period: "Dec 2025 – Feb 2026",
    category: "experience",
    badge: "Research Intern",
    summary: "Explored machine learning concepts and algorithms through practical assignments and applied computer science projects.",
    description: [
      "Conducted research on automated system workflows, predictive models, and data structures.",
      "Collaborated with postgraduate researchers on technical implementation.",
      "Gained hands-on mentorship from senior NIT Srinagar faculty.",
    ],
    skills: ["Python", "Machine Learning", "Algorithms", "Research"],
  },
  {
    id: "swoc-mentor",
    title: "Mentor",
    org: "Social Winter of Code (SWOC)",
    period: "Jan 2026 – Mar 2026",
    category: "experience",
    badge: "OSS Mentor",
    summary: "Guided contributors on web development, pull requests, and issue resolution in open-source projects.",
    description: [
      "Guided junior developers through React component architecture and state management.",
      "Reviewed open-source pull requests and provided constructive code reviews.",
      "Delivered live sessions on clean code practices and Git collaboration.",
    ],
    skills: ["React", "Code Review", "Mentorship"],
  },
  {
    id: "gssoc-mentor",
    title: "Mentor",
    org: "GirlScript Summer of Code (GSSoC)",
    period: "May 2026 – Present",
    category: "experience",
    badge: "Open Source Mentor",
    summary: "Supported contributors with project onboarding, issue debugging, and pull request reviews across open-source repositories.",
    description: [
      "Facilitated seamless onboarding for aspiring contributors into community codebases.",
      "Conducted thorough technical code reviews and architectural guidance.",
      "Championed diversity and women in technology through proactive mentoring.",
    ],
    skills: ["Git", "GitHub", "Code Review", "Mentorship"],
  },
  {
    id: "google-ambassador",
    title: "Student Ambassador",
    org: "Google",
    period: "May 2026 – Present",
    category: "experience",
    badge: "Campus Ambassador",
    summary: "Promoted technology awareness, developer tools, and student community engagement on campus.",
    description: [
      "Organized tech sessions and workshops on modern developer tools and cloud technologies.",
      "Built a vibrant peer community eager to innovate and build real-world software.",
      "Represented campus tech achievements to regional developer networks.",
    ],
    skills: ["Community Leadership", "Developer Advocacy", "Cloud Technologies"],
  },
];

// Clean Real Achievements from Resume (Strictly verified against CV)
export const RESUME_ACHIEVEMENTS: DetailItem[] = [
  {
    id: "ach-synertech",
    title: "1st Position – SynerTech 2026",
    org: "KCET",
    period: "2026",
    category: "achievement",
    badge: "1st Place Winner",
    summary: "Secured First Position at SynerTech 2026 for high-impact technical development and software innovation.",
    description: [
      "Recognized for superior system architecture and problem-solving excellence.",
      "Demonstrated robust software engineering and practical real-world execution.",
      "Awarded top honors by the technical symposium review committee.",
    ],
    skills: ["Full-Stack", "System Architecture", "Innovation"],
  },
  {
    id: "ach-foss",
    title: "1st Position – Open Build Challenge",
    org: "FOSS NIT Srinagar in collaboration with FOSS United",
    period: "2025",
    category: "achievement",
    badge: "1st Place Winner",
    summary: "Secured first prize for rapid collaborative software development and open-source problem solving.",
    description: [
      "Demonstrated outstanding software architecture under rapid sprint conditions.",
      "Built and deployed an open-source tool recognized by the FOSS United panel.",
      "Collaborated with peers using modern open-source practices.",
    ],
    skills: ["Rapid Prototyping", "Open Source", "Team Leadership"],
  },
  {
    id: "ach-logo",
    title: "1st Position – Logo Designing",
    org: "Cyber Conclave 2025, Central University of Kashmir",
    period: "2025",
    category: "achievement",
    badge: "Gold Award",
    summary: "Awarded First Place for creativity, visual communication, and design thinking at Cyber Conclave 2025.",
    description: [
      "Designed the winning visual emblem representing digital security and innovation.",
      "Praised by the judging panel for conceptual depth and aesthetic execution.",
      "Recognized by the Dean of Computer Science.",
    ],
    skills: ["Design Thinking", "Branding", "Visual Communication"],
  },
  {
    id: "ach-cursor",
    title: "2nd Position – Cursor Kashmir Hackathon",
    org: "V0 by Vercel Track — NIT Srinagar",
    period: "2026",
    category: "achievement",
    badge: "Silver Award",
    summary: "Built Rasta AI, an AI platform for document simplification, agricultural insights, and youth services.",
    description: [
      "Conceptualized, engineered, and pitched Rasta AI in 24 hours.",
      "Integrated language models with practical civic and agricultural use cases.",
      "Won Second Place against competing regional developer teams.",
    ],
    skills: ["AI Engineering", "Product Pitch", "Civic Tech"],
  },
  {
    id: "ach-buildsprint",
    title: "4th Rank – Portfolio BuildSprint 1.0",
    org: "Girls Leading Tech – EmpowerHer 2.0",
    period: "2026",
    category: "achievement",
    badge: "Top 5 Finalist",
    summary: "Achieved 4th Rank in national Portfolio BuildSprint 1.0 organized by Girls Leading Tech.",
    description: [
      "Built a creative, highly accessible interactive web portfolio platform.",
      "Praised for modern aesthetics, component-driven architecture, and responsive design.",
      "Selected among hundreds of participants across India.",
    ],
    skills: ["Web Design", "Frontend Engineering", "UI/UX"],
  },
  {
    id: "ach-bis",
    title: "Winner – Standard-a-Thon Hackathon",
    org: "FOSS Club, NIT Srinagar",
    period: "2025",
    category: "achievement",
    badge: "Hackathon Winner",
    summary: "Developed BIS AI, an AI-powered assistant featuring a RAG pipeline, multilingual support, and offline accessibility.",
    description: [
      "Built a compliant consumer verification tool inspired by Indian standards.",
      "Awarded top honors for technical excellence and practical social utility.",
    ],
    skills: ["RAG Pipelines", "PWA", "Vector Search"],
  },
];

// Real Honors from Resume (Each has its OWN detail view!)
export const RESUME_HONORS: DetailItem[] = [
  {
    id: "hon-tech-summit",
    title: "Coding Challenge Finalist",
    org: "Tech Summit 2025",
    period: "2025",
    category: "honor",
    badge: "Competitive Coding",
    summary: "High standing in competitive coding event focusing on algorithmic problem-solving and logical reasoning.",
    description: [
      "Solved advanced algorithmic challenges under strict time constraints.",
      "Demonstrated depth in dynamic programming, graphs, and memory optimization.",
    ],
    skills: ["Data Structures", "Algorithms", "Competitive Programming"],
  },
  {
    id: "hon-code-debug",
    title: "Code Debugging Award",
    org: "Cyber Conclave 2025",
    period: "2025",
    category: "honor",
    badge: "Specialist",
    summary: "Solved low-level debugging challenges in C, emphasizing analytical thinking and pointer resolution.",
    description: [
      "Identified memory leaks, buffer anomalies, and logic bugs in complex codebases.",
      "Top-tier analytical score among university participants.",
    ],
    skills: ["C Programming", "Debugging", "Memory Safety"],
  },
  {
    id: "hon-tech-day",
    title: "National Tech Day Coding Challenge",
    org: "National Technology Day 2024",
    period: "2024",
    category: "honor",
    badge: "Honors Standing",
    summary: "Competitive coding event focused on rapid problem solving and logical reasoning under time constraints.",
    description: [
      "Recognized for fast execution and clean, bug-free implementations.",
      "Exemplified algorithmic accuracy across competitive test cases.",
    ],
    skills: ["Problem Solving", "Logic", "Efficiency"],
  },
  {
    id: "hon-treasure",
    title: "Treasure Hunt Team Winner",
    org: "Cyber Conclave 2025",
    period: "2025",
    category: "honor",
    badge: "Teamwork",
    summary: "Team-based technical riddle challenge requiring rapid deduction, critical thinking, and time management.",
    description: [
      "Led team through multi-stage cryptographic and logic puzzles across campus.",
      "Recognized for strategic coordination and collaborative speed.",
    ],
    skills: ["Critical Thinking", "Team Leadership"],
  },
];

/* ------------------------------------------------------------------ */
/*  CUTESY GIRLY PINK WALLPAPERS (Only Pink! No Sunset Beach!)        */
/* ------------------------------------------------------------------ */
export const PINK_WALLPAPERS = [
  {
    id: "blush-glow",
    name: "🌸 Soft Blush Glow",
    bg: "linear-gradient(180deg, #ffeef4 0%, #ffd6e6 35%, #ffb6d3 70%, #f99abf 100%)",
  },
  {
    id: "princess-crown",
    name: "👑 Princess Crown",
    image: "/macbook/princess-crown-pink.jpg",
    bg: "linear-gradient(180deg, #fcd5e5 0%, #f7b5cf 100%)",
  },
  {
    id: "pink-lilies",
    name: "🌺 Pink Watercolor Lilies",
    image: "/macbook/pink-lilies-cutesy.jpg",
    bg: "linear-gradient(180deg, #ffe6f0 0%, #ffcce1 100%)",
  },
  {
    id: "hot-berry",
    name: "🎀 Strawberry Berry",
    bg: "linear-gradient(180deg, #fce7f3 0%, #fbcfe8 35%, #f472b6 75%, #db2777 100%)",
  },
];

interface IPhoneViewProps {
  onSwitchToClassic?: () => void;
}

export const IPhoneView: React.FC<IPhoneViewProps> = ({ onSwitchToClassic }) => {
  // Springboard Page State:
  // 0: Projects (Home Screen with Square Box Widgets + 4-App Quadrants)
  // 1: Certificates & Education (Square Box Widgets + Education/Cert Apps)
  // 2: Achievements & Honors (Square Box Widgets + Achievement/Honor Apps)
  // 3: App Library (Full-height categorized 2x2 square box grid, spreads down to bottom!)
  const [currentPage, selectPage] = useState<number>(0);
  const [pageDirection, setPageDirection] = useState(1);
  const reducedMotion = useReducedMotion();
  const setCurrentPage = (next: React.SetStateAction<number>) => {
    const destination = typeof next === "function" ? next(currentPage) : next;
    setPageDirection(destination >= currentPage ? 1 : -1);
    selectPage(destination);
  };
  const totalPages = 4;

  // Active Detail Sheet or App (NO DONE BUTTON, Left Swipe / < Back to return)
  const [activeItem, setActiveItem] = useState<DetailItem | null>(null);
  const [openApp, setOpenApp] = useState<
    | null
    | "phone"
    | "photos"
    | "calculator"
    | "settings"
    | "notes"
    | "weather"
    | "mail"
    | "imessage"
  >(null);

  // Expanded Folder Modal in App Library
  const [openFolder, setOpenFolder] = useState<
    null | "projects" | "certificates" | "education" | "achievements" | "honors" | "experience" | "contact" | "utilities"
  >(null);

  // Clean Achievements List from Resume (No artificial Add Achievement button!)
  const achievementsList = RESUME_ACHIEVEMENTS;

  // Interactive Notes List with Add, Edit, Delete (Preserved!)
  const [notesList, setNotesList] = useState<
    Array<{ id: number; title: string; date: string; content: string; tag: string }>
  >(() => {
    try {
      const saved = localStorage.getItem("nimra_iphone_notes");
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: 1,
        title: "GaashAI — Regional Voice & OCR Pipeline",
        date: "Nov 15, 2026",
        tag: "AI Architecture",
        content:
          "GaashAI is designed as an accessible conversational gateway for Kashmiri and Urdu speakers. Key components include:\n\n1. Optical Character Recognition (OCR) pipeline for historical manuscripts & local literature.\n2. Custom bidirectional RTL text rendering in React with full Arabic/Urdu typography.\n3. Whisper-finetuned lightweight speech-to-text pipeline with edge caching.\n4. Supabase vector embeddings for dialectical retrieval augmented generation (RAG).",
      },
      {
        id: 2,
        title: "CUK Secure Exam Flow — Threat Model",
        date: "Nov 12, 2026",
        tag: "Security ERP",
        content:
          "Key security pillars for Central University of Kashmir examination platform:\n\n• End-to-end payload signing before paper delivery to examination centres.\n• Granular Postgres Row-Level Security policies restricting question paper views until T-30 minutes.\n• Tamper-proof activity ledger logging administrative verifications.\n• Optimistic UI state with instant rollback on validation exceptions.",
      },
      {
        id: 3,
        title: "ML API Pipelines & Vector Search",
        date: "Nov 10, 2026",
        tag: "Google Cloud",
        content:
          "High-performance ML API architectures on Google Cloud:\n\n• Dataflow pre-processing pipelines with distributed map-reduce caching.\n• Custom TensorFlow checkpoints deployed via Vertex AI endpoints.\n• Batch vector generation and similarity nearest-neighbor caching.",
      },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem("nimra_iphone_notes", JSON.stringify(notesList));
    } catch {}
  }, [notesList]);

  // Notes Modal State
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  const [noteFormTitle, setNoteFormTitle] = useState("");
  const [noteFormTag, setNoteFormTag] = useState("Engineering");
  const [noteFormContent, setNoteFormContent] = useState("");
  const [activeNoteId, setActiveNoteId] = useState<number | null>(1);

  const handleOpenAddNote = () => {
    setEditingNoteId(null);
    setNoteFormTitle("");
    setNoteFormTag("AI Architecture");
    setNoteFormContent("");
    setNoteModalOpen(true);
  };

  const handleOpenEditNote = (note: {
    id: number;
    title: string;
    tag: string;
    content: string;
  }) => {
    setEditingNoteId(note.id);
    setNoteFormTitle(note.title);
    setNoteFormTag(note.tag);
    setNoteFormContent(note.content);
    setNoteModalOpen(true);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteFormTitle.trim()) return;

    if (editingNoteId) {
      setNotesList((prev) =>
        prev.map((n) =>
          n.id === editingNoteId
            ? { ...n, title: noteFormTitle, tag: noteFormTag, content: noteFormContent }
            : n
        )
      );
    } else {
      const newNote = {
        id: Date.now(),
        title: noteFormTitle,
        tag: noteFormTag || "Engineering",
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        content: noteFormContent,
      };
      setNotesList((prev) => [newNote, ...prev]);
      setActiveNoteId(newNote.id);
    }
    setNoteModalOpen(false);
  };

  const handleDeleteNote = (id: number) => {
    setNotesList((prev) => prev.filter((n) => n.id !== id));
    if (activeNoteId === id) setActiveNoteId(null);
  };

  // System State
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [notificationCenterOpen, setNotificationCenterOpen] = useState(false);
  const controlCenterRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!controlCenterOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => controlCenterRef.current?.querySelector<HTMLButtonElement>(".iphone-control-header button")?.focus());
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); setControlCenterOpen(false); }
    };
    document.addEventListener("keydown", onEscape);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onEscape);
      if (previous?.isConnected) previous.focus();
    };
  }, [controlCenterOpen]);
  const [brightness, setBrightness] = useState(88);
  const [volume, setVolume] = useState(75);
  const [showVolumeHud, setShowVolumeHud] = useState(false);
  const volumeHudTimer = useRef<any>(null);

  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [bluetoothEnabled, setBluetoothEnabled] = useState(true);
  const [cellularEnabled, setCellularEnabled] = useState(true);
  const [airplaneMode, setAirplaneMode] = useState(false);
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [nightModeOn, setNightModeOn] = useState(false);
  const [rotationLock, setRotationLock] = useState(true);
  const [focusMode, setFocusMode] = useState(false);

  // Active Wallpaper (Only Cute Pink options!)
  const [activeWallpaper, setActiveWallpaper] = useState(PINK_WALLPAPERS[0]);

  // Battery & Clock
  const { batteryLevel, isCharging } = useDeviceBattery();
  const [currentTime, setCurrentTime] = useState(new Date());

  // Dynamic Weather with Subtle Pastel Colors (NO RED, Local Places Only!)
  const [weatherCity, setWeatherCity] = useState("Srinagar");
  const [weatherTemp, setWeatherTemp] = useState(22);
  const [weatherCondition, setWeatherCondition] = useState("Partly Cloudy");
  const [weatherHigh, setWeatherHigh] = useState(24);
  const [weatherLow, setWeatherLow] = useState(14);
  const [weatherDetecting, setWeatherDetecting] = useState(false);
  const [detectedCityWeather, setDetectedCityWeather] = useState<{
    city: string;
    temp: number;
    condition: string;
    high: number;
    low: number;
  } | null>(null);

  const LOCAL_KASHMIR_WEATHER: Record<
    string,
    { temp: number; condition: string; high: number; low: number; icon: string }
  > = {
    Srinagar: { temp: 22, condition: "Partly Cloudy", high: 24, low: 14, icon: "🌤️" },
    Gulmarg: { temp: 15, condition: "Chilly Breezes", high: 17, low: 8, icon: "🏔️" },
    Pahalgam: { temp: 18, condition: "Valley Clear", high: 20, low: 10, icon: "🌲" },
  };

  const handleSelectCity = (city: string) => {
    setWeatherCity(city);
    if (detectedCityWeather && city === detectedCityWeather.city) {
      setWeatherTemp(detectedCityWeather.temp);
      setWeatherCondition(detectedCityWeather.condition);
      setWeatherHigh(detectedCityWeather.high);
      setWeatherLow(detectedCityWeather.low);
    } else if (LOCAL_KASHMIR_WEATHER[city]) {
      setWeatherTemp(LOCAL_KASHMIR_WEATHER[city].temp);
      setWeatherCondition(LOCAL_KASHMIR_WEATHER[city].condition);
      setWeatherHigh(LOCAL_KASHMIR_WEATHER[city].high);
      setWeatherLow(LOCAL_KASHMIR_WEATHER[city].low);
    } else {
      setWeatherTemp(22);
      setWeatherCondition("Partly Cloudy");
      setWeatherHigh(24);
      setWeatherLow(14);
    }
  };

  // Search Filter
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact Notifications List (Direct contact channels only!)
  const [notifications, setNotifications] = useState<Array<{
    id: string;
    app: string;
    icon: "mail" | "linkedin" | "github" | "location";
    time: string;
    title: string;
    message: string;
    color: string;
    url?: string;
    action?: "copy-email" | "open-link" | "open-about";
  }>>([
    {
      id: "contact-mail",
      app: "Mail",
      icon: "mail",
      time: "Now",
      title: "nimrawani04@gmail.com",
      message: "Direct Email • Tap to send a message or copy address",
      color: "bg-gradient-to-tr from-[#ec4899] to-[#f472b6]",
      url: "mailto:nimrawani04@gmail.com",
      action: "copy-email",
    },
    {
      id: "contact-linkedin",
      app: "LinkedIn",
      icon: "linkedin",
      time: "Now",
      title: "linkedin.com/in/nimra-wani",
      message: "Nimra Wani • Full-Stack Developer & AI/ML Engineer",
      color: "bg-[#0a66c2]",
      url: "https://www.linkedin.com/in/nimra-wani",
      action: "open-link",
    },
    {
      id: "contact-github",
      app: "GitHub",
      icon: "github",
      time: "Now",
      title: "github.com/nimrawani04",
      message: "12+ Repositories • Applied AI, ERP & Open Source Systems",
      color: "bg-[#24292e]",
      url: "https://github.com/nimrawani04",
      action: "open-link",
    },
    {
      id: "contact-location",
      app: "Location & Campus",
      icon: "location",
      time: "Now",
      title: "Central University of Kashmir (CUK)",
      message: "B.Tech Computer Science & Engineering • Srinagar, Kashmir",
      color: "bg-gradient-to-tr from-[#db2777] to-[#be185d]",
      action: "open-about",
    },
  ]);

  // Phone App State
  const [phoneTab, setPhoneTab] = useState<"contact" | "keypad" | "recents">("contact");
  const [dialedNumber, setDialedNumber] = useState("");
  const [isCalling, setIsCalling] = useState(false);
  const [callDuration, setCallDuration] = useState(0);

  // Calculator State
  const [calcDisplay, setCalcDisplay] = useState("0");
  const [calcPrevValue, setCalcPrevValue] = useState<number | null>(null);
  const [calcOperator, setCalcOperator] = useState<string | null>(null);
  const [calcWaitingForOperand, setCalcWaitingForOperand] = useState(false);

  // iMessage simulation
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "nimra" | "user"; text: string }>>([
    { sender: "nimra", text: "Welcome to my portfolio! I'm a full stack developer. Leave me a message below!" },
  ]);
  const [inputMessage, setInputMessage] = useState("");

  // Touch Swipe & Back Gesture Handlers
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const mouseStartX = useRef<number | null>(null);
  const homeIndicatorTouchStartY = useRef<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll iMessage stream to bottom on new messages
  useEffect(() => {
    if (openApp === "imessage") {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, openApp]);

  // Clock updates every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Call timer
  useEffect(() => {
    let interval: any = null;
    if (isCalling) {
      interval = setInterval(() => setCallDuration((p) => p + 1), 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [isCalling]);

  const hasRequestedWeatherLocation = useRef(false);

  // Geolocation Weather Detection (ONLY when user opens weather, NEVER on page load!)
  const detectLocationWeather = () => {
    if (!("geolocation" in navigator)) {
      setWeatherCity("Srinagar");
      return;
    }
    setWeatherDetecting(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;

          // Reverse geocode to find user's exact local town or city name
          let cityName = "Local City";
          try {
            const geoRes = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
            );
            const geoData = await geoRes.json();
            if (geoData?.city || geoData?.locality) {
              cityName = geoData.city || geoData.locality;
            }
          } catch {
            cityName = "Local City";
          }

          const res = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
          );
          const data = await res.json();
          if (data && data.current_weather) {
            const temp = Math.round(data.current_weather.temperature);
            const code = data.current_weather.weathercode;
            const cond =
              code === 0
                ? "Clear Sky"
                : code <= 2
                ? "Partly Cloudy"
                : code <= 3
                ? "Overcast"
                : code <= 67
                ? "Light Rain"
                : "Rain Showers";
            const high = data.daily ? Math.round(data.daily.temperature_2m_max[0]) : temp + 3;
            const low = data.daily ? Math.round(data.daily.temperature_2m_min[0]) : temp - 5;

            setDetectedCityWeather({
              city: cityName,
              temp,
              condition: cond,
              high,
              low,
            });
            setWeatherCity(cityName);
            setWeatherTemp(temp);
            setWeatherCondition(cond);
            setWeatherHigh(high);
            setWeatherLow(low);
          }
        } catch {
          // If error: show Srinagar only!
          setWeatherCity("Srinagar");
          setWeatherTemp(22);
          setWeatherCondition("Partly Cloudy");
          setWeatherHigh(24);
          setWeatherLow(14);
        } finally {
          setWeatherDetecting(false);
        }
      },
      () => {
        // If user denies or dismisses permission: show Srinagar only!
        setWeatherDetecting(false);
        setWeatherCity("Srinagar");
        setWeatherTemp(22);
        setWeatherCondition("Partly Cloudy");
        setWeatherHigh(24);
        setWeatherLow(14);
      },
      { timeout: 6000 }
    );
  };

  // Ask for location permission ONLY when the user opens the weather app, NEVER on website load!
  useEffect(() => {
    if (openApp === "weather" && !hasRequestedWeatherLocation.current) {
      hasRequestedWeatherLocation.current = true;
      detectLocationWeather();
    }
  }, [openApp]);



  // Back Navigation Helper
  const handleBackNavigation = () => {
    if (activeItem) {
      setActiveItem(null);
      return;
    }
    if (openFolder) {
      setOpenFolder(null);
      return;
    }
    if (openApp) {
      if (openApp === "phone" && phoneTab !== "contact") {
        setPhoneTab("contact");
        return;
      }
      setOpenApp(null);
      return;
    }
    if (controlCenterOpen) {
      setControlCenterOpen(false);
      return;
    }
    if (notificationCenterOpen) {
      setNotificationCenterOpen(false);
      return;
    }
  };

  // Touch Swipe Handlers for Swiping Back or Changing Pages
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX.current;
    const diffY = e.changedTouches[0].clientY - touchStartY.current;

    // Pull down from top bar to open Control Center or Notification Center
    if (touchStartY.current < 60 && diffY > 60) {
      if (touchStartX.current > window.innerWidth / 2) {
        setControlCenterOpen(true);
      } else {
        setNotificationCenterOpen(true);
      }
    } else if (!activeItem && !openApp && !openFolder && Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
      // Horizontal swipe between Springboard pages
      if (diffX < 0) {
        setCurrentPage((p) => Math.min(totalPages - 1, p + 1));
      } else {
        setCurrentPage((p) => Math.max(0, p - 1));
      }
    } else if (activeItem || openApp || openFolder) {
      // Left-edge swipe to go back
      if (touchStartX.current < 50 && diffX > 60) {
        handleBackNavigation();
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    mouseStartX.current = e.clientX;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (mouseStartX.current === null) return;
    const diffX = e.clientX - mouseStartX.current;
    if (activeItem || openApp || openFolder) {
      if (mouseStartX.current < 60 && diffX > 50) {
        handleBackNavigation();
      }
    } else if (!activeItem && !openApp && !openFolder) {
      if (diffX < -50) {
        setCurrentPage((p) => Math.min(totalPages - 1, p + 1));
      } else if (diffX > 50) {
        setCurrentPage((p) => Math.max(0, p - 1));
      }
    }
    mouseStartX.current = null;
  };

  // Dismiss a notification
  const dismissNotification = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Tap a contact notification to trigger channel action
  const handleNotificationClick = (notif: typeof notifications[0]) => {
    if (notif.action === "copy-email" || notif.icon === "mail") {
      navigator.clipboard?.writeText("nimrawani04@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
      window.location.href = "mailto:nimrawani04@gmail.com";
    } else if (notif.url) {
      window.open(notif.url, "_blank", "noopener,noreferrer");
    } else if (notif.action === "open-about" || notif.icon === "location") {
      setNotificationCenterOpen(false);
      setPhoneTab("contact");
      setOpenApp("phone");
    }
  };

  const restoreDefaultNotifications = () => {
    setNotifications([
      {
        id: "contact-mail",
        app: "Mail",
        icon: "mail",
        time: "Now",
        title: "nimrawani04@gmail.com",
        message: "Direct Email • Tap to send a message or copy address",
        color: "bg-gradient-to-tr from-[#ec4899] to-[#f472b6]",
        url: "mailto:nimrawani04@gmail.com",
        action: "copy-email",
      },
      {
        id: "contact-linkedin",
        app: "LinkedIn",
        icon: "linkedin",
        time: "Now",
        title: "linkedin.com/in/nimra-wani",
        message: "Nimra Wani • Full-Stack Developer & AI/ML Engineer",
        color: "bg-[#0a66c2]",
        url: "https://www.linkedin.com/in/nimra-wani",
        action: "open-link",
      },
      {
        id: "contact-github",
        app: "GitHub",
        icon: "github",
        time: "Now",
        title: "github.com/nimrawani04",
        message: "12+ Repositories • Applied AI, ERP & Open Source Systems",
        color: "bg-[#24292e]",
        url: "https://github.com/nimrawani04",
        action: "open-link",
      },
      {
        id: "contact-location",
        app: "Location & Campus",
        icon: "location",
        time: "Now",
        title: "Central University of Kashmir (CUK)",
        message: "B.Tech Computer Science & Engineering • Srinagar, Kashmir",
        color: "bg-gradient-to-tr from-[#db2777] to-[#be185d]",
        action: "open-about",
      },
    ]);
  };

  // Calculator logic
  const handleCalcInputDigit = (digit: string) => {
    if (calcWaitingForOperand) {
      setCalcDisplay(digit);
      setCalcWaitingForOperand(false);
    } else {
      setCalcDisplay(calcDisplay === "0" ? digit : calcDisplay + digit);
    }
  };

  const handleCalcInputDecimal = () => {
    if (calcWaitingForOperand) {
      setCalcDisplay("0.");
      setCalcWaitingForOperand(false);
      return;
    }
    if (!calcDisplay.includes(".")) {
      setCalcDisplay(calcDisplay + ".");
    }
  };

  const handleCalcClear = () => {
    setCalcDisplay("0");
    setCalcPrevValue(null);
    setCalcOperator(null);
    setCalcWaitingForOperand(false);
  };

  const handleCalcPerformOperation = (nextOperator: string) => {
    const inputValue = parseFloat(calcDisplay);
    if (calcPrevValue === null) {
      setCalcPrevValue(inputValue);
    } else if (calcOperator) {
      const currentValue = calcPrevValue || 0;
      let newValue = currentValue;
      if (calcOperator === "+") newValue = currentValue + inputValue;
      else if (calcOperator === "-") newValue = currentValue - inputValue;
      else if (calcOperator === "×") newValue = currentValue * inputValue;
      else if (calcOperator === "÷") newValue = currentValue / inputValue;
      setCalcDisplay(String(newValue));
      setCalcPrevValue(newValue);
    }
    setCalcWaitingForOperand(true);
    setCalcOperator(nextOperator === "=" ? null : nextOperator);
  };

  // Universal iOS Home Indicator: return to springboard home screen
  const goToHomeScreen = () => {
    setNoteModalOpen(false);
    setActiveItem(null);
    setOpenFolder(null);
    setOpenApp(null);
    setIsCalling(false);
    setControlCenterOpen(false);
    setNotificationCenterOpen(false);
    setCurrentPage(0);
  };

  // Predefined prompts for interactive curated messages
  const QUICK_PROMPTS = [
    "Tell me about your projects",
    "Tell me about HerSpace",
    "What is GaashAI?",
    "Tell me about your research paper",
    "Are you open to work?",
    "How can I contact you?",
  ];

  // iMessage Send with smart keyword responses and curated queries
  const handleSendMessage = (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText ?? inputMessage;
    if (!textToSend.trim()) return;
    const userText = textToSend.trim();
    setChatMessages((p) => [...p, { sender: "user", text: userText }]);
    if (!customText) setInputMessage("");

    setTimeout(() => {
      let reply = "";
      const lower = userText.toLowerCase();

      if (lower.includes("herspace") || lower.includes("her space")) {
        reply = "HerSpace is a comprehensive women's health, safety, and community platform featuring wellness tracking, mentorship networks, and AI-powered health advice. Live at: https://her-space-connect.vercel.app/";
      } else if (lower.includes("gaash") || lower.includes("gash") || lower.includes("gaashai")) {
        reply = "GaashAI is a regional multilingual AI assistant bridging Kashmiri, Urdu, and English with document OCR, text translation, and speech synthesis. Live at: https://gaash-ai.vercel.app/";
      } else if (lower.includes("cuk") || lower.includes("exam") || lower.includes("exam flow")) {
        reply = "CUK Exam Flow is an automated, secure examination management system built with Supabase Row-Level Security, role-based workflows, and cryptographic audit logs. Live at: https://secure-exam-flow.vercel.app/";
      } else if (lower.includes("bis") || lower.includes("safety") || lower.includes("standards")) {
        reply = "BIS AI is an AI-powered product safety and regulatory standards verification platform with multilingual RAG queries and offline PWA architecture. Live at: https://bis-ai.vercel.app/";
      } else if (lower.includes("research") || lower.includes("paper") || lower.includes("memory") || lower.includes("llm") || lower.includes("agent") || lower.includes("closed-loop")) {
        reply = "I am actively researching and authoring a paper on 'Closed-Loop Memory Lifecycles for LLM Agents', focusing on persistent episodic memory, consolidation, and long-horizon autonomy for AI agents.";
      } else if (lower.includes("open to work") || lower.includes("hire") || lower.includes("job") || lower.includes("available") || lower.includes("opportunity")) {
        reply = "Yes, I am actively Open to Work! I'm actively seeking full-time and internship opportunities in software engineering, full stack development, and AI/ML. You can reach me via email at nimrawani04@gmail.com or on LinkedIn at linkedin.com/in/nimra-wani.";
      } else if (lower.includes("contact") || lower.includes("email") || lower.includes("reach") || lower.includes("touch") || lower.includes("call") || lower.includes("message") || lower.includes("linkedin")) {
        reply = "You can reach me directly via email at nimrawani04@gmail.com or on LinkedIn at linkedin.com/in/nimra-wani. Feel free to get in touch anytime!";
      } else if (lower.includes("project") || lower.includes("portfolio") || lower.includes("built") || lower.includes("apps") || lower.includes("creations")) {
        reply = "My major projects include HerSpace (Women's Health & Support), GaashAI (Multilingual Regional AI), CUK Exam Flow (Secure ERP), and BIS AI (Product Safety Assistant). Which one would you like to explore?";
      } else if (lower.includes("resume") || lower.includes("cv")) {
        reply = "You can view and download my official curriculum vitae anytime from the Utilities folder on the home screen or directly via /nimrawani_Resume.pdf.";
      } else if (lower.includes("hi") || lower.includes("hello") || lower.includes("hey") || lower.includes("salam")) {
        reply = "Hi! Great to connect with you. How can I help you explore my projects, research, or experience?";
      } else if (lower.includes("skill") || lower.includes("tech") || lower.includes("stack")) {
        reply = "My core stack includes React, TypeScript, Python, Supabase, PostgreSQL, Tailwind CSS, MediaPipe, and modern AI/LLM APIs.";
      } else {
        reply = "Sorry, I didn't get your message. You can ask me about my projects (HerSpace, GaashAI, CUK Exam Flow, BIS AI), my research paper on LLM Agents, my tech stack, or my contact info (email & LinkedIn)!";
      }

      setChatMessages((p) => [...p, { sender: "nimra", text: reply }]);
    }, 600);
  };

  // Strict 24-hour military time formatting (HH:mm - NO AM/PM!)
  const hours = currentTime.getHours().toString().padStart(2, "0");
  const minutes = currentTime.getMinutes().toString().padStart(2, "0");
  const timeStr = `${hours}:${minutes}`;
  const dayNum = currentTime.getDate();
  const monthName = currentTime.toLocaleDateString("en-US", { month: "long" });
  const weekdayCalligraphy = currentTime.toLocaleDateString("en-US", { weekday: "long" });

  return (
    <div
      className="iphone-view relative w-full h-[100dvh] max-h-[100dvh] flex flex-col justify-between overflow-hidden select-none font-sans"
      style={{
        background: activeWallpaper.image
          ? `url(${activeWallpaper.image}) center/cover no-repeat`
          : activeWallpaper.bg,
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {/* Night Shift Amber Glow Filter if Enabled */}
      {nightModeOn && (
        <div className="absolute inset-0 bg-amber-400/10 pointer-events-none z-40 transition-opacity" />
      )}

      {/* Dim Overlay when Brightness Slider is lowered */}
      <div
        className="absolute inset-0 bg-black pointer-events-none z-40 transition-opacity"
        style={{ opacity: (100 - brightness) * 0.007 }}
      />

      {/* =================================================================== */}
      {/*  iOS STATUS BAR & DYNAMIC ISLAND (Native Sans Time!)               */}
      {/* =================================================================== */}
      <div className="iphone-status relative z-30 shrink-0 flex items-center justify-between px-6 pt-2 pb-1 text-slate-800 font-semibold text-xs drop-shadow-xs">
        {/* Left: Clock (Clean native iOS status bar style!) */}
        <button aria-label="Notification Centre"
          onClick={() => setNotificationCenterOpen(true)}
          className="flex items-center gap-1 cursor-pointer hover:opacity-80 active:scale-95 transition-transform"
          title="Tap for Notification Centre"
        >
          <span className="font-semibold text-xs tracking-tight text-[#4a1828]">
            {timeStr}
          </span>

        </button>

        {/* Center: Dynamic Island Pill */}
        <button aria-label="Control Center"
          onClick={() => setControlCenterOpen(true)}
          className="iphone-island w-24 h-6 bg-black rounded-full flex items-center justify-between px-2.5 shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-all"
          title="Dynamic Island • Tap for Control Center"
        >
          <span className="iphone-island-lens" aria-hidden="true" />
        </button>

        {/* Right: Cellular or Wi-Fi, Battery */}
        <button aria-label="Control Center"
          onClick={() => setControlCenterOpen(true)}
          className="flex items-center gap-2 cursor-pointer hover:opacity-80 active:scale-95 transition-transform"
          title="Tap for Control Center"
        >
          {!wifiEnabled ? (
            <span className="text-[10px] text-[#4a1828] font-bold">5G</span>
          ) : (
            <Wifi className="w-3.5 h-3.5 text-[#4a1828]" />
          )}
          <div className="flex items-center gap-0.5">
            <span className="text-[10px] font-bold text-[#4a1828]">{batteryLevel}%</span>
            <div className="w-5 h-2.5 border border-[#4a1828] rounded-[4px] p-0.5 flex items-center">
              <div
                className="h-full bg-gradient-to-r from-pink-500 to-rose-600 rounded-[2px] transition-all"
                style={{ width: `${batteryLevel}%` }}
              />
            </div>
          </div>
        </button>
      </div>

      {/* =================================================================== */}
      {/*  SPRINGBOARD HORIZONTAL SWIPER (4 PAGES)                            */}
      {/* =================================================================== */}
      <div className="iphone-springboard relative z-20 flex-1 min-h-0 flex flex-col justify-between px-3 sm:px-5 pt-0.5 pb-0 overflow-hidden select-none">
        <AnimatePresence initial={false} custom={pageDirection} mode="popLayout">
          {/* ------------------------------------------------------------- */}
          {/*  PAGE 0: PROJECTS SCREEN (Real Resume Projects & Box Widgets!) */}
          {/* ------------------------------------------------------------- */}
          {currentPage === 0 && (
            <motion.div
              key="page-0"
              custom={pageDirection}
              variants={{
                enter: (direction: number) => ({ opacity: 0, x: reducedMotion ? 0 : direction * 36 }),
                shown: { opacity: 1, x: 0 },
                leave: (direction: number) => ({ opacity: 0, x: reducedMotion ? 0 : -direction * 36 }),
              }}
              initial="enter" animate="shown" exit="leave"
              transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.2, 0.75, 0.3, 1] }}
              className="iphone-home-page flex-1 min-h-0 flex flex-col justify-between py-0.5 gap-1 sm:gap-2 overflow-hidden"
            >
              {/* ZONE 1 (Top): Square Box Weather Widget on Left + 4 Real Projects on Right */}
              <div className="flex-1 min-h-0 grid grid-cols-2 gap-2 sm:gap-3 items-center">
                <div
                  onClick={() => setOpenApp("weather")}
                  className="h-full max-h-[125px] sm:max-h-[160px] aspect-square mx-auto rounded-[18px] sm:rounded-[24px] overflow-hidden relative shadow-md border border-white/90 p-2 sm:p-3 flex flex-col justify-between cursor-pointer group active:scale-95 transition-all select-none"
                >
                  <div aria-hidden="true" className="iphone-weather-sky absolute inset-0" />

                  <div className="relative z-10">
                    <div className="flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-white/95">
                      <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-pink-300" />
                      <span>{weatherCity}</span>
                    </div>
                    <div className="text-4xl font-light tracking-tight mt-0.5 text-white">
                      {weatherTemp}°
                    </div>
                  </div>

                  <div className="relative z-10 text-[9px] sm:text-[9.5px] text-white/90">
                    <div className="flex items-center gap-1 font-medium">
                      <span>🌤️</span>
                      <span>{weatherCondition}</span>
                    </div>
                    <div className="text-[8.5px] sm:text-[9px] text-white/80">
                      H: {weatherHigh}° L: {weatherLow}°
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1 sm:gap-2 text-center h-full max-h-[125px] sm:max-h-[160px] items-center content-center justify-items-center">
                  {RESUME_PROJECTS.slice(0, 4).map((p) => (
                    <button
                      key={p.id}
                      data-project-app={p.id} onClick={() => setActiveItem(p)}
                      className="flex flex-col items-center group active:scale-95 transition-transform cursor-pointer max-w-[62px] w-full"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-[18px] bg-gradient-to-b from-white/95 via-pink-50/90 to-[#fed9e5]/90 border border-white/90 shadow-xs flex items-center justify-center shrink-0">
                        <ProjectAppIcon project={p} />
                      </div>
                      <span className="text-[8.5px] sm:text-[10px] font-semibold text-[#4a1828] text-center mt-0.5 truncate max-w-[56px] sm:max-w-[64px] block leading-tight">
                        {p.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* ZONE 2 (Middle): 4 Real Projects on Left + Princess Crown Box Widget on Right */}
              <div className="flex-1 min-h-0 grid grid-cols-2 gap-2 sm:gap-3 items-center">
                <div className="grid grid-cols-2 gap-1 sm:gap-2 text-center h-full max-h-[125px] sm:max-h-[160px] items-center content-center justify-items-center">
                  {RESUME_PROJECTS.slice(4, 8).map((p) => (
                    <button
                      key={p.id}
                      data-project-app={p.id} onClick={() => setActiveItem(p)}
                      className="flex flex-col items-center group active:scale-95 transition-transform cursor-pointer max-w-[62px] w-full"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-[18px] bg-gradient-to-b from-white/95 via-pink-50/90 to-[#fed9e5]/90 border border-white/90 shadow-xs flex items-center justify-center shrink-0">
                        <ProjectAppIcon project={p} />
                      </div>
                      <span className="text-[8.5px] sm:text-[10px] font-semibold text-[#4a1828] text-center mt-0.5 truncate max-w-[56px] sm:max-w-[64px] block leading-tight">
                        {p.title}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="h-full max-h-[125px] sm:max-h-[160px] aspect-square mx-auto rounded-[18px] sm:rounded-[24px] overflow-hidden shadow-md relative group bg-gradient-to-tr from-pink-200 to-rose-200">
                  <img
                    src="/macbook/princess-crown-pink.jpg"
                    alt="Princess Crown"
                    className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* ZONE 3 (Bottom): Cursive Date Box Widget on Left (15 BIGGER!) + 4 Real Projects on Right */}
              <div className="flex-1 min-h-0 grid grid-cols-2 gap-2 sm:gap-3 items-center">
                <div className="h-full max-h-[125px] sm:max-h-[160px] aspect-square mx-auto rounded-[18px] sm:rounded-[24px] bg-gradient-to-br from-pink-50/95 via-pink-100/90 to-rose-100/80 border border-white/90 shadow-md p-1.5 sm:p-2.5 flex flex-col justify-between select-none">
                  <div className="text-[10px] sm:text-xs font-['Caveat',cursive] text-pink-600 font-bold tracking-wider text-center">
                    {weekdayCalligraphy}
                  </div>
                  <div className="text-center my-auto flex items-center justify-center">
                    <span className="text-4xl sm:text-5xl font-black font-['Playfair_Display',serif] text-[#9d174d] leading-none drop-shadow-xs tracking-tighter">
                      {dayNum}
                    </span>
                  </div>
                  <div className="text-[9.5px] sm:text-[11px] font-['Caveat',cursive] text-pink-700 font-bold text-center">
                    {monthName} • Kashmir
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1 sm:gap-2 text-center h-full max-h-[125px] sm:max-h-[160px] items-center content-center justify-items-center">
                  {RESUME_PROJECTS.slice(8, 12).map((p) => (
                    <button
                      key={p.id}
                      data-project-app={p.id} onClick={() => setActiveItem(p)}
                      className="flex flex-col items-center group active:scale-95 transition-transform cursor-pointer max-w-[62px] w-full"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-[18px] bg-gradient-to-b from-white/95 via-pink-50/90 to-[#fed9e5]/90 border border-white/90 shadow-xs flex items-center justify-center shrink-0">
                        <ProjectAppIcon project={p} />
                      </div>
                      <span className="text-[8.5px] sm:text-[10px] font-semibold text-[#4a1828] text-center mt-0.5 truncate max-w-[56px] sm:max-w-[64px] block leading-tight">
                        {p.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ------------------------------------------------------------- */}
          {/*  PAGE 1: CERTIFICATES & EDUCATION                              */}
          {/* ------------------------------------------------------------- */}
          {currentPage === 1 && (
            <motion.div
              key="page-1"
              custom={pageDirection}
              variants={{
                enter: (direction: number) => ({ opacity: 0, x: reducedMotion ? 0 : direction * 36 }),
                shown: { opacity: 1, x: 0 },
                leave: (direction: number) => ({ opacity: 0, x: reducedMotion ? 0 : -direction * 36 }),
              }}
              initial="enter" animate="shown" exit="leave"
              transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.2, 0.75, 0.3, 1] }}
              className="iphone-home-page flex-1 min-h-0 flex flex-col justify-between py-0.5 gap-1 sm:gap-2 overflow-hidden"
            >
              {/* ZONE 1 (Top): Pink Lilies Box Widget on Left + 2 Education & 2 Experience Apps on Right */}
              <div className="flex-1 min-h-0 grid grid-cols-2 gap-2 sm:gap-3 items-center">
                <div className="h-full max-h-[125px] sm:max-h-[160px] aspect-square mx-auto rounded-[18px] sm:rounded-[24px] overflow-hidden border border-pink-200/70 shadow-md relative group bg-gradient-to-tr from-pink-100 to-rose-100">
                  <img
                    src="/macbook/pink-lilies-cutesy.jpg"
                    alt="Pink Lilies"
                    className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-1 sm:gap-2 text-center h-full max-h-[125px] sm:max-h-[160px] items-center content-center justify-items-center">
                  <button
                    onClick={() => setActiveItem(RESUME_EDUCATION[0])}
                    className="flex flex-col items-center group active:scale-95 transition-transform cursor-pointer max-w-[62px] w-full"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-[18px] bg-gradient-to-b from-white/95 via-pink-50/90 to-[#fed9e5]/90 border border-white/90 shadow-xs flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-[#9e2a52] stroke-[1.8]" />
                    </div>
                    <span className="text-[8.5px] sm:text-[10px] font-semibold text-[#4a1828] text-center mt-0.5 truncate max-w-[56px] sm:max-w-[64px] block leading-tight">
                      B.Tech CSE
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveItem(RESUME_EDUCATION[1])}
                    className="flex flex-col items-center group active:scale-95 transition-transform cursor-pointer max-w-[62px] w-full"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-[18px] bg-gradient-to-b from-white/95 via-pink-50/90 to-[#fed9e5]/90 border border-white/90 shadow-xs flex items-center justify-center shrink-0">
                      <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-[#9e2a52] stroke-[1.8]" />
                    </div>
                    <span className="text-[8.5px] sm:text-[10px] font-semibold text-[#4a1828] text-center mt-0.5 truncate max-w-[56px] sm:max-w-[64px] block leading-tight">
                      DPS Srinagar
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveItem(RESUME_EXPERIENCE[0])}
                    className="flex flex-col items-center group active:scale-95 transition-transform cursor-pointer max-w-[62px] w-full"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-[18px] bg-gradient-to-b from-white/95 via-pink-50/90 to-[#fed9e5]/90 border border-white/90 shadow-xs flex items-center justify-center shrink-0">
                      <Code className="w-5 h-5 sm:w-6 sm:h-6 text-[#9e2a52] stroke-[1.8]" />
                    </div>
                    <span className="text-[8.5px] sm:text-[10px] font-semibold text-[#4a1828] text-center mt-0.5 truncate max-w-[56px] sm:max-w-[64px] block leading-tight">
                      Web Dev
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveItem(RESUME_EXPERIENCE[1])}
                    className="flex flex-col items-center group active:scale-95 transition-transform cursor-pointer max-w-[62px] w-full"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-[18px] bg-gradient-to-b from-white/95 via-pink-50/90 to-[#fed9e5]/90 border border-white/90 shadow-xs flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#9e2a52] stroke-[1.8]" />
                    </div>
                    <span className="text-[8.5px] sm:text-[10px] font-semibold text-[#4a1828] text-center mt-0.5 truncate max-w-[56px] sm:max-w-[64px] block leading-tight">
                      Design Lead
                    </span>
                  </button>
                </div>
              </div>

              {/* ZONE 2 (Middle): 4 Certificates on Left + Barbie Engineer Box Widget on Right */}
              <div className="flex-1 min-h-0 grid grid-cols-2 gap-2 sm:gap-3 items-center">
                <div className="grid grid-cols-2 gap-1 sm:gap-2 text-center h-full max-h-[125px] sm:max-h-[160px] items-center content-center justify-items-center">
                  {certificates.slice(0, 4).map((cert, idx) => (
                    <button
                      key={idx}
                      onClick={() =>
                        setActiveItem({
                          id: `cert-${idx}`,
                          title: cert.title,
                          org: cert.org,
                          period: cert.date,
                          category: "certificate",
                          summary: `Official credential in ${cert.skills}.`,
                          description: [
                            `Issued by ${cert.org} on ${cert.date}.`,
                            `Core competencies mastered: ${cert.skills}.`,
                          ],
                          link: cert.link,
                        })
                      }
                      className="flex flex-col items-center group active:scale-95 transition-transform cursor-pointer max-w-[62px] w-full"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-[18px] bg-gradient-to-b from-white/95 via-pink-50/90 to-[#fed9e5]/90 border border-white/90 shadow-xs flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5 sm:w-6 sm:h-6 text-[#9e2a52] stroke-[1.8]" />
                      </div>
                      <span className="text-[8.5px] sm:text-[10px] font-semibold text-[#4a1828] text-center mt-0.5 truncate max-w-[56px] sm:max-w-[64px] block leading-tight">
                        {cert.title.split(" ")[0]} {cert.title.split(" ")[1] || ""}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="h-full max-h-[125px] sm:max-h-[160px] aspect-square mx-auto rounded-[18px] sm:rounded-[24px] overflow-hidden border border-pink-200/70 shadow-md relative group bg-gradient-to-tr from-pink-100 to-rose-100">
                  <img
                    src="/macbook/barbie-engineer.jpg"
                    alt="Barbie Engineer"
                    className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* ZONE 3 (Bottom): "Life Goes On" Box Widget + 4 More Certificates */}
              <div className="flex-1 min-h-0 grid grid-cols-2 gap-2 sm:gap-3 items-center">
                <div className="h-full max-h-[125px] sm:max-h-[160px] aspect-square mx-auto rounded-[18px] sm:rounded-[24px] overflow-hidden border border-pink-200/70 shadow-md relative group bg-gradient-to-tr from-pink-100 to-rose-100">
                  <img
                    src="/macbook/life-goes-on.jpg"
                    alt="Life Goes On"
                    className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-1 sm:gap-2 text-center h-full max-h-[125px] sm:max-h-[160px] items-center content-center justify-items-center">
                  {certificates.slice(4, 8).map((cert, idx) => (
                    <button
                      key={idx}
                      onClick={() =>
                        setActiveItem({
                          id: `cert-ext-${idx}`,
                          title: cert.title,
                          org: cert.org,
                          period: cert.date,
                          category: "certificate",
                          summary: `Official credential in ${cert.skills}.`,
                          description: [
                            `Issued by ${cert.org} on ${cert.date}.`,
                            `Verified skills: ${cert.skills}.`,
                          ],
                          link: cert.link,
                        })
                      }
                      className="flex flex-col items-center group active:scale-95 transition-transform cursor-pointer max-w-[62px] w-full"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-[18px] bg-gradient-to-b from-white/95 via-pink-50/90 to-[#fed9e5]/90 border border-white/90 shadow-xs flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5 sm:w-6 sm:h-6 text-[#9e2a52] stroke-[1.8]" />
                      </div>
                      <span className="text-[8.5px] sm:text-[10px] font-semibold text-[#4a1828] text-center mt-0.5 truncate max-w-[56px] sm:max-w-[64px] block leading-tight">
                        {cert.title.split(" ")[0]} {cert.title.split(" ")[1] || ""}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ------------------------------------------------------------- */}
          {/*  PAGE 2: ACHIEVEMENTS & HONORS (Clean Resume Entries!)       */}
          {/* ------------------------------------------------------------- */}
          {currentPage === 2 && (
            <motion.div
              key="page-2"
              custom={pageDirection}
              variants={{
                enter: (direction: number) => ({ opacity: 0, x: reducedMotion ? 0 : direction * 36 }),
                shown: { opacity: 1, x: 0 },
                leave: (direction: number) => ({ opacity: 0, x: reducedMotion ? 0 : -direction * 36 }),
              }}
              initial="enter" animate="shown" exit="leave"
              transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.2, 0.75, 0.3, 1] }}
              className="iphone-home-page flex-1 min-h-0 flex flex-col justify-between py-0.5 gap-1 sm:gap-2 overflow-hidden"
            >
              {/* ZONE 1 (Top): Star Girl Box Widget on Left + 4 Achievements on Right */}
              <div className="flex-1 min-h-0 grid grid-cols-2 gap-2 sm:gap-3 items-center">
                <div className="h-full max-h-[125px] sm:max-h-[160px] aspect-square mx-auto rounded-[18px] sm:rounded-[24px] overflow-hidden border border-pink-200/70 shadow-md relative group bg-gradient-to-tr from-pink-100 to-rose-100">
                  <img
                    src="/macbook/star-girl.png"
                    alt="Star Girl"
                    className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-1 sm:gap-2 text-center h-full max-h-[125px] sm:max-h-[160px] items-center content-center justify-items-center">
                  {achievementsList.slice(0, 4).map((ach) => (
                    <button
                      key={ach.id}
                      onClick={() => setActiveItem(ach)}
                      className="flex flex-col items-center group active:scale-95 transition-transform cursor-pointer max-w-[62px] w-full"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-[18px] bg-gradient-to-b from-white/95 via-pink-50/90 to-[#fed9e5]/90 border border-white/90 shadow-xs flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5 sm:w-6 sm:h-6 text-[#9e2a52] stroke-[1.8]" />
                      </div>
                      <span className="text-[8.5px] sm:text-[10px] font-semibold text-[#4a1828] text-center mt-0.5 truncate max-w-[56px] sm:max-w-[64px] block leading-tight">
                        {ach.title.split("–")[1]?.trim() || ach.title.split(" ")[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* ZONE 2 (Middle): 4 Honors on Left + "She is an engineer" Box Widget on Right */}
              <div className="flex-1 min-h-0 grid grid-cols-2 gap-2 sm:gap-3 items-center">
                <div className="grid grid-cols-2 gap-1 sm:gap-2 text-center h-full max-h-[125px] sm:max-h-[160px] items-center content-center justify-items-center">
                  {RESUME_HONORS.slice(0, 4).map((hon) => (
                    <button
                      key={hon.id}
                      onClick={() => setActiveItem(hon)}
                      className="flex flex-col items-center group active:scale-95 transition-transform cursor-pointer max-w-[62px] w-full"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-[18px] bg-gradient-to-b from-white/95 via-pink-50/90 to-[#fed9e5]/90 border border-white/90 shadow-xs flex items-center justify-center shrink-0">
                        <Star className="w-5 h-5 sm:w-6 sm:h-6 text-[#9e2a52] stroke-[1.8]" />
                      </div>
                      <span className="text-[8.5px] sm:text-[10px] font-semibold text-[#4a1828] text-center mt-0.5 truncate max-w-[56px] sm:max-w-[64px] block leading-tight">
                        {hon.title.split(" ")[0]} {hon.title.split(" ")[1] || ""}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="h-full max-h-[125px] sm:max-h-[160px] aspect-square mx-auto rounded-[18px] sm:rounded-[24px] overflow-hidden border border-pink-200/70 shadow-md relative group bg-gradient-to-tr from-pink-100 to-rose-100 flex items-center justify-center p-2 text-center">
                  <span className="text-xs sm:text-sm font-serif font-bold text-[#831843] italic px-2">
                    "She is an engineer."
                  </span>
                </div>
              </div>

              {/* ZONE 3 (Bottom): "Git It Girl" Box Widget on Left + 4 Experiences on Right */}
              <div className="flex-1 min-h-0 grid grid-cols-2 gap-2 sm:gap-3 items-center">
                <div className="h-full max-h-[125px] sm:max-h-[160px] aspect-square mx-auto rounded-[18px] sm:rounded-[24px] overflow-hidden border border-pink-200/70 shadow-md relative group bg-gradient-to-tr from-pink-100 to-rose-100 p-2 flex items-center justify-center">
                  <img
                    src="/macbook/git-it-girl.jpg"
                    alt="Git It Girl"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-1 sm:gap-2 text-center h-full max-h-[125px] sm:max-h-[160px] items-center content-center justify-items-center">
                  {RESUME_EXPERIENCE.slice(2, 6).map((exp) => (
                    <button
                      key={exp.id}
                      onClick={() => setActiveItem(exp)}
                      className="flex flex-col items-center group active:scale-95 transition-transform cursor-pointer max-w-[62px] w-full"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] sm:rounded-[18px] bg-gradient-to-b from-white/95 via-pink-50/90 to-[#fed9e5]/90 border border-white/90 shadow-xs flex items-center justify-center shrink-0">
                        <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-[#9e2a52] stroke-[1.8]" />
                      </div>
                      <span className="text-[8.5px] sm:text-[10px] font-semibold text-[#4a1828] text-center mt-0.5 truncate max-w-[56px] sm:max-w-[64px] block leading-tight">
                        {exp.title.split(" ")[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ------------------------------------------------------------- */}
          {/*  PAGE 3: APP LIBRARY (All Boxes! Spreads Down to Bottom!)     */}
          {/* ------------------------------------------------------------- */}
          {currentPage === 3 && (
            <motion.div
              key="page-3"
              custom={pageDirection}
              variants={{
                enter: (direction: number) => ({ opacity: 0, x: reducedMotion ? 0 : direction * 36 }),
                shown: { opacity: 1, x: 0 },
                leave: (direction: number) => ({ opacity: 0, x: reducedMotion ? 0 : -direction * 36 }),
              }}
              initial="enter" animate="shown" exit="leave"
              transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.2, 0.75, 0.3, 1] }}
              className="iphone-library-page flex-1 min-h-0 flex flex-col justify-between space-y-2.5 pb-1"
            >
              {/* Search Bar */}
              <div className="relative shrink-0">
                <Search className="w-4 h-4 text-pink-700/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search folders"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/80 text-xs font-semibold text-[#4a1828] placeholder-pink-800/40 focus:outline-hidden focus:ring-2 focus:ring-pink-400"
                />
              </div>

              {searchQuery.trim() && !["projects", "certificates", "education", "experience", "achievements", "honors", "utilities", "contact"].some(name => name.includes(searchQuery.trim().toLowerCase())) &&
                <p className="text-center text-sm py-5">No folders found</p>}
              {/* Categorized 1:1 Square Boxes Grid: Spreads down till the bottom dock! */}
              <div className="iphone-library-grid grid grid-cols-2 gap-3 flex-1 min-h-0 overflow-y-auto pr-0.5 pb-2">
                {/* 1. PROJECTS BOX */}
                <button type="button" hidden={!"projects".includes(searchQuery.trim().toLowerCase())}
                  onClick={() => setOpenFolder("projects")}
                  className="w-full aspect-square rounded-[28px] bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_8px_20px_rgba(244,114,182,0.14)] p-3 flex flex-col justify-between cursor-pointer group hover:bg-white/75 active:scale-95 transition-all"
                >
                  <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-pink-100/40 rounded-2xl flex-1 items-center justify-center mb-1">
                    {RESUME_PROJECTS.slice(0, 4).map((p, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-xl bg-pink-500/20 flex items-center justify-center text-pink-700 text-xs font-bold"
                      >
                        <Code className="w-4 h-4" />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[11px] font-bold text-[#4a1828] font-['Playfair_Display',serif]">
                      Projects
                    </span>
                    <span className="text-[9.5px] text-pink-700 font-bold">
                      {RESUME_PROJECTS.length}
                    </span>
                  </div>
                </button>

                {/* 2. CERTIFICATES BOX */}
                <button type="button" hidden={!"certificates".includes(searchQuery.trim().toLowerCase())}
                  onClick={() => setOpenFolder("certificates")}
                  className="w-full aspect-square rounded-[28px] bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_8px_20px_rgba(244,114,182,0.14)] p-3 flex flex-col justify-between cursor-pointer group hover:bg-white/75 active:scale-95 transition-all"
                >
                  <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-pink-100/40 rounded-2xl flex-1 items-center justify-center mb-1">
                    {certificates.slice(0, 4).map((c, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-700 text-xs font-bold"
                      >
                        <Award className="w-4 h-4" />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[11px] font-bold text-[#4a1828] font-['Playfair_Display',serif]">
                      Certificates
                    </span>
                    <span className="text-[9.5px] text-pink-700 font-bold">
                      {certificates.length}
                    </span>
                  </div>
                </button>

                {/* 3. EDUCATION BOX */}
                <button type="button" hidden={!"education".includes(searchQuery.trim().toLowerCase())}
                  onClick={() => setOpenFolder("education")}
                  className="w-full aspect-square rounded-[28px] bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_8px_20px_rgba(244,114,182,0.14)] p-3 flex flex-col justify-between cursor-pointer group hover:bg-white/75 active:scale-95 transition-all"
                >
                  <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-purple-100/40 rounded-2xl flex-1 items-center justify-center mb-1">
                    <div className="w-8 h-8 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-700">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-700">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-700">
                      <Award className="w-4 h-4" />
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-700">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[11px] font-bold text-[#4a1828] font-['Playfair_Display',serif]">
                      Education
                    </span>
                    <span className="text-[9.5px] text-purple-700 font-bold">
                      {RESUME_EDUCATION.length}
                    </span>
                  </div>
                </button>

                {/* 4. EXPERIENCE BOX */}
                <button type="button" hidden={!"experience".includes(searchQuery.trim().toLowerCase())}
                  onClick={() => setOpenFolder("experience")}
                  className="w-full aspect-square rounded-[28px] bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_8px_20px_rgba(244,114,182,0.14)] p-3 flex flex-col justify-between cursor-pointer group hover:bg-white/75 active:scale-95 transition-all"
                >
                  <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-pink-100/40 rounded-2xl flex-1 items-center justify-center mb-1">
                    {RESUME_EXPERIENCE.slice(0, 4).map((e, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-700 text-xs font-bold"
                      >
                        <Briefcase className="w-4 h-4" />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[11px] font-bold text-[#4a1828] font-['Playfair_Display',serif]">
                      Experience
                    </span>
                    <span className="text-[9.5px] text-pink-700 font-bold">
                      {RESUME_EXPERIENCE.length}
                    </span>
                  </div>
                </button>

                {/* 5. ACHIEVEMENTS BOX */}
                <button type="button" hidden={!"achievements".includes(searchQuery.trim().toLowerCase())}
                  onClick={() => setOpenFolder("achievements")}
                  className="w-full aspect-square rounded-[28px] bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_8px_20px_rgba(244,114,182,0.14)] p-3 flex flex-col justify-between cursor-pointer group hover:bg-white/75 active:scale-95 transition-all"
                >
                  <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-pink-100/40 rounded-2xl flex-1 items-center justify-center mb-1">
                    {achievementsList.map((a, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-700 text-xs font-bold"
                      >
                        <Flame className="w-4 h-4" />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[11px] font-bold text-[#4a1828] font-['Playfair_Display',serif]">
                      Achievements
                    </span>
                    <span className="text-[9.5px] text-pink-700 font-bold">
                      {achievementsList.length}
                    </span>
                  </div>
                </button>

                {/* 6. HONORS BOX */}
                <button type="button" hidden={!"honors".includes(searchQuery.trim().toLowerCase())}
                  onClick={() => setOpenFolder("honors")}
                  className="w-full aspect-square rounded-[28px] bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_8px_20px_rgba(244,114,182,0.14)] p-3 flex flex-col justify-between cursor-pointer group hover:bg-white/75 active:scale-95 transition-all"
                >
                  <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-pink-100/40 rounded-2xl flex-1 items-center justify-center mb-1">
                    {RESUME_HONORS.map((h, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-xl bg-rose-500/20 flex items-center justify-center text-rose-700 text-xs font-bold"
                      >
                        <Star className="w-4 h-4" />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[11px] font-bold text-[#4a1828] font-['Playfair_Display',serif]">
                      Honors
                    </span>
                    <span className="text-[9.5px] text-pink-700 font-bold">
                      {RESUME_HONORS.length}
                    </span>
                  </div>
                </button>

                {/* 7. UTILITIES BOX (Classic Portfolio + Resume PDF together in Utilities folder!) */}
                <button type="button" hidden={!"utilities".includes(searchQuery.trim().toLowerCase())}
                  onClick={() => setOpenFolder("utilities")}
                  className="w-full aspect-square rounded-[28px] bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_8px_20px_rgba(244,114,182,0.14)] p-3 flex flex-col justify-between cursor-pointer group hover:bg-white/75 active:scale-95 transition-all"
                >
                  <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-pink-100/40 rounded-2xl flex-1 items-center justify-center mb-1">
                    <div className="w-8 h-8 rounded-xl bg-pink-500/20 flex items-center justify-center text-pink-700">
                      <Laptop className="w-4 h-4" />
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-rose-500/20 flex items-center justify-center text-rose-700">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-pink-500/20 flex items-center justify-center text-pink-700">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-rose-500/20 flex items-center justify-center text-rose-700">
                      <Download className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[11px] font-bold text-[#4a1828] font-['Playfair_Display',serif]">
                      Utilities
                    </span>
                    <span className="text-[9.5px] text-pink-700 font-bold">2 Items</span>
                  </div>
                </button>

                {/* 8. CONTACT BOX */}
                <button type="button" hidden={!"contact".includes(searchQuery.trim().toLowerCase())}
                  onClick={() => setOpenFolder("contact")}
                  className="w-full aspect-square rounded-[28px] bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_8px_20px_rgba(244,114,182,0.14)] p-3 flex flex-col justify-between cursor-pointer group hover:bg-white/75 active:scale-95 transition-all"
                >
                  <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-pink-100/40 rounded-2xl flex-1 items-center justify-center mb-1">
                    <div className="w-8 h-8 rounded-xl bg-pink-500/20 flex items-center justify-center text-pink-700">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-pink-500/20 flex items-center justify-center text-pink-700">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-pink-500/20 flex items-center justify-center text-pink-700">
                      <FaGithub className="w-4 h-4" />
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-pink-500/20 flex items-center justify-center text-pink-700">
                      <FaLinkedin className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[11px] font-bold text-[#4a1828] font-['Playfair_Display',serif]">
                      Contact
                    </span>
                    <span className="text-[9.5px] text-pink-700 font-bold">4 Links</span>
                  </div>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 4-Dot Springboard Page Indicator */}
        <div className="iphone-page-dots flex items-center justify-center gap-1.5 py-0.5 sm:py-1 shrink-0">
          {[0, 1, 2, 3].map((page) => (
            <button
              key={page}
              aria-label={`Home page ${page + 1} of 4`}
              aria-current={currentPage === page ? "page" : undefined}
              onClick={() => setCurrentPage(page)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentPage === page
                  ? "w-5 bg-[#b8295b] shadow-xs"
                  : "w-1.5 bg-[#b8295b]/35 hover:bg-[#b8295b]/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* =================================================================== */}
      {/*  EXPANDED FOLDER POPOVER                                            */}
      {/* =================================================================== */}
      <AnimatePresence>
        {openFolder && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" }} transition={{ duration: reducedMotion ? 0 : 0.18 }}
            className="iphone-folder-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md p-4">
            <div className="absolute inset-0" onClick={() => setOpenFolder(null)} />
            <motion.div
              initial={{ scale: reducedMotion ? 1 : 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: reducedMotion ? 1 : 0.94, opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.2, ease: "easeOut" }}
              className="iphone-folder relative w-full max-w-xs bg-white/95 backdrop-blur-2xl border border-white/90 rounded-[32px] p-5 shadow-2xl z-10 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Folder Header */}
              <div className="flex items-center justify-between border-b border-pink-100 pb-2">
                <span className="text-sm font-bold text-[#4a1828] capitalize font-['Playfair_Display',serif]">
                  {openFolder}
                </span>
                <button
                  aria-label="Close folder" onClick={() => setOpenFolder(null)}
                  className="w-7 h-7 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-700 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Items Inside Folder */}
              <div className="grid grid-cols-3 gap-3 max-h-[55vh] overflow-y-auto p-1">
                {openFolder === "projects" &&
                  RESUME_PROJECTS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setOpenFolder(null);
                        setActiveItem(p);
                      }}
                      className="flex flex-col items-center group active:scale-95 transition-transform"
                    >
                      <div className="w-14 h-14 rounded-[20px] bg-pink-50 border border-pink-100 shadow-xs flex items-center justify-center">
                        <Code className="w-6 h-6 text-pink-600" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#4a1828] text-center mt-1 truncate max-w-[64px]">
                        {p.title}
                      </span>
                    </button>
                  ))}

                {openFolder === "certificates" &&
                  certificates.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setOpenFolder(null);
                        setActiveItem({
                          id: `cert-folder-${i}`,
                          title: c.title,
                          org: c.org,
                          period: c.date,
                          category: "certificate",
                          summary: `Official credential in ${c.skills}.`,
                          description: [`Issued by ${c.org} on ${c.date}.`, `Skills: ${c.skills}`],
                          link: c.link,
                        });
                      }}
                      className="flex flex-col items-center group active:scale-95 transition-transform"
                    >
                      <div className="w-14 h-14 rounded-[20px] bg-purple-50 border border-purple-100 shadow-xs flex items-center justify-center">
                        <Award className="w-6 h-6 text-purple-600" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#4a1828] text-center mt-1 truncate max-w-[64px]">
                        {c.title.split(" ")[0]} {c.title.split(" ")[1] || ""}
                      </span>
                    </button>
                  ))}

                {openFolder === "achievements" &&
                  achievementsList.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => {
                        setOpenFolder(null);
                        setActiveItem(a);
                      }}
                      className="flex flex-col items-center group active:scale-95 transition-transform"
                    >
                      <div className="w-14 h-14 rounded-[20px] bg-amber-50 border border-amber-100 shadow-xs flex items-center justify-center">
                        <Flame className="w-6 h-6 text-amber-500" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#4a1828] text-center mt-1 truncate max-w-[64px]">
                        {a.title.split("–")[1]?.trim() || a.title.split(" ")[0]}
                      </span>
                    </button>
                  ))}

                {openFolder === "honors" &&
                  RESUME_HONORS.map((h) => (
                    <button
                      key={h.id}
                      onClick={() => {
                        setOpenFolder(null);
                        setActiveItem(h);
                      }}
                      className="flex flex-col items-center group active:scale-95 transition-transform"
                    >
                      <div className="w-14 h-14 rounded-[20px] bg-rose-50 border border-rose-100 shadow-xs flex items-center justify-center">
                        <Star className="w-6 h-6 text-rose-500" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#4a1828] text-center mt-1 truncate max-w-[64px]">
                        {h.title.split(" ")[0]} {h.title.split(" ")[1] || ""}
                      </span>
                    </button>
                  ))}

                {openFolder === "experience" &&
                  RESUME_EXPERIENCE.map((e) => (
                    <button
                      key={e.id}
                      onClick={() => {
                        setOpenFolder(null);
                        setActiveItem(e);
                      }}
                      className="flex flex-col items-center group active:scale-95 transition-transform"
                    >
                      <div className="w-14 h-14 rounded-[20px] bg-blue-50 border border-blue-100 shadow-xs flex items-center justify-center">
                        <Briefcase className="w-6 h-6 text-blue-600" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#4a1828] text-center mt-1 truncate max-w-[64px]">
                        {e.title.split(" ")[0]}
                      </span>
                    </button>
                  ))}

                {openFolder === "contact" && (
                  <>
                    <button
                      onClick={() => {
                        setOpenFolder(null);
                        setPhoneTab("contact");
                        setOpenApp("phone");
                      }}
                      className="flex flex-col items-center group active:scale-95 transition-transform"
                    >
                      <div className="w-14 h-14 rounded-[20px] bg-pink-50 border border-pink-100 shadow-xs flex items-center justify-center">
                        <Phone className="w-6 h-6 text-pink-600" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#4a1828] mt-1">About Me</span>
                    </button>
                    <button
                      onClick={() => {
                        setOpenFolder(null);
                        setOpenApp("mail");
                      }}
                      className="flex flex-col items-center group active:scale-95 transition-transform"
                    >
                      <div className="w-14 h-14 rounded-[20px] bg-rose-50 border border-rose-100 shadow-xs flex items-center justify-center">
                        <Mail className="w-6 h-6 text-rose-600" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#4a1828] mt-1">Mail</span>
                    </button>
                    <a
                      href="https://www.linkedin.com/in/nimra-wani"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center group active:scale-95 transition-transform"
                    >
                      <div className="w-14 h-14 rounded-[20px] bg-[#0a66c2] border border-blue-600 shadow-xs flex items-center justify-center text-white">
                        <FaLinkedin className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#4a1828] mt-1">LinkedIn</span>
                    </a>
                    <a
                      href="https://github.com/nimrawani04"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center group active:scale-95 transition-transform"
                    >
                      <div className="w-14 h-14 rounded-[20px] bg-slate-900 border border-slate-800 shadow-xs flex items-center justify-center text-white">
                        <FaGithub className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#4a1828] mt-1">GitHub</span>
                    </a>
                  </>
                )}

                {openFolder === "education" &&
                  RESUME_EDUCATION.map((edu) => (
                    <button
                      key={edu.id}
                      onClick={() => {
                        setOpenFolder(null);
                        setActiveItem(edu);
                      }}
                      className="flex flex-col items-center group active:scale-95 transition-transform"
                    >
                      <div className="w-14 h-14 rounded-[20px] bg-purple-50 border border-purple-100 shadow-xs flex items-center justify-center">
                        <GraduationCap className="w-6 h-6 text-purple-600" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#4a1828] text-center mt-1 truncate max-w-[70px]">
                        {edu.title.split(" ")[0]} {edu.title.split(" ")[1] || ""}
                      </span>
                    </button>
                  ))}

                {/* UTILITIES FOLDER (Resume & Classical Portfolio together!) */}
                {openFolder === "utilities" && (
                  <>
                    <button
                      onClick={() => {
                        setOpenFolder(null);
                        if (onSwitchToClassic) {
                          onSwitchToClassic();
                        } else {
                          window.location.href = "/?view=classic";
                        }
                      }}
                      className="flex flex-col items-center group active:scale-95 transition-transform"
                    >
                      <div className="w-14 h-14 rounded-[20px] bg-gradient-to-tr from-pink-500 to-rose-500 shadow-md flex items-center justify-center text-white">
                        <Laptop className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#4a1828] mt-1 text-center">
                        Classic Portfolio
                      </span>
                    </button>
                    <a
                      href="/nimrawani_Resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpenFolder(null)}
                      className="flex flex-col items-center group active:scale-95 transition-transform"
                    >
                      <div className="w-14 h-14 rounded-[20px] bg-gradient-to-tr from-rose-500 to-pink-600 shadow-md flex items-center justify-center text-white">
                        <FileText className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#4a1828] mt-1 text-center">
                        Resume PDF
                      </span>
                    </a>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================== */}
      {/*  iOS Floating Dock (Phone + GitHub + LinkedIn + Email + Gallery!)    */}
      {/* =================================================================== */}
      <div className="iphone-dock relative z-30 px-3 sm:px-4 pt-0 pb-3 sm:pb-5 shrink-0">
        <div className="bg-white/45 backdrop-blur-2xl border border-white/70 rounded-[28px] sm:rounded-[36px] py-1.5 px-2 sm:px-3 flex items-center justify-around shadow-[0_10px_28px_rgba(219,39,119,0.2)]">
          {/* 1. Phone App */}
          <button
            onClick={() => {
              setPhoneTab("contact");
              setOpenApp("phone");
            }}
            className="flex flex-col items-center group active:scale-90 transition-transform relative cursor-pointer"
            title="About Nimra Wani"
          >
            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-[18px] sm:rounded-[22px] bg-gradient-to-b from-[#db4d78] via-[#c43864] to-[#a8254f] shadow-md flex items-center justify-center text-white border border-white/40">
              <Phone className="w-5 h-5 sm:w-6 sm:h-6 fill-white" />
            </div>
          </button>

          {/* 2. GitHub App */}
          <a
            href="https://github.com/nimrawani04"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center group active:scale-90 transition-transform cursor-pointer"
            title="GitHub Profile"
          >
            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-[18px] sm:rounded-[22px] bg-gradient-to-b from-[#db4d78] via-[#c43864] to-[#a8254f] shadow-md flex items-center justify-center text-white border border-white/40">
              <FaGithub className="w-5 h-5 sm:w-6 sm:h-6 fill-white" />
            </div>
          </a>

          {/* 3. LinkedIn App */}
          <a
            href="https://www.linkedin.com/in/nimra-wani"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center group active:scale-90 transition-transform cursor-pointer"
            title="LinkedIn Profile"
          >
            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-[18px] sm:rounded-[22px] bg-gradient-to-b from-[#db4d78] via-[#c43864] to-[#a8254f] shadow-md flex items-center justify-center text-white border border-white/40">
              <FaLinkedin className="w-5 h-5 sm:w-6 sm:h-6 fill-white" />
            </div>
          </a>

          {/* 4. Email App */}
          <button
            onClick={() => setOpenApp("mail")}
            className="flex flex-col items-center group active:scale-90 transition-transform cursor-pointer"
            title="Official Mail"
          >
            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-[18px] sm:rounded-[22px] bg-gradient-to-b from-[#db4d78] via-[#c43864] to-[#a8254f] shadow-md flex items-center justify-center text-white border border-white/40">
              <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
          </button>

          {/* 5. GALLERY (Photos) SYMBOL */}
          <button
            onClick={() => setOpenApp("photos")}
            className="flex flex-col items-center group active:scale-90 transition-transform cursor-pointer"
            title="Gallery & Photos"
          >
            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-[18px] sm:rounded-[22px] bg-gradient-to-b from-[#db4d78] via-[#c43864] to-[#a8254f] shadow-md flex items-center justify-center text-white border border-white/40">
              <span className="iphone-photos-mark" aria-hidden="true">{Array.from({ length: 8 }, (_, index) => (
                <i key={index} style={{ transform: `rotate(${index * 45}deg)`, background: `hsl(${index * 45} 83% 57% / .85)` }} />
              ))}</span>
            </div>
          </button>
        </div>
      </div>

      {/* =================================================================== */}
      {/*  INDIVIDUAL DETAIL VIEW (Centered Gracefully, Pink Glass Aesthetics!) */}
      {/* =================================================================== */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.94, y: reducedMotion ? 0 : 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.94, y: reducedMotion ? 0 : 12, pointerEvents: "none" }}
            transition={{ duration: reducedMotion ? 0 : 0.26, ease: [0.2, 0.75, 0.3, 1] }}
            className="iphone-detail fixed inset-0 z-50 bg-gradient-to-b from-[#fff0f5] via-[#fce7f3] to-[#fed7ea] flex flex-col justify-between overflow-hidden"
          >
            {/* Top iOS Header with < Back Button (Native clean time font!) */}
            <div className="iphone-app-toolbar h-11 px-4 flex items-center justify-between border-b border-pink-200/50 bg-white/70 backdrop-blur-md shrink-0">
              <button
                onClick={handleBackNavigation}
                className="flex items-center gap-1 text-pink-600 font-bold text-xs active:scale-95 transition-transform cursor-pointer py-1 pr-2"
              >
                <ChevronLeft className="w-5 h-5 -ml-1 stroke-[2.5]" />
                <span>Back</span>
              </button>
              <span className="text-[11px] font-bold text-pink-800 capitalize font-['Playfair_Display',serif]">
                {activeItem.category}
              </span>
              <div className="text-xs font-semibold text-[#4a1828]">{timeStr}</div>
            </div>

            {/* Content Body: Centered in the middle of the screen to utilize space gracefully */}
            <div className="flex-1 overflow-y-auto px-4 py-6 flex flex-col justify-center items-center w-full">
              <div className="w-full max-w-md my-auto bg-white/85 backdrop-blur-2xl border border-white/90 shadow-[0_16px_40px_rgba(219,39,119,0.2)] rounded-[32px] p-6 space-y-4">
                <div className="text-center sm:text-left">
                  {activeItem.badge && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-pink-800 bg-pink-100/90 px-3 py-1 rounded-full border border-pink-200/80 shadow-2xs">
                      {activeItem.badge}
                    </span>
                  )}
                  <h2 className="text-2xl sm:text-3xl font-black font-['Playfair_Display',serif] text-[#831843] tracking-tight mt-2">
                    {activeItem.title}
                  </h2>
                  {activeItem.org && (
                    <p className="text-sm font-bold font-['Caveat',cursive] text-pink-600 mt-0.5">
                      {activeItem.org}
                    </p>
                  )}
                  {activeItem.period && (
                    <p className="text-[11px] text-slate-400 font-medium">{activeItem.period}</p>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-pink-50/70 border border-pink-100/80 text-xs text-slate-700 leading-relaxed font-sans">
                  {activeItem.summary}
                </div>

                {activeItem.description && activeItem.description.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-pink-900 uppercase tracking-wider">
                      Highlights & Impact
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {activeItem.description.map((desc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-pink-500 shrink-0 mt-0.5" />
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeItem.skills && activeItem.skills.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold text-pink-900 mb-2 uppercase tracking-wider">
                      Verified Competencies
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {activeItem.skills.map((s, i) => (
                        <span
                          key={i}
                          className="text-[10.5px] font-semibold bg-pink-100/70 border border-pink-200 text-[#9d174d] px-2.5 py-1 rounded-xl shadow-2xs"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* External Links */}
                <div className="flex items-center gap-2 pt-1">
                  {activeItem.link && (
                    <a
                      href={activeItem.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-pink-500/25 active:scale-95 transition-transform"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>{activeItem.category === "certificate" ? "View Verified Credential" : "Open Live Project"}</span>
                    </a>
                  )}
                  {activeItem.github && (
                    <a
                      href={activeItem.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform"
                    >
                      <FaGithub className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div aria-hidden="true" className="h-4 shrink-0" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================== */}
      {/*  FULL SCREEN APPS                                                   */}
      {/* =================================================================== */}
      <AnimatePresence>
        {openApp && (
          <motion.div
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.94, y: reducedMotion ? 0 : 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.94, y: reducedMotion ? 0 : 12, pointerEvents: "none" }}
            transition={{ duration: reducedMotion ? 0 : 0.26, ease: [0.2, 0.75, 0.3, 1] }}
            data-iphone-app={openApp}
            className="iphone-app fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#fff0f5] via-[#fce7f3] to-[#fed7ea] text-slate-800"
          >
            {/* Top iOS Header with < Back Button (Native clean time font!) */}
            <div className="iphone-app-toolbar h-11 px-4 flex items-center justify-between border-b border-pink-200/50 bg-white/70 backdrop-blur-md shrink-0">
              <button
                onClick={handleBackNavigation}
                className="flex items-center gap-1 font-bold text-xs active:scale-95 transition-transform cursor-pointer py-1 pr-2 text-pink-700"
              >
                <ChevronLeft className="w-5 h-5 -ml-1 stroke-[2.5]" />
                <span>Back</span>
              </button>

              <strong className="iphone-app-title">
                {{ phone: "Contacts", imessage: "Messages", calculator: "Calculator", settings: "Settings",
                  notes: "Notes", weather: "Weather", photos: "Photos", mail: "Mail" }[openApp]}
              </strong>

              <div className="text-xs font-semibold text-[#4a1828]">{timeStr}</div>
            </div>

            {/* App Body Content */}
            <div className={`flex-1 min-h-0 overflow-y-auto overflow-x-hidden ${
              openApp === "photos"
                ? "p-0 flex flex-col"
                : openApp === "imessage"
                ? "p-3 sm:p-4 pb-7 sm:pb-8 flex flex-col h-full"
                : "p-4 sm:p-6 pb-7 sm:pb-8 flex flex-col justify-center"
            }`}>
              {/* ----------------------------------------------------------- */}
              {/*  1. THE PHONE / CALL APP (Centered, Cute Pink Aesthetics)   */}
              {/* ----------------------------------------------------------- */}
              {openApp === "phone" && (
                <div className="max-w-md mx-auto w-full my-auto flex flex-col justify-center">
                  <div className="flex items-center justify-center p-1 bg-pink-200/50 rounded-2xl mb-4">
                    <button
                      onClick={() => setPhoneTab("contact")}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition-all ${
                        phoneTab === "contact"
                          ? "bg-white text-pink-900 shadow-sm"
                          : "text-pink-800 hover:text-pink-950"
                      }`}
                    >
                      About Me
                    </button>
                    <button
                      onClick={() => setPhoneTab("keypad")}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition-all ${
                        phoneTab === "keypad"
                          ? "bg-white text-pink-900 shadow-sm"
                          : "text-pink-800 hover:text-pink-950"
                      }`}
                    >
                      Keypad
                    </button>
                    <button
                      onClick={() => setPhoneTab("recents")}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition-all ${
                        phoneTab === "recents"
                          ? "bg-white text-pink-900 shadow-sm"
                          : "text-pink-800 hover:text-pink-950"
                      }`}
                    >
                      Recents
                    </button>
                  </div>

                  {/* ACTIVE CALL OVERLAY */}
                  {isCalling && (
                    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex flex-col justify-between p-8 text-white text-center">
                      <div className="pt-8 space-y-2">
                        <div className="w-24 h-24 rounded-full mx-auto p-1 bg-gradient-to-tr from-pink-400 to-rose-400">
                          <img
                            src="/nimra-profile.jpg"
                            alt="Nimra Wani"
                            className="w-full h-full object-cover rounded-full"
                          />
                        </div>
                        <h3 className="text-2xl font-bold font-['Playfair_Display',serif]">Nimra Wani</h3>
                        <p className="text-xs text-emerald-400 font-mono">
                          Connected: {Math.floor(callDuration / 60)}:
                          {(callDuration % 60).toString().padStart(2, "0")}
                        </p>
                        <p className="text-xs text-pink-200/90 max-w-xs mx-auto pt-1 font-medium">
                          Welcome to my portfolio! I'm a full stack developer. Leave me a message below!
                        </p>
                      </div>

                      <div className="space-y-6 pb-6">
                        <div className="grid grid-cols-3 gap-4 max-w-xs mx-auto">
                          <button className="flex flex-col items-center gap-1">
                            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                              <Volume2 className="w-6 h-6" />
                            </div>
                            <span className="text-[10px]">Speaker</span>
                          </button>
                          <button className="flex flex-col items-center gap-1">
                            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                              <Bot className="w-6 h-6" />
                            </div>
                            <span className="text-[10px]">AI Voice</span>
                          </button>
                          <button
                            onClick={() => {
                              setIsCalling(false);
                              setOpenApp("imessage");
                            }}
                            className="flex flex-col items-center gap-1"
                          >
                            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                              <MessageSquare className="w-6 h-6" />
                            </div>
                            <span className="text-[10px]">Message</span>
                          </button>
                        </div>

                        <div className="flex justify-center">
                          <button
                            onClick={() => setIsCalling(false)}
                            className="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                          >
                            <Phone className="w-7 h-7 rotate-[135deg]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ABOUT ME TAB */}
                  {phoneTab === "contact" && (
                    <div className="space-y-4 text-center my-auto">
                      <div className="relative w-28 h-28 rounded-full mx-auto p-1 bg-gradient-to-tr from-pink-400 via-rose-400 to-purple-400 shadow-xl shadow-pink-500/20">
                        <img
                          src="/nimra-profile.jpg"
                          alt="Nimra Wani"
                          className="w-full h-full object-cover rounded-full bg-white"
                        />
                      </div>

                      <div>
                        <h2 className="text-3xl font-black font-['Playfair_Display',serif] text-[#831843] tracking-tight">
                          Nimra Wani
                        </h2>
                        <p className="text-base font-bold font-['Caveat',cursive] text-pink-600 mt-0.5">
                          Full-Stack Developer • AI/ML
                        </p>
                        <div className="mt-1.5">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300 shadow-2xs">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            ✨ Open to Work
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 py-1">
                        <button
                          onClick={() => setOpenApp("imessage")}
                          className="flex flex-col items-center gap-1 p-2.5 rounded-2xl bg-white/80 hover:bg-white border border-pink-200/50 active:scale-95 transition-transform text-[#831843] shadow-xs"
                        >
                          <MessageSquare className="w-5 h-5 text-pink-600" />
                          <span className="text-[10px] font-bold">Message</span>
                        </button>
                        <a
                          href="https://www.linkedin.com/in/nimra-wani"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center gap-1 p-2.5 rounded-2xl bg-white/80 hover:bg-white border border-pink-200/50 active:scale-95 transition-transform text-[#831843] shadow-xs cursor-pointer"
                        >
                          <FaLinkedin className="w-5 h-5 text-[#0a66c2]" />
                          <span className="text-[10px] font-bold">LinkedIn</span>
                        </a>
                        <button
                          onClick={() => setOpenApp("mail")}
                          className="flex flex-col items-center gap-1 p-2.5 rounded-2xl bg-white/80 hover:bg-white border border-pink-200/50 active:scale-95 transition-transform text-[#831843] shadow-xs"
                        >
                          <Mail className="w-5 h-5 text-rose-600" />
                          <span className="text-[10px] font-bold">Mail</span>
                        </button>
                      </div>

                      <div className="bg-white/85 backdrop-blur-xl rounded-3xl p-4 shadow-sm border border-pink-200/50 text-left space-y-2.5">
                        <div className="border-b border-pink-100 pb-2">
                          <span className="text-[10px] font-bold uppercase text-pink-700">Email</span>
                          <p className="text-xs font-semibold text-slate-800">nimrawani04@gmail.com</p>
                        </div>
                        <div className="border-b border-pink-100 pb-2">
                          <span className="text-[10px] font-bold uppercase text-pink-700">Education</span>
                          <p className="text-xs font-semibold text-slate-800">
                            Central University of Kashmir (CUK) — B.Tech CSE (2023 - 2027)
                          </p>
                        </div>
                        <div className="border-b border-pink-100 pb-2">
                          <span className="text-[10px] font-bold uppercase text-pink-700">Location</span>
                          <p className="text-xs font-semibold text-slate-800">Srinagar, Jammu & Kashmir, India</p>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold uppercase text-pink-700">About & Bio</span>
                          <p className="text-xs text-slate-600 leading-relaxed mt-1">
                            Passionate software engineer and machine learning practitioner building resilient web architectures,
                            multilingual AI pipelines, and accessible digital experiences. Experienced with React, TypeScript, Supabase, Python, and cloud infrastructure.
                          </p>
                        </div>
                      </div>

                      <a
                        href="/nimrawani_Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-pink-500/20 active:scale-95 transition-transform"
                      >
                        <FileText className="w-4 h-4" />
                        <span>View Official Curriculum Vitae (Resume.pdf)</span>
                      </a>
                    </div>
                  )}

                  {/* KEYPAD TAB */}
                  {phoneTab === "keypad" && (
                    <div className="space-y-4 my-auto w-full flex flex-col items-center">
                      <div className="h-12 flex items-center justify-center text-3xl font-mono font-bold text-pink-900 tracking-wider">
                        {dialedNumber || " "}
                      </div>
                      <div className="grid grid-cols-3 gap-3.5 max-w-xs w-full mx-auto justify-items-center">
                        {[
                          ["1", ""],
                          ["2", "ABC"],
                          ["3", "DEF"],
                          ["4", "GHI"],
                          ["5", "JKL"],
                          ["6", "MNO"],
                          ["7", "PQRS"],
                          ["8", "TUV"],
                          ["9", "WXYZ"],
                          ["*", ""],
                          ["0", "+"],
                          ["#", ""],
                        ].map(([digit, sub]) => (
                          <button
                            key={digit}
                            onClick={() => setDialedNumber((p) => p + digit)}
                            className="w-16 h-16 rounded-full bg-white/80 hover:bg-white text-pink-950 flex flex-col items-center justify-center active:scale-95 transition-transform shadow-xs border border-pink-200/50"
                          >
                            <span className="text-2xl font-bold font-['Playfair_Display',serif]">{digit}</span>
                            {sub && <span className="text-[8px] tracking-wider text-pink-600">{sub}</span>}
                          </button>
                        ))}
                      </div>

                      {/* Call Action Row: 3 Columns ensuring the Call Button is 100% Dead Centered! */}
                      <div className="grid grid-cols-3 gap-3.5 max-w-xs w-full mx-auto items-center pt-2">
                        <div />
                        <div className="flex justify-center">
                          <button
                            onClick={() => {
                              if (dialedNumber) setIsCalling(true);
                            }}
                            className="w-16 h-16 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                          >
                            <Phone className="w-7 h-7" />
                          </button>
                        </div>
                        <div className="flex justify-center">
                          {dialedNumber && (
                            <button
                              onClick={() => setDialedNumber((p) => p.slice(0, -1))}
                              className="w-12 h-12 rounded-full bg-pink-200/80 hover:bg-pink-300 text-pink-900 flex items-center justify-center active:scale-95 text-xl font-bold transition-all shadow-xs"
                            >
                              ⌫
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* RECENTS TAB (Authentic iOS Call Log: New projects developed + Classical Portt (Missed) + HerSpace & GaashAI (Outgoing) + Research Paper (Incoming)) */}
                  {phoneTab === "recents" && (
                    <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-0.5 py-1">
                      {[
                        {
                          id: "herspace",
                          name: "HerSpace",
                          subtitle: "Women's Health, Safety & AI Support",
                          type: "Outgoing",
                          url: "https://her-space-connect.vercel.app/",
                          badge: "Live Site ↗",
                          outgoing: true,
                        },
                        {
                          id: "gaash-ai",
                          name: "GaashAI",
                          subtitle: "Multilingual AI Assistant (Kashmiri, Urdu, Eng)",
                          type: "Outgoing",
                          url: "https://gaash-ai.vercel.app/",
                          badge: "Live Site ↗",
                          outgoing: true,
                        },
                        {
                          id: "cuk-exam",
                          name: "CUK Exam Flow",
                          subtitle: "Secure University Exam ERP & RLS Security",
                          type: "Outgoing",
                          url: "https://secure-exam-flow.vercel.app/",
                          badge: "Live Site ↗",
                          outgoing: true,
                        },
                        {
                          id: "bis-ai",
                          name: "BIS AI Platform",
                          subtitle: "Product Safety Standards & Multilingual RAG",
                          type: "Outgoing",
                          url: "https://bis-ai.vercel.app/",
                          badge: "Live Site ↗",
                          outgoing: true,
                        },
                        {
                          id: "classic-portfolio",
                          name: "Classical Portfolio",
                          subtitle: "Original Dark Terminal & Web View",
                          type: "Missed",
                          badge: "Missed ↩",
                          missed: true,
                          isClassic: true,
                        },
                        {
                          id: "research-paper",
                          name: "Closed-Loop Memory Lifecycles for LLM Agents",
                          subtitle: "Research Paper • Active Research (Unpublished)",
                          type: "Incoming",
                          badge: "Incoming ↙",
                          incoming: true,
                          isResearch: true,
                        },
                      ].map((item, idx) => (
                        <div
                          key={idx}
                          onClick={() => {
                            if (item.isClassic) {
                              setOpenApp(null);
                              if (onSwitchToClassic) {
                                onSwitchToClassic();
                              } else {
                                window.location.href = "/?view=classic";
                              }
                            } else if (item.url) {
                              window.open(item.url, "_blank", "noopener,noreferrer");
                            } else if (item.isResearch) {
                              alert("Research Paper: 'Closed-Loop Memory Lifecycles for LLM Agents' is in active development.");
                            }
                          }}
                          className={`p-3 rounded-2xl bg-white/90 border ${
                            item.missed
                              ? "border-rose-200/80 hover:bg-rose-50/70"
                              : "border-pink-200/50 hover:bg-white"
                          } flex items-center justify-between shadow-2xs cursor-pointer group active:scale-[0.98] transition-all`}
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                                item.missed
                                  ? "bg-rose-100 text-rose-600"
                                  : item.incoming
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-pink-100 text-pink-700"
                              }`}
                            >
                              {item.missed ? (
                                <Phone className="w-4 h-4 text-rose-600 rotate-135" />
                              ) : item.incoming ? (
                                <ChevronLeft className="w-4 h-4 text-emerald-700 -rotate-45" />
                              ) : (
                                <ExternalLink className="w-4 h-4 text-pink-700" />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`text-xs font-bold truncate ${
                                    item.missed ? "text-rose-600" : "text-slate-800"
                                  }`}
                                >
                                  {item.name}
                                </span>
                                {item.badge && (
                                  <span
                                    className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold shrink-0 ${
                                      item.missed
                                        ? "bg-rose-100 text-rose-700"
                                        : item.incoming
                                        ? "bg-emerald-100 text-emerald-800"
                                        : "bg-pink-100 text-pink-800"
                                    }`}
                                  >
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-500 truncate mt-0.5">
                                {item.subtitle}
                              </p>
                              <div className="flex items-center gap-1 mt-0.5">
                                <span
                                  className={`text-[9.5px] font-semibold ${
                                    item.missed
                                      ? "text-rose-600"
                                      : item.incoming
                                      ? "text-emerald-700"
                                      : "text-pink-600"
                                  }`}
                                >
                                  {item.type}
                                </span>
                                <span className="text-[9px] text-slate-400">
                                  {item.isResearch ? "• In Progress (Unpublished)" : "• Tap to open"}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="shrink-0 pl-2 flex items-center">
                            <span className="w-7 h-7 rounded-full bg-pink-50 group-hover:bg-pink-100 flex items-center justify-center text-pink-600 transition-colors">
                              <Info className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ----------------------------------------------------------- */}
              {/*  2. iMESSAGE APP                                            */}
              {/* ----------------------------------------------------------- */}
              {openApp === "imessage" && (
                <div className="max-w-md mx-auto w-full h-full flex flex-col justify-between min-h-0">
                  {/* Chat Header */}
                  <div className="text-center pb-2 border-b border-pink-200/50 shrink-0">
                    <div className="w-12 h-12 rounded-full mx-auto p-0.5 bg-pink-400">
                      <img src="/nimra-profile.jpg" alt="Nimra" className="w-full h-full object-cover rounded-full" />
                    </div>
                    <div className="text-sm font-bold font-['Playfair_Display',serif] text-[#831843] mt-1">
                      Nimra Wani 🌸
                    </div>
                    <span className="text-[10px] text-emerald-600 font-semibold">iMessage • Active</span>
                  </div>

                  {/* Messages Stream */}
                  <div className="flex-1 min-h-0 overflow-y-auto py-3 px-1 space-y-2.5">
                    {chatMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-xs ${
                            msg.sender === "user"
                              ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-br-xs shadow-xs"
                              : "bg-white/90 text-slate-800 rounded-bl-xs border border-pink-200/50 shadow-xs"
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Curated Predefined Prompt Chips */}
                  <div className="shrink-0 pt-2 pb-1.5 overflow-x-auto flex items-center gap-1.5 no-scrollbar">
                    {QUICK_PROMPTS.map((prompt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSendMessage(undefined, prompt)}
                        className="px-2.5 py-1 rounded-full bg-pink-100/90 hover:bg-pink-200 border border-pink-200 text-[10.5px] font-bold text-pink-800 whitespace-nowrap shrink-0 active:scale-95 transition-all shadow-2xs"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>

                  {/* Message Input */}
                  <form onSubmit={handleSendMessage} className="shrink-0 flex items-center gap-2 pt-2 border-t border-pink-200/50">
                    <input
                      type="text"
                      placeholder="Type a message..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      className="flex-1 px-4 py-2 rounded-full bg-white/80 border border-pink-200 text-xs font-medium text-slate-800 placeholder-pink-400 focus:outline-hidden focus:ring-2 focus:ring-pink-400"
                    />
                    <button
                      type="submit"
                      className="w-9 h-9 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white flex items-center justify-center shadow-md active:scale-95 transition-transform"
                    >
                      ↑
                    </button>
                  </form>
                </div>
              )}

              {/* ----------------------------------------------------------- */}
              {/*  3. CALCULATOR APP (Pastel Pink Kawaii Calculator)           */}
              {/* ----------------------------------------------------------- */}
              {openApp === "calculator" && (
                <div className="max-w-xs mx-auto w-full my-auto space-y-3 pb-2">
                  <div className="h-20 bg-white/70 backdrop-blur-md rounded-3xl p-4 flex items-end justify-end border border-pink-200/60 shadow-xs">
                    <span className="text-5xl font-bold font-['Playfair_Display',serif] text-[#831843] truncate">
                      {calcDisplay}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2.5">
                    <button
                      onClick={handleCalcClear}
                      className="h-14 rounded-2xl bg-pink-200 hover:bg-pink-300 text-pink-900 font-bold text-sm active:scale-95 transition-transform"
                    >
                      AC
                    </button>
                    <button
                      onClick={() => setCalcDisplay(String(parseFloat(calcDisplay) * -1))}
                      className="h-14 rounded-2xl bg-pink-200 hover:bg-pink-300 text-pink-900 font-bold text-sm active:scale-95 transition-transform"
                    >
                      ±
                    </button>
                    <button
                      onClick={() => setCalcDisplay(String(parseFloat(calcDisplay) / 100))}
                      className="h-14 rounded-2xl bg-pink-200 hover:bg-pink-300 text-pink-900 font-bold text-sm active:scale-95 transition-transform"
                    >
                      %
                    </button>
                    <button
                      onClick={() => handleCalcPerformOperation("÷")}
                      className="h-14 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 text-white text-xl font-bold active:scale-95 transition-transform shadow-md shadow-pink-500/20"
                    >
                      ÷
                    </button>

                    {["7", "8", "9"].map((n) => (
                      <button
                        key={n}
                        onClick={() => handleCalcInputDigit(n)}
                        className="h-14 rounded-2xl bg-white/85 hover:bg-white text-pink-950 border border-pink-200/50 shadow-2xs text-xl font-bold font-['Playfair_Display',serif] active:scale-95 transition-transform"
                      >
                        {n}
                      </button>
                    ))}
                    <button
                      onClick={() => handleCalcPerformOperation("×")}
                      className="h-14 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 text-white text-xl font-bold active:scale-95 transition-transform shadow-md shadow-pink-500/20"
                    >
                      ×
                    </button>

                    {["4", "5", "6"].map((n) => (
                      <button
                        key={n}
                        onClick={() => handleCalcInputDigit(n)}
                        className="h-14 rounded-2xl bg-white/85 hover:bg-white text-pink-950 border border-pink-200/50 shadow-2xs text-xl font-bold font-['Playfair_Display',serif] active:scale-95 transition-transform"
                      >
                        {n}
                      </button>
                    ))}
                    <button
                      onClick={() => handleCalcPerformOperation("-")}
                      className="h-14 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 text-white text-xl font-bold active:scale-95 transition-transform shadow-md shadow-pink-500/20"
                    >
                      -
                    </button>

                    {["1", "2", "3"].map((n) => (
                      <button
                        key={n}
                        onClick={() => handleCalcInputDigit(n)}
                        className="h-14 rounded-2xl bg-white/85 hover:bg-white text-pink-950 border border-pink-200/50 shadow-2xs text-xl font-bold font-['Playfair_Display',serif] active:scale-95 transition-transform"
                      >
                        {n}
                      </button>
                    ))}
                    <button
                      onClick={() => handleCalcPerformOperation("+")}
                      className="h-14 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 text-white text-xl font-bold active:scale-95 transition-transform shadow-md shadow-pink-500/20"
                    >
                      +
                    </button>

                    <button
                      onClick={() => handleCalcInputDigit("0")}
                      className="col-span-2 h-14 rounded-2xl bg-white/85 hover:bg-white text-pink-950 border border-pink-200/50 shadow-2xs text-xl font-bold font-['Playfair_Display',serif] active:scale-95 transition-transform"
                    >
                      0
                    </button>
                    <button
                      onClick={handleCalcInputDecimal}
                      className="h-14 rounded-2xl bg-white/85 hover:bg-white text-pink-950 border border-pink-200/50 shadow-2xs text-xl font-bold active:scale-95 transition-transform"
                    >
                      .
                    </button>
                    <button
                      onClick={() => handleCalcPerformOperation("=")}
                      className="h-14 rounded-2xl bg-gradient-to-tr from-rose-500 to-pink-600 text-white text-xl font-bold active:scale-95 transition-transform shadow-md shadow-rose-500/25"
                    >
                      =
                    </button>
                  </div>
                </div>
              )}

              {/* ----------------------------------------------------------- */}
              {/*  4. SETTINGS APP (With Option to Switch to Web Portfolio!)   */}
              {/* ----------------------------------------------------------- */}
              {openApp === "settings" && (
                <div className="max-w-md mx-auto w-full my-auto space-y-3.5 pb-4">
                  <h2 className="text-2xl font-black font-['Playfair_Display',serif] text-[#831843] tracking-tight">
                    Settings
                  </h2>

                  {/* Profile Banner */}
                  <div
                    onClick={() => {
                      setPhoneTab("contact");
                      setOpenApp("phone");
                    }}
                    className="p-4 rounded-3xl bg-white/80 backdrop-blur-md border border-pink-200/60 shadow-xs flex items-center gap-3 cursor-pointer hover:bg-white transition-colors"
                  >
                    <img
                      src="/nimra-profile.jpg"
                      alt="Nimra Wani"
                      className="w-14 h-14 rounded-full object-cover bg-pink-100"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-bold text-slate-900 font-['Playfair_Display',serif]">
                        Nimra Wani
                      </div>
                      <div className="text-xs text-pink-600 font-medium">Apple ID, iCloud, Portfolio OS</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-pink-400" />
                  </div>

                  {/* SWITCH TO NORMAL WEB PORTFOLIO (User: "keep my actual portfolio, the normal one") */}
                  <div
                    onClick={() => {
                      if (onSwitchToClassic) {
                        onSwitchToClassic();
                      } else {
                        window.location.href = "/?view=classic";
                      }
                    }}
                    className="p-3.5 rounded-3xl bg-white/80 backdrop-blur-md border border-pink-200/60 shadow-xs flex items-center justify-between cursor-pointer hover:bg-white transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-500 flex items-center justify-center text-white shadow-2xs">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">
                          Normal Web Portfolio
                        </div>
                        <div className="text-[10px] text-pink-600 font-medium">
                          Switch & view classic web layout
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-pink-400" />
                  </div>

                  {/* Cutesy Pink Wallpapers */}
                  <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-pink-200/60 shadow-xs p-4 space-y-3">
                    <span className="text-xs font-bold text-pink-900 uppercase tracking-wider">
                      Cutesy Pink Wallpapers
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {PINK_WALLPAPERS.map((wp) => (
                        <div
                          key={wp.id}
                          onClick={() => setActiveWallpaper(wp)}
                          className={`p-2.5 rounded-2xl border cursor-pointer transition-all ${
                            activeWallpaper.id === wp.id
                              ? "border-pink-500 bg-pink-100/60 shadow-xs"
                              : "border-pink-100 hover:border-pink-300"
                          }`}
                        >
                          <div
                            className="w-full h-14 rounded-xl mb-1.5 shadow-xs border border-white/80 overflow-hidden"
                            style={{
                              background: wp.image ? `url(${wp.image}) center/cover no-repeat` : wp.bg,
                            }}
                          />
                          <span className="text-[10.5px] font-bold text-slate-800 block truncate">
                            {wp.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Display & Brightness Slider */}
                  <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-pink-200/60 shadow-xs p-4 space-y-3">
                    <span className="text-xs font-bold text-pink-900 uppercase tracking-wider">
                      Display & Brightness
                    </span>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] font-semibold text-slate-600">
                        <span>Brightness</span>
                        <span>{brightness}%</span>
                      </div>
                      <input
                        type="range" aria-label="Brightness"
                        min="20"
                        max="100"
                        value={brightness}
                        onChange={(e) => setBrightness(Number(e.target.value))}
                        className="w-full accent-pink-500 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ----------------------------------------------------------- */}
              {/*  5. NOTES APP (With Add, Edit, Delete CRUD!)                 */}
              {/* ----------------------------------------------------------- */}
              {openApp === "notes" && (
                <div className="max-w-md mx-auto w-full h-full flex flex-col justify-between space-y-3">
                  <div className="flex items-center justify-between pb-1">
                    <div>
                      <h2 className="text-2xl font-black font-['Playfair_Display',serif] text-[#831843]">
                        Notes
                      </h2>
                      <span className="text-[10px] text-pink-600 font-bold">
                        {notesList.length} Notes • Editable
                      </span>
                    </div>

                    <button
                      onClick={handleOpenAddNote}
                      className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-xs flex items-center gap-1 shadow-md shadow-pink-500/20 active:scale-95 transition-transform"
                    >
                      <Plus className="w-4 h-4" />
                      <span>New Note</span>
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                    {notesList.length === 0 ? (
                      <div className="text-center py-12 text-pink-400 text-xs">
                        No notes yet. Tap "+ New Note" to add one!
                      </div>
                    ) : (
                      notesList.map((note) => (
                        <div
                          key={note.id}
                          className={`p-4 rounded-3xl border transition-all cursor-pointer ${
                            activeNoteId === note.id
                              ? "bg-white/95 border-pink-300 shadow-md"
                              : "bg-white/75 border-pink-100 hover:bg-white/90"
                          }`}
                          onClick={() => setActiveNoteId(activeNoteId === note.id ? null : note.id)}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-[9.5px] font-bold uppercase tracking-wider text-pink-700 bg-pink-100 px-2 py-0.5 rounded-full">
                                  {note.tag}
                                </span>
                                <span className="text-[10px] text-slate-400">{note.date}</span>
                              </div>
                              <h4 className="text-xs font-bold text-slate-900 mt-1">{note.title}</h4>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOpenEditNote(note);
                                }}
                                className="w-7 h-7 rounded-full bg-pink-50 hover:bg-pink-100 text-pink-700 flex items-center justify-center transition-colors"
                                title="Edit Note"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteNote(note.id);
                                }}
                                className="w-7 h-7 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 flex items-center justify-center transition-colors"
                                title="Delete Note"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {activeNoteId === note.id ? (
                            <p className="text-xs text-slate-700 whitespace-pre-line mt-2.5 leading-relaxed font-sans border-t border-pink-100 pt-2">
                              {note.content}
                            </p>
                          ) : (
                            <p className="text-[11px] text-slate-500 truncate mt-1">{note.content}</p>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* ----------------------------------------------------------- */}
              {/*  6. FULL SCREEN WEATHER APP (SUBTLE PASTEL COLORS, NO RED!) */}
              {/* ----------------------------------------------------------- */}
              {openApp === "weather" && (
                <div className="max-w-md mx-auto w-full h-full flex flex-col justify-between space-y-3 pb-2 text-slate-800">
                  {/* City Title & Subtle Temperature (NO RED!) */}
                  <div className="text-center space-y-0.5 pt-2">
                    <div className="flex items-center justify-center gap-1.5 text-base font-bold text-[#4a1828]">
                      <MapPin className="w-4 h-4 text-pink-500" />
                      <span>{weatherCity}</span>
                      <button
                        onClick={detectLocationWeather}
                        className="p-1 hover:bg-pink-100/60 rounded-full transition-colors text-pink-600"
                        title="Auto-Detect Location"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${weatherDetecting ? "animate-spin" : ""}`} />
                      </button>
                    </div>
                    {/* Subtle, soft, clean temperature display */}
                    <div className="text-7xl font-extralight tracking-tighter text-[#4a1828] font-['Playfair_Display',serif]">
                      {weatherTemp}°
                    </div>
                    <p className="text-sm font-semibold text-pink-800/90">{weatherCondition}</p>
                    <p className="text-xs text-pink-900/60 font-medium">
                      H: {weatherHigh}° • L: {weatherLow}°
                    </p>
                  </div>

                  {/* Subtle Local City Selector (NO extremist/distant places! If no location, Srinagar only) */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none justify-center">
                      {(detectedCityWeather ? [detectedCityWeather.city, "Srinagar"] : ["Srinagar"]).map((c) => (
                        <button
                          key={c}
                          onClick={() => handleSelectCity(c)}
                          className={`px-4 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all ${
                            weatherCity === c
                              ? "bg-white text-pink-800 shadow-xs border border-pink-300 scale-105"
                              : "bg-white/60 text-slate-600 hover:bg-white/90 border border-pink-100/60"
                          }`}
                        >
                          {detectedCityWeather && c === detectedCityWeather.city ? `📍 ${c}` : c}
                        </button>
                      ))}
                    </div>

                    {!detectedCityWeather && (
                      <button
                        onClick={detectLocationWeather}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100/70 hover:bg-pink-200/80 text-pink-800 text-[10.5px] font-bold transition-all border border-pink-200 shadow-2xs active:scale-95"
                      >
                        <MapPin className="w-3 h-3 text-pink-600" />
                        <span>{weatherDetecting ? "Detecting local weather..." : "Use Current Location"}</span>
                      </button>
                    )}
                  </div>

                  {/* Hourly Forecast Card in Subtle Frosted Glass */}
                  <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/90 p-3.5 space-y-2 shadow-xs text-slate-800">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-pink-700">
                      Hourly Forecast
                    </span>
                    <div className="flex gap-4 overflow-x-auto pb-1 scrollbar-none">
                      {[
                        { time: "Now", temp: `${weatherTemp}°`, icon: "🌤️" },
                        { time: "12 PM", temp: `${weatherTemp + 1}°`, icon: "☀️" },
                        { time: "1 PM", temp: `${weatherTemp + 2}°`, icon: "☀️" },
                        { time: "2 PM", temp: `${weatherTemp + 2}°`, icon: "🌤️" },
                        { time: "3 PM", temp: `${weatherTemp + 1}°`, icon: "⛅" },
                        { time: "4 PM", temp: `${weatherTemp}°`, icon: "⛅" },
                        { time: "5 PM", temp: `${weatherTemp - 1}°`, icon: "🌅" },
                        { time: "6 PM", temp: `${weatherTemp - 2}°`, icon: "🌙" },
                      ].map((h, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-1 shrink-0 px-1">
                          <span className="text-[10px] text-slate-500 font-medium">{h.time}</span>
                          <span className="text-base">{h.icon}</span>
                          <span className="text-xs font-bold text-[#4a1828]">{h.temp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 2x2 Details Grid in Subtle Soft Glass */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-[10px] text-pink-700 font-bold uppercase">
                        <Sun className="w-3.5 h-3.5 text-amber-500" />
                        <span>UV Index</span>
                      </div>
                      <div className="text-lg font-black mt-1 text-slate-800">2 Low</div>
                      <span className="text-[9.5px] text-slate-500">Low all day</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-[10px] text-pink-700 font-bold uppercase">
                        <Wind className="w-3.5 h-3.5 text-cyan-600" />
                        <span>Wind</span>
                      </div>
                      <div className="text-lg font-black mt-1 text-slate-800">11 km/h</div>
                      <span className="text-[9.5px] text-slate-500">NW gentle breeze</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-[10px] text-pink-700 font-bold uppercase">
                        <Droplets className="w-3.5 h-3.5 text-blue-500" />
                        <span>Humidity</span>
                      </div>
                      <div className="text-lg font-black mt-1 text-slate-800">64%</div>
                      <span className="text-[9.5px] text-slate-500">Dew point 12°</span>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-[10px] text-pink-700 font-bold uppercase">
                        <Eye className="w-3.5 h-3.5 text-pink-500" />
                        <span>Visibility</span>
                      </div>
                      <div className="text-lg font-black mt-1 text-slate-800">10 km</div>
                      <span className="text-[9.5px] text-slate-500">Perfect clarity</span>
                    </div>
                  </div>
                </div>
              )}

              {/* ----------------------------------------------------------- */}
              {/*  7. FULL SCREEN PHOTOS GALLERY                              */}
              {/* ----------------------------------------------------------- */}
              {openApp === "photos" && (
                <div className="h-full w-full flex-1 min-h-0">
                  <GalleryView />
                </div>
              )}

              {/* ----------------------------------------------------------- */}
              {/*  8. OFFICIAL MAIL APP                                       */}
              {/* ----------------------------------------------------------- */}
              {openApp === "mail" && (
                <div className="max-w-md mx-auto w-full my-auto space-y-4 pb-4 text-center">
                  <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-white mx-auto shadow-md">
                    <Mail className="w-8 h-8" />
                  </div>

                  <div>
                    <h2 className="text-3xl font-black font-['Playfair_Display',serif] text-[#831843]">
                      Official Email
                    </h2>
                    <p className="text-xs text-pink-600 font-semibold mt-1">
                      Direct inquiries, collaborations, and career opportunities
                    </p>
                  </div>

                  <div className="p-4 rounded-3xl bg-white/85 backdrop-blur-md border border-pink-200/60 shadow-xs space-y-2">
                    <div className="text-sm font-mono font-bold text-slate-900 select-all">
                      nimrawani04@gmail.com
                    </div>
                    <p className="text-xs text-slate-500">
                      Feel free to copy or tap below to send a message directly.
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText("nimrawani04@gmail.com");
                        setCopiedEmail(true);
                        setTimeout(() => setCopiedEmail(false), 2000);
                      }}
                      className="w-full py-3 rounded-2xl bg-white border border-pink-200 hover:bg-pink-50 text-pink-900 font-bold text-xs flex items-center justify-center gap-2 shadow-xs active:scale-95 transition-transform"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span className="text-emerald-700">Email Address Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-pink-600" />
                          <span>Copy nimrawani04@gmail.com</span>
                        </>
                      )}
                    </button>

                    <a
                      href="mailto:nimrawani04@gmail.com?subject=Portfolio%20Inquiry%20-%20Nimra%20Wani"
                      className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-pink-500/20 active:scale-95 transition-transform"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Compose Message in Email Client</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div aria-hidden="true" className="h-4 shrink-0" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================== */}
      {/*  NOTE ADD / EDIT MODAL                                              */}
      {/* =================================================================== */}
      <AnimatePresence>
        {noteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md p-4">
            <div className="absolute inset-0" onClick={() => setNoteModalOpen(false)} />
            <motion.form
              onSubmit={handleSaveNote}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm bg-white/95 backdrop-blur-2xl border border-white/90 rounded-[32px] p-5 shadow-2xl z-10 space-y-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-pink-100 pb-2">
                <span className="text-sm font-bold font-['Playfair_Display',serif] text-[#831843]">
                  {editingNoteId ? "Edit Note" : "New Note"}
                </span>
                <button
                  type="button" aria-label="Close note editor"
                  onClick={() => setNoteModalOpen(false)}
                  className="w-7 h-7 rounded-full bg-pink-100 text-pink-700 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-pink-700">Note Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AI Architecture Specs"
                  value={noteFormTitle}
                  onChange={(e) => setNoteFormTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-pink-50/50 border border-pink-200 text-xs font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-pink-400 mt-1"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-pink-700">Tag / Category</label>
                <input
                  type="text"
                  placeholder="e.g. AI Pipeline, Ideas"
                  value={noteFormTag}
                  onChange={(e) => setNoteFormTag(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-pink-50/50 border border-pink-200 text-xs font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-pink-400 mt-1"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-pink-700">Note Content</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Type note details here..."
                  value={noteFormContent}
                  onChange={(e) => setNoteFormContent(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-pink-50/50 border border-pink-200 text-xs text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-pink-400 mt-1"
                />
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setNoteModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-xs shadow-md shadow-pink-500/20"
                >
                  Save Note
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      {/* =================================================================== */}
      {/*  REFINED CONTROL CENTER                                             */}
      {/* =================================================================== */}
      <AnimatePresence>
        {controlCenterOpen && (
          <motion.div ref={controlCenterRef} className="iphone-control-center" onTouchStart={event => event.stopPropagation()} onTouchEnd={event => event.stopPropagation()} onMouseDown={event => event.stopPropagation()} onMouseUp={event => event.stopPropagation()} role="dialog" aria-modal="true" aria-label="Control Center"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{ duration: reducedMotion ? 0 : 0.22 }}
            onKeyDown={event => {
              if (event.key === "Escape") setControlCenterOpen(false);
              if (event.key === "Tab") {
                const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(".iphone-controls button, .iphone-controls input"));
                const first = controls[0], last = controls[controls.length - 1];
                if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
                else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
              }
            }}>
            <button className="iphone-control-dismiss" aria-label="Dismiss Control Center" onClick={() => setControlCenterOpen(false)} />
            <motion.div className="iphone-controls"
              initial={{ y: reducedMotion ? 0 : -28, scale: reducedMotion ? 1 : 1.05 }}
              animate={{ y: 0, scale: 1 }} exit={{ y: reducedMotion ? 0 : -18, scale: reducedMotion ? 1 : 1.03 }}
              transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.2, 0.75, 0.3, 1] }}>
              <header className="iphone-control-header"><span>{airplaneMode ? "Airplane Mode" : wifiEnabled ? "Wi-Fi" : "Cellular"} · {batteryLevel}%</span>
                <button autoFocus aria-label="Close Control Center" onClick={() => setControlCenterOpen(false)}><X size={20} /></button>
              </header>
              <div className="iphone-control-grid">
                <div className="ios-control-platter ios-connectivity">
                  <button aria-label="Airplane Mode" aria-pressed={airplaneMode} data-color="orange" onClick={() => setAirplaneMode(!airplaneMode)}><Plane /></button>
                  <button aria-label="Cellular Data" aria-pressed={cellularEnabled} data-color="green" onClick={() => setCellularEnabled(!cellularEnabled)}><Signal /></button>
                  <button aria-label="Wi-Fi" aria-pressed={wifiEnabled} data-color="blue" onClick={() => setWifiEnabled(!wifiEnabled)}><Wifi /></button>
                  <button aria-label="Bluetooth" aria-pressed={bluetoothEnabled} data-color="blue" onClick={() => setBluetoothEnabled(!bluetoothEnabled)}><Bluetooth /></button>
                </div>
                <div className="ios-control-platter ios-media" aria-label="No media playing">
                  <span className="ios-media-art"><Music size={28} /></span><strong>Not Playing</strong><Play size={23} fill="currentColor" aria-hidden="true" opacity={0.45} />
                </div>
                <button className="ios-control-circle" aria-label="Rotation Lock" aria-pressed={rotationLock} onClick={() => setRotationLock(!rotationLock)}><Lock /></button>
                <button className="ios-control-circle" aria-label="Open Photos" onClick={() => { setControlCenterOpen(false); setOpenApp("photos"); }}><ImageIcon /></button>
                <div className="ios-control-slider" style={{ gridColumn: 3, gridRow: "2 / span 2" }}>
                  <div className="ios-slider-fill" style={{ height: `${(brightness - 15) / 85 * 100}%` }} />
                  <Sun aria-hidden="true" />
                  <input type="range" aria-label="Brightness" min="15" max="100" value={brightness} onChange={event => setBrightness(Number(event.target.value))} />
                </div>
                <div className="ios-control-slider" style={{ gridColumn: 4, gridRow: "2 / span 2" }}>
                  <div className="ios-slider-fill" style={{ height: `${volume}%` }} />
                  {volume === 0 ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
                  <input type="range" aria-label="Volume" min="0" max="100" value={volume} onChange={event => setVolume(Number(event.target.value))} />
                </div>
                <button className="ios-control-focus" aria-label="Focus" aria-pressed={focusMode} onClick={() => setFocusMode(!focusMode)}><span><Moon fill="currentColor" /></span><span><strong>{focusMode ? "Do Not Disturb" : "Focus"}</strong>{focusMode && <small>On</small>}</span><ChevronRight size={14} /></button>
                <button className="ios-control-circle" aria-label="Flashlight" aria-pressed={flashlightOn} onClick={() => setFlashlightOn(!flashlightOn)}><Flashlight /></button>
                <button className="ios-control-circle" aria-label="Open Calculator" onClick={() => { setControlCenterOpen(false); setOpenApp("calculator"); }}><Calculator /></button>
                <button className="ios-control-circle" aria-label="Open Camera Roll" onClick={() => { setControlCenterOpen(false); setOpenApp("photos"); }}><Camera /></button>
                <button className="ios-control-circle" aria-label="Open Notes" onClick={() => { setControlCenterOpen(false); setOpenApp("notes"); }}><Edit3 /></button>
              </div>
              <button className="iphone-control-done" onClick={() => setControlCenterOpen(false)}>Return to Home</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================== */}
      {/*  NOTIFICATION CENTRE (Native Clean Time Typography!)                */}
      {/* =================================================================== */}
      <AnimatePresence>
        {notificationCenterOpen && (
          <div className="fixed inset-0 z-50 flex flex-col justify-between bg-black/60 backdrop-blur-2xl p-5 text-white">
            <div className="absolute inset-0" onClick={() => setNotificationCenterOpen(false)} />

            <motion.div
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              className="relative w-full max-w-sm mx-auto z-10 space-y-4 pt-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Clean Native iOS Lock Screen Time (Restored as requested!) */}
              <div className="text-center space-y-1">
                <div className="text-xs font-semibold text-white/90 tracking-wide font-['Playfair_Display',serif] italic">
                  {weekdayCalligraphy}, {dayNum} {monthName}
                </div>
                <div className="text-7xl font-extrabold tracking-tighter leading-none text-white/95 drop-shadow-lg">
                  {timeStr}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 px-1">
                <span className="font-bold text-sm text-white/90">Notification Centre</span>
                {notifications.length > 0 && (
                  <button
                    onClick={() => setNotifications([])}
                    className="w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white text-xs"
                    title="Clear All Notifications"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="space-y-2.5 max-h-[45vh] overflow-y-auto pr-1">
                {copiedEmail && (
                  <div className="text-center py-1.5 px-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold shadow-lg animate-pulse">
                    🌸 nimrawani04@gmail.com copied to clipboard!
                  </div>
                )}
                {notifications.length === 0 ? (
                  <div className="text-center py-8 space-y-3">
                    <div className="text-white/60 text-xs">All notifications cleared</div>
                    <button
                      onClick={restoreDefaultNotifications}
                      className="px-4 py-2 rounded-2xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold active:scale-95 transition-transform border border-white/30"
                    >
                      Restore Contact Channels
                    </button>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => handleNotificationClick(notif)}
                      className="p-3.5 rounded-2xl bg-white/20 hover:bg-white/30 active:scale-[0.98] backdrop-blur-xl border border-white/25 shadow-lg flex items-start justify-between gap-3 group cursor-pointer transition-all"
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl ${notif.color} flex items-center justify-center text-white shrink-0 shadow-sm`}
                        >
                          {notif.icon === "github" ? (
                            <FaGithub className="w-5 h-5" />
                          ) : notif.icon === "linkedin" ? (
                            <FaLinkedin className="w-5 h-5" />
                          ) : notif.icon === "location" ? (
                            <MapPin className="w-5 h-5" />
                          ) : (
                            <Mail className="w-5 h-5" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0 text-left">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-white">{notif.app}</span>
                            <span className="text-[9.5px] text-white/60">{notif.time}</span>
                          </div>
                          <div className="text-xs font-bold text-white mt-0.5">{notif.title}</div>
                          <p className="text-[10.5px] text-white/80 leading-snug mt-0.5">
                            {notif.message}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={(e) => dismissNotification(notif.id, e)}
                        className="w-5 h-5 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white text-[10px] shrink-0 active:scale-90 transition-transform"
                        title="Dismiss"
                      >
                        ✕
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>

            <div className="relative z-10 flex items-center justify-between px-6 pb-4">
              <button
                aria-label="Flashlight" aria-pressed={flashlightOn}
                    onClick={() => setFlashlightOn(!flashlightOn)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                  flashlightOn ? "bg-white text-slate-900" : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                <Flashlight className="w-5 h-5" />
              </button>

              <button
                    aria-label="Open Photos"
                onClick={() => {
                  setNotificationCenterOpen(false);
                  setOpenApp("photos");
                }}
                className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-all"
              >
                <Camera className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Universal iOS Home Indicator (Always visible across all apps, modals, folders & springboard) */}
      <button
        type="button" aria-label="Home Screen"
        onClick={goToHomeScreen}
        onTouchStart={(e) => {
          e.stopPropagation();
          homeIndicatorTouchStartY.current = e.touches[0].clientY;
        }}
        onTouchCancel={() => { homeIndicatorTouchStartY.current = null; }}
        onTouchEnd={(e) => {
          e.stopPropagation();
          if (homeIndicatorTouchStartY.current !== null) {
            const diffY = e.changedTouches[0].clientY - homeIndicatorTouchStartY.current;
            if (diffY < -20) {
              goToHomeScreen();
            }
            homeIndicatorTouchStartY.current = null;
          }
        }}
        className="fixed bottom-0.5 left-1/2 -translate-x-1/2 w-40 z-[60] flex justify-center items-center py-2 cursor-pointer group pointer-events-auto touch-none"
        title="Swipe up or tap for Home Screen"
      >
        <span aria-hidden="true" className="w-28 sm:w-32 h-1 rounded-full bg-slate-900/40 group-hover:bg-slate-900/80 transition-all shadow-xs" />
      </button>
    </div>
  );
};
export default IPhoneView;
