import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  User,
  Cpu,
  Sparkles,
  FileText,
  CheckCircle,
  Code,
  Image as ImageIcon,
  Database,
  Globe,
  Terminal,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GalleryView } from "./GalleryView";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface FolderProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Folder = ({ isOpen, onClose }: FolderProps) => {
  const [activeTab, setActiveTab] = useState<"whoami" | "skills" | "gallery">("whoami");

  const tabs = [
    { id: "whoami" as const, label: "WHO AM I?", icon: <User className="w-4 h-4" /> },
    { id: "skills" as const, label: "SKILLS", icon: <Cpu className="w-4 h-4" /> },
    { id: "gallery" as const, label: "GALLERY", icon: <ImageIcon className="w-4 h-4" /> },
  ];

  const skillCategories = [
    {
      title: "Programming Languages",
      subtitle: "Core Systems, Logic & Scripting",
      icon: <Terminal className="w-4 h-4 text-amber-400" />,
      dotColor: "bg-amber-400",
      skills: [
        "Python",
        "C",
        "C++",
        "JavaScript",
        "TypeScript",
        "HTML5",
        "CSS3",
      ],
    },
    {
      title: "Frontend Development",
      subtitle: "User Interfaces, Modern Web & Accessible UX",
      icon: <Globe className="w-4 h-4 text-cyan-400" />,
      dotColor: "bg-cyan-400",
      skills: [
        "React",
        "Tailwind CSS",
        "Bootstrap",
      ],
    },
    {
      title: "Backend Development",
      subtitle: "Server Architecture, APIs & Microservices",
      icon: <Database className="w-4 h-4 text-emerald-400" />,
      dotColor: "bg-emerald-400",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
      ],
    },
    {
      title: "AI / Machine Learning",
      subtitle: "Data Analytics, Intelligent Agents & Vision Models",
      icon: <Sparkles className="w-4 h-4 text-purple-400" />,
      dotColor: "bg-purple-400",
      skills: [
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "RAG",
        "LLM Integration",
        "Computer Vision",
      ],
    },
    {
      title: "Databases & Deployment",
      subtitle: "Structured Data, Cloud Hosting & Edge Delivery",
      icon: <Database className="w-4 h-4 text-rose-400" />,
      dotColor: "bg-rose-400",
      skills: [
        "PostgreSQL",
        "MySQL",
        "Vercel",
        "Netlify",
      ],
    },
    {
      title: "Tools & Hardware",
      subtitle: "Version Control, Developer Tools & Embedded IoT",
      icon: <Cpu className="w-4 h-4 text-blue-400" />,
      dotColor: "bg-blue-400",
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "Arduino",
        "Embedded Systems",
      ],
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4 md:p-6 overflow-hidden">
          {/* Modal Overlay / Backdrop click */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 cursor-zoom-out"
          />

          {/* Folder Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
            className="relative w-full max-w-4xl bg-slate-900/98 border border-slate-800 rounded-3xl shadow-2xl p-4 md:p-6 overflow-hidden font-sans text-left my-4 max-h-[92vh] flex flex-col"
          >
            {/* Top Glowing Effect */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-cyan-500/10 blur-[60px] pointer-events-none" />

            {/* Folder Header Row (Tab bar + Close Button) */}
            <div className="flex items-end justify-between border-b border-slate-800/80 pb-0.5">
              {/* Folder Tabs (No scroll, since we only have 2 tabs they will fit easily) */}
              <div className="flex items-end gap-1.5 pt-1 overflow-visible">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex items-center gap-2 px-5 md:px-7 py-2.5 text-xs md:text-sm font-bold tracking-wider rounded-t-xl transition-all duration-300 ${
                        isActive
                          ? "bg-slate-800/90 text-cyan-400 border-t border-x border-cyan-500/40 shadow-[0_-5px_15px_-5px_rgba(6,182,212,0.15)]"
                          : "text-slate-400 hover:text-slate-200 bg-slate-900/40 border-t border-x border-transparent hover:bg-slate-800/30"
                      }`}
                    >
                      {/* Physical folder-like skew cutout */}
                      {isActive && (
                        <motion.div
                          layoutId="activeTabIndicator"
                          className="absolute inset-x-0 -bottom-[3px] h-[3px] bg-cyan-400"
                        />
                      )}
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-full bg-slate-800/60 hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all border border-slate-700/50 hover:border-red-500/30 mb-2 mr-1 shadow-inner"
                title="Close Folder"
              >
                <X className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>

            {/* Folder Paper Content Container (Eliminated scrollbars, styled beautifully) */}
            <div className="relative flex-grow bg-slate-800/10 border-x border-b border-slate-800/80 rounded-b-2xl p-5 md:p-6 overflow-y-auto scrollbar-none max-h-[75vh]">
              
              <AnimatePresence mode="wait">
                {activeTab === "whoami" && (
                  <motion.div
                    key="whoami"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    {/* Header */}
                    <div className="flex items-center gap-4 border-b border-slate-800/80 pb-4">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-cyan-500/40 p-0.5 bg-slate-900/80 shadow-md shrink-0">
                        <img
                          src="/nimra-profile.jpg"
                          alt="Nimra Wani"
                          className="w-full h-full object-cover rounded-xl"
                        />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg md:text-xl font-black text-slate-100 tracking-tight">
                            ABOUT <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">NIMRA WANI</span>
                          </h3>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold inline-flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Open to Work
                          </span>
                        </div>
                        <p className="text-xs text-cyan-400/90 font-semibold mt-1">Computer Science Undergraduate | Full-Stack Developer</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Central University of Kashmir • Srinagar, J&K</p>
                      </div>
                    </div>

                    {/* About Content */}
                    <div className="space-y-4 text-slate-300 leading-relaxed text-xs md:text-sm">
                      <div className="p-4 md:p-5 bg-slate-900/50 border border-slate-800/60 rounded-2xl relative overflow-hidden">
                        {/* Futuristic background grid accent */}
                        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-25 pointer-events-none" />
                        
                        <div className="relative space-y-3 z-10">
                          <p>
                            I'm Nimra Wani, a Computer Science undergraduate and Full-Stack Developer passionate about solving real-world problems through software development, Artificial Intelligence, and innovation. I focus on building practical, user-centric applications and have worked on AI-powered platforms, intelligent assistants, and full-stack solutions, while actively contributing to open-source communities.
                          </p>
                        </div>
                      </div>

                      {/* Unified Terminal Credentials Status Bar - Very Compact */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-900/40 border border-slate-855 p-3 rounded-xl text-center">
                        <div className="flex flex-col py-1">
                          <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider">Degree</span>
                          <span className="text-xs font-bold text-slate-200 mt-0.5">B.Tech CSE</span>
                        </div>
                        <div className="flex flex-col py-1 border-l border-slate-850 md:border-l">
                          <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider">Institution</span>
                          <span className="text-xs font-bold text-slate-200 mt-0.5">CUK Ganderbal</span>
                        </div>
                        <div className="flex flex-col py-1 border-l border-slate-850 md:border-l">
                          <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider">Expected</span>
                          <span className="text-xs font-bold text-slate-200 mt-0.5">July 2027</span>
                        </div>
                        <div className="flex flex-col py-1 border-l border-slate-850 md:border-l">
                          <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider">Location</span>
                          <span className="text-xs font-bold text-slate-200 mt-0.5">Srinagar, J&K</span>
                        </div>
                      </div>

                      {/* Row for Resume and Availability */}
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                          <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
                            Status: <span className="text-emerald-400">Open to Work</span>
                          </span>
                        </div>
                        
                        <a href="/nimrawani_Resume.pdf" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                          <Button className="w-full sm:w-auto justify-center bg-slate-900 hover:bg-slate-850 border border-slate-850 text-cyan-400 text-xs font-bold py-4 px-5 rounded-xl group transition-all">
                            <span className="flex items-center gap-2">
                              <FileText className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                              View Physical Resume
                            </span>
                          </Button>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "skills" && (
                  <motion.div
                    key="skills"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    {/* Header */}
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                        <Cpu className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <h3 className="text-lg md:text-xl font-black text-slate-100 tracking-tight">
                          TECHNICAL <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">STACK</span>
                        </h3>
                        <p className="text-[10px] text-cyan-400/80 uppercase tracking-widest font-semibold mt-0.5">Core Languages, Frameworks & Specialized Tools</p>
                      </div>
                    </div>

                    {/* Skill Cards Grid — Clean, decent, and matching BentoGrid */}
                    <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
                      {skillCategories.map((cat, idx) => (
                        <motion.div
                          key={cat.title}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05, duration: 0.3 }}
                          className="group relative p-4 bg-slate-900/70 border border-slate-800 hover:border-slate-700/80 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
                        >
                          <div>
                            {/* Card Header */}
                            <div className="flex items-start justify-between gap-2 mb-3">
                              <div className="flex items-center gap-2.5">
                                <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800">
                                  {cat.icon}
                                </div>
                                <div>
                                  <h4 className="text-xs md:text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                                    {cat.title}
                                  </h4>
                                  <p className="text-[10px] text-slate-400 leading-tight">
                                    {cat.subtitle}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Skills Pills */}
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {cat.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="px-2.5 py-1 rounded-lg bg-slate-950/70 hover:bg-slate-950 border border-slate-800/80 hover:border-slate-700 text-slate-300 hover:text-white text-[11px] font-medium cursor-default transition-all duration-150 flex items-center gap-1.5"
                                >
                                  <span className={`w-1.5 h-1.5 rounded-full ${cat.dotColor} opacity-80`} />
                                  <span>{skill}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Core Competencies Summary Box */}
                    <div className="bg-slate-900/50 border border-slate-800/80 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-slate-200 text-xs font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        <span>Core Engineering Focus:</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-[10px]">
                        <span className="px-2.5 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-cyan-300 font-medium">Full-Stack Web Dev</span>
                        <span className="px-2.5 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-purple-300 font-medium">RAG & AI Chatbots</span>
                        <span className="px-2.5 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-emerald-300 font-medium">Role-Based Security (RLS)</span>
                        <span className="px-2.5 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-amber-300 font-medium">Responsive UI/UX</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "gallery" && (
                  <motion.div
                    key="gallery"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.25 }}
                    className="h-full"
                  >
                    <GalleryView />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
