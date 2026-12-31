import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Award, GraduationCap, Trophy, ExternalLink, Calendar, ChevronLeft, ChevronRight, Sparkles, Code, MapPin } from "lucide-react";
import { MagicBento } from "./MagicBento";
import { Badge } from "./ui/badge";
import { CertificateBannerSlider, type BannerVariant } from "./BannerAlert";

export const BentoGrid = () => {
  const experiences = [
    {
      title: "Web Developer",
      org: "Central University of Kashmir Department of IT",
      period: "Jun 2026 – Present · 1 mo",
      skills: ["Web Design", "Responsive Web Design", "UI/UX", "Frontend Development", "Usability", "Accessibility", "Responsiveness"]
    },
    {
      title: "Design Team Lead",
      org: "Central University of Kashmir Department of IT",
      period: "Jun 2026 – Present · 1 mo",
      skills: ["Team Leadership", "Branding & Visual Identity", "Event Branding", "Design Thinking", "Team Management", "Product Design"]
    },
    {
      title: "Google Student Ambassador",
      org: "Google · Internship",
      period: "May 2026 – Present · 1 mo",
      skills: ["Technical Leadership", "Public Speaking", "Community Engagement", "Developer Relations", "Event Management"]
    },
    {
      title: "Mentor",
      org: "GirlScript Summer of Code",
      period: "May 2026 – Present · 1 mo",
      skills: ["Mentorship", "Open Source", "Git & GitHub", "Technical Writing", "Collaboration"]
    },
    {
      title: "Campus Lead",
      org: "Open Source Connect",
      period: "Dec 2025 – Present · 6 mos",
      skills: ["Leadership", "Communication", "Community Building", "Collaboration", "Public Relations", "GitHub Actions", "Community Outreach"]
    },
    {
      title: "Project Mentor",
      org: "Social Winter of Code (SWOC)",
      period: "Jan 2026 – Mar 2026 · 3 mos",
      skills: ["Web development", "Web Design", "Frontend Dev", "CSS3", "JavaScript", "Code Review", "Git Workflow"]
    },
    {
      title: "Student Intern",
      org: "National Institute of Technology Srinagar · Internship",
      period: "Dec 2025 – Feb 2026 · 3 mos",
      location: "Srinagar, Jammu & Kashmir, India · Hybrid",
      skills: ["Machine Learning", "Deep Learning", "Neural Networks", "Python", "Applied Algorithms"]
    }
  ];

  // Education data (simplified to show only institute, degree, years, and stream)
  const education = [
    {
      institute: "Central University of Kashmir, Ganderbal",
      degree: "B.Tech in Computer Science and Engineering",
      years: "2023 – 2027",
      stream: "Computer Science Engineering"
    },
    {
      institute: "Delhi Public School, Srinagar",
      degree: "Senior Secondary Education (High School)",
      years: "2009 – 2023",
      stream: "Medical + Mathematics Stream"
    }
  ];

  // Certifications data
  const certifications = [
    {
      title: "IoT, Automation and Industry 5.0",
      provider: "Robonox & NIT Srinagar",
      year: "Oct 2026",
      desc: "Hands-on workshop at NIT Srinagar covering IoT systems, sensors, microcontrollers, automation, and practical simulation tools.",
      link: "https://drive.google.com/drive/folders/1u6a-OLGU_4RIdE_BdnhK7HtIJdQBJdlE",
      tags: ["IoT", "Automation", "Industry 5.0", "Microcontrollers", "Sensors"],
      variant: "info" as BannerVariant,
      accent: "#f97316",
    },
    {
      title: "Frappe Framework Workshop",
      provider: "FOSS NIT Srinagar & FOSS United",
      year: "Aug 2026",
      desc: "Hands-on workshop focused on building business applications using Frappe and ERPNext, understanding Site architectures, DocTypes, and server/client scripting.",
      link: "/gallery/frappe_cert.jpg",
      tags: ["Frappe Framework", "ERPNext", "Python", "Full-Stack Dev"],
      variant: "info" as BannerVariant,
      accent: "#38bdf8",
    },
    {
      title: "Introduction to Artificial Intelligence Concepts",
      provider: "Microsoft",
      year: "Jan 2026",
      desc: "Mastered fundamental concepts of AI, including machine learning basics, generative AI applications, and core principles of responsible AI development and deployment.",
      link: "https://learn.microsoft.com/api/achievements/share/en-gb/NimraWani-9486/WV44L35N?sharingId=B856B6811014E40C",
      tags: ["Artificial Intelligence", "Generative AI", "Responsible AI", "Computer Vision"],
      variant: "info" as BannerVariant,
      accent: "#10b981",
    },
    {
      title: "Introduction to Machine Learning Concepts",
      provider: "Microsoft",
      year: "Jan 2026",
      desc: "Explored advanced statistical modeling techniques, focusing on linear regression algorithms, data classification methodologies, and neural network foundations.",
      link: "https://learn.microsoft.com/api/achievements/share/en-gb/NimraWani-9486/KC8WHGGB?sharingId=B856B6811014E40C",
      tags: ["Machine Learning", "Linear Regression", "Classification", "Clustering", "Deep Learning"],
      variant: "info" as BannerVariant,
      accent: "#06b6d4",
    },
    {
      title: "Artificial Intelligence Fundamentals",
      provider: "IBM SkillsBuild",
      year: "Dec 2025",
      desc: "Comprehensive study covering the core philosophy of AI, neural networks architecture, deep learning paradigms, and the ethical considerations of modern AI.",
      link: "https://www.credly.com/badges/a36fcbd9-3963-4a4a-b29b-19ff4792aaf1/public_url",
      tags: ["AI Ethics", "ML / DL Models", "Neural Networks", "NLP / Computer Vision"],
      variant: "info" as BannerVariant,
      accent: "#3b82f6",
    },
    {
      title: "Oracle Cloud Infrastructure 2025 AI Associate",
      provider: "Oracle",
      year: "Dec 2025",
      desc: "Validated expertise in utilizing OCI services for developing, deploying, and managing scalable artificial intelligence and machine learning applications.",
      link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=C982AECE9426EA178736DD1F01312EA6B7ECF089391F6FDDCF9CCBCC6CB1A243",
      tags: ["Cloud Computing", "AI Foundations", "Oracle Cloud (OCI)", "Deep Learning"],
      variant: "info" as BannerVariant,
      accent: "#e11d48",
    },
    {
      title: "Prepare Data for ML APIs on Google Cloud",
      provider: "Google Cloud",
      year: "Dec 2025",
      desc: "Specialized in data preprocessing techniques, utilizing TensorFlow and Google Cloud tools to optimize datasets for sophisticated machine learning models.",
      link: "https://www.credly.com/badges/0c570f0b-e9e3-4228-962c-c6b06ac28f8c/public_url",
      tags: ["Python", "TensorFlow", "Google Cloud ML APIs", "Dataflow Caching"],
      variant: "info" as BannerVariant,
      accent: "#eab308",
    },
    {
      title: "DSA in Modern Product Engineering",
      provider: "TechBairn",
      year: "Dec 2025",
      desc: "Intensive training on advanced data structures, optimization algorithms, and modern problem-solving frameworks tailored for scalable software engineering.",
      tags: ["DSA", "Data Structures", "Algorithms", "Problem Solving"],
      variant: "info" as BannerVariant,
      accent: "#db2777",
    },
    {
      title: "Python for AI (5-Day Workshop)",
      provider: "NIT Srinagar",
      year: "Nov 2025",
      desc: "Hands-on implementation of Python libraries including NumPy, Pandas, and Scikit-Learn for data manipulation and predictive modeling.",
      tags: ["Python", "NumPy", "Pandas", "Scikit-Learn"],
      variant: "info" as BannerVariant,
      accent: "#a855f7",
    }
  ];

  // Awards/Honors data
  const awards = [
    {
      title: "1st Position – Logo Designing",
      event: "Cyber Conclave 2025, CUK",
      desc: "Recognized for creative vision, branding principles, and visual layout structures. Demonstrated an exceptional ability to translate complex conceptual ideas into cohesive, minimalist graphic representations that effectively captured the event's core technological theme.",
      icon: "🏆"
    },
    {
      title: "1st Position – Open Build Challenge",
      event: "FOSS NIT Srinagar & FOSS United",
      desc: "Collaborative building challenge focusing on open source technology stack implementation under tight deadlines. Engineered an innovative solution with a highly optimized architecture, showcasing strong problem-solving skills and effective team synchronization.",
      icon: "💻"
    },
    {
      title: "1st Position – SynerTech 2026",
      event: "Kashmir College of Eng. & Tech.",
      desc: "Developed a CRM-based Academic Management Portal with AI chat helper and fully-functional Android companion. Integrated seamless cross-platform syncing and intelligent automation to streamline university administrative workflows efficiently.",
      icon: "⚡"
    },
    {
      title: "2nd Position – Cursor Kashmir Hackathon",
      event: "Cursor Kashmir (Vercel v0 Track)",
      desc: "Constructed Rasta AI, an AI assistant leveraging document parsing, voice synthesis, and multi-domain models. Built a robust Retrieval-Augmented Generation pipeline tailored to assist users with accurate, context-aware insights in real-time.",
      icon: "🤖"
    },
    {
      title: "4th Rank – Portfolio BuildSprint 1.0",
      event: "Girls Leading Tech (EmpowerHer 2.0)",
      desc: "Honored for excellence in coding, responsive design patterns, and creative presentation. Delivered a high-performance web portfolio that balanced aesthetic appeal with strict web accessibility standards and semantic structural integrity.",
      icon: "⭐"
    }
  ];

  // Participations & Hackathons data
  const participations = [
    {
      title: "Standard-a-Thon Hackathon",
      event: "FOSS Club, NIT Srinagar",
      desc: "Developed BIS AI, an AI-powered assistant with RAG pipeline, multilingual support, and offline accessibility.",
      icon: "🤖"
    },
    {
      title: "Coding Challenge",
      event: "Tech Summit 2025",
      desc: "Competitive coding event focused on problem-solving, logical reasoning, and teamwork.",
      icon: "💻"
    },
    {
      title: "Code Debugging Challenge",
      event: "Cyber Conclave 2025, CUK",
      desc: "Solved debugging challenges in C, emphasizing analytical thinking and error resolution.",
      icon: "⚡"
    },
    {
      title: "Technical Treasure Hunt",
      event: "Cyber Conclave 2025, CUK",
      desc: "Team-based challenge requiring decision-making, time management, and critical thinking.",
      icon: "🎯"
    },
    {
      title: "National Tech Day Coding",
      event: "National Tech Day 2024",
      desc: "Competitive coding event focused on problem-solving, debugging, and logical reasoning under time constraints.",
      icon: "⭐"
    }
  ];

  // Honors & Participations Carousel state (0 = Honors, 1 = Participations)
  const [honorsSlide, setHonorsSlide] = useState(0);

  const nextHonors = () => {
    setHonorsSlide((prev) => (prev + 1) % 2);
  };

  const prevHonors = () => {
    setHonorsSlide((prev) => (prev - 1 + 2) % 2);
  };

  // Expanded experience skills tracking state
  const [expandedSkillsIdxs, setExpandedSkillsIdxs] = useState<number[]>([]);

  const toggleSkills = (idx: number) => {
    setExpandedSkillsIdxs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full items-stretch">

      {/* Education (Sky/Indigo accent to differentiate from Verified Credentials) */}
      <MagicBento className="border-slate-800/80 bg-[#0d121c]/85 flex-1 flex flex-col justify-between p-5 h-full">
        <div className="h-full flex flex-col justify-between flex-1">
          <div>
            <div className="flex items-center gap-3 mb-4 border-b border-slate-800/70 pb-3">
              <div className="p-2 rounded-lg bg-orange-500/15 border border-orange-500/35">
                <GraduationCap className="w-5 h-5 text-orange-400" strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold tracking-[0.06em] text-slate-100 uppercase">Education</h3>
                <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400 mt-0.5">Academic milestones</p>
              </div>
            </div>
          </div>

          <div className="flex-grow flex flex-col justify-around py-1 gap-3">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="group p-4 bg-slate-900/60 border border-slate-800/80 rounded-xl hover:border-orange-500/50 hover:bg-orange-950/20 transition-all duration-300"
              >
                <h4
                  className="text-sm sm:text-[15px] font-bold text-slate-100 group-hover:text-orange-400 transition-colors leading-snug"
                  style={{ fontFamily: "'Averia Serif Libre', Georgia, serif" }}
                >
                  {edu.institute}
                </h4>
                <div className="flex flex-col mt-1.5 space-y-1 text-[11px]">
                  <span className="font-semibold text-orange-400">{edu.degree}</span>
                  <span className="text-slate-400 font-medium">{edu.stream}</span>
                  <span className="text-[10px] font-mono text-orange-300 font-semibold mt-1 inline-block border border-orange-500/35 px-2 py-0.5 rounded bg-orange-500/15 w-fit">
                    {edu.years}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </MagicBento>

      {/* Credentials Banner Slider */}
      <MagicBento
        className="border-slate-800/80 bg-[#0d121c]/85 flex flex-col justify-between relative overflow-hidden flex-1 p-5 h-full"
      >
        <CertificateBannerSlider certificates={certifications} />
      </MagicBento>

    </div>
  );
};
