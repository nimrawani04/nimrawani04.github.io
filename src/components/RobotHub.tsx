import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2,
  VolumeX,
  ArrowLeft,
  FileText,
  ExternalLink,
  Download,
  Mail,
  X,
  Code,
  GraduationCap,
  Sparkles,
  Laptop,
  CheckCircle2,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { playClick, playAchievement, playStep, playSelect } from "@/utils/audio.js";

interface RobotHubProps {
  onOpenClassic: () => void;
  onOpenMac: () => void;
}

interface FolderItem {
  id: "about" | "portfolio" | "resume";
  label: string;
  defaultSprite: string;
  activeSprite: string;
  textColor: string;
  xPercent: number;
  yPercent: number;
}

export const RobotHub: React.FC<RobotHubProps> = ({ onOpenClassic, onOpenMac }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Sound mute state
  const [isMuted, setIsMuted] = useState(false);

  // Screen size tracking
  const [dimensions, setDimensions] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 1024,
    height: typeof window !== "undefined" ? window.innerHeight : 768,
  });

  const isMobile = dimensions.width < 768;

  // Dynamic robot size - scaled up for small screens, laptops, and large displays!
  const robotWidth = isMobile
    ? 130
    : dimensions.width >= 1440
    ? 220
    : dimensions.width >= 1024
    ? 190
    : 155;
  const robotHeight = Math.round(robotWidth * (657 / 917));
  const robotHalfW = Math.round(robotWidth / 2);
  const robotHalfH = Math.round(robotHeight / 2);
  const collisionRadius = isMobile ? 85 : 120;

  // Robot state
  const [robotPos, setRobotPos] = useState({ x: 300, y: 150 });
  const [targetPos, setTargetPos] = useState<{ x: number; y: number } | null>(null);
  const [facingLeft, setFacingLeft] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [walkFrame, setWalkFrame] = useState(0);
  const walkFrameTick = useRef(0);

  // Active (darkened) folder
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);

  // Loading screen state
  const [isLoading, setIsLoading] = useState(false);
  const [loadingFolder, setLoadingFolder] = useState<FolderItem | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Modals
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);

  // Key state map for smooth continuous 60fps movement
  const keysPressed = useRef<{ [key: string]: boolean }>({});
  const dwellTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Folders definition
  const folders: FolderItem[] = [
    {
      id: "about",
      label: "About Me",
      defaultSprite: "/folder_blue.png",
      activeSprite: "/folder_blue_active.png",
      textColor: "#2563eb", // blue-600
      xPercent: isMobile ? 0.24 : 0.25,
      yPercent: isMobile ? 0.38 : 0.48,
    },
    {
      id: "portfolio",
      label: "Portfolio",
      defaultSprite: "/folder_peach.png",
      activeSprite: "/folder_orange.png",
      textColor: "#ea580c", // orange-600
      xPercent: 0.5,
      yPercent: isMobile ? 0.60 : 0.60,
    },
    {
      id: "resume",
      label: "Resume",
      defaultSprite: "/folder_yellow.png",
      activeSprite: "/folder_yellow_active.png",
      textColor: "#d97706", // amber-600
      xPercent: isMobile ? 0.76 : 0.75,
      yPercent: isMobile ? 0.38 : 0.48,
    },
  ];

  // Update window dimensions
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setDimensions({ width: w, height: h });
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Initialize robot position once dimensions are loaded
  useEffect(() => {
    setRobotPos({
      x: dimensions.width * 0.5 - robotHalfW,
      y: dimensions.height * 0.22,
    });
  }, [dimensions.width, dimensions.height, robotHalfW]);

  // Audio helpers guarded by mute state
  const safePlayStep = useCallback(() => {
    if (!isMuted) playStep();
  }, [isMuted]);

  const safePlaySelect = useCallback(() => {
    if (!isMuted) playSelect();
  }, [isMuted]);

  const safePlayAchievement = useCallback(() => {
    if (!isMuted) playAchievement();
  }, [isMuted]);

  const safePlayClick = useCallback(() => {
    if (!isMuted) playClick();
  }, [isMuted]);

  // Trigger loading screen and view transitions
  const startLoadingFolder = useCallback((folder: FolderItem) => {
    if (isLoading) return;
    setIsLoading(true);
    setIsMoving(false);
    setWalkFrame(0);
    walkFrameTick.current = 0;
    keysPressed.current = {};
    setTargetPos(null);
    setLoadingFolder(folder);
    setLoadingProgress(0);
    setActiveFolderId(folder.id);
    safePlaySelect();

    const duration = 1200; // 1.2s loading animation
    const startTime = performance.now();

    const stepProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(100, Math.floor((elapsed / duration) * 100));
      setLoadingProgress(progress);

      if (progress < 100) {
        requestAnimationFrame(stepProgress);
      } else {
        safePlayAchievement();
        setTimeout(() => {
          setIsLoading(false);
          setActiveFolderId(null);

          // Route to destination
          if (folder.id === "about") {
            setShowAboutModal(true);
          } else if (folder.id === "portfolio") {
            const isBigTabOrLaptop = window.innerWidth >= 1024;
            if (isBigTabOrLaptop) {
              onOpenMac();
            } else {
              onOpenClassic();
            }
          } else if (folder.id === "resume") {
            window.open("/nimrawani_Resume.pdf", "_blank");
            setShowResumeModal(true);
          }
        }, 200);
      }
    };

    requestAnimationFrame(stepProgress);
  }, [isLoading, safePlaySelect, safePlayAchievement, onOpenClassic, onOpenMac]);

  // Handle direct folder click/tap
  const handleFolderClick = (folder: FolderItem, e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    safePlayClick();
    const folderX = dimensions.width * folder.xPercent - 55;
    const folderY = dimensions.height * folder.yPercent - 45;
    setRobotPos({ x: folderX - (robotHalfW - 55), y: folderY - (robotHalfH - 45) });
    startLoadingFolder(folder);
  };

  // Keyboard controls listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isLoading || showAboutModal || showResumeModal) return;
      const key = e.key.toLowerCase();
      if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
        keysPressed.current[key] = true;
        setTargetPos(null); // Manual key movement cancels mouse/touch target
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (keysPressed.current[key]) {
        keysPressed.current[key] = false;
      }
    };

    const handleBlur = () => {
      keysPressed.current = {};
      setTargetPos(null);
      setIsMoving(false);
      setWalkFrame(0);
      walkFrameTick.current = 0;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, [isLoading, showAboutModal, showResumeModal]);

  // Game Loop: 60fps movement and collision detection
  useEffect(() => {
    let animId: number;
    const speed = isMobile ? 5.5 : 7.0;

    const gameLoop = () => {
      if (!isLoading && !showAboutModal && !showResumeModal) {
        let dx = 0;
        let dy = 0;

        // 1. Keyboard velocity
        if (keysPressed.current["w"] || keysPressed.current["arrowup"]) dy -= speed;
        if (keysPressed.current["s"] || keysPressed.current["arrowdown"]) dy += speed;
        if (keysPressed.current["a"] || keysPressed.current["arrowleft"]) {
          dx -= speed;
          setFacingLeft(true);
        }
        if (keysPressed.current["d"] || keysPressed.current["arrowright"]) {
          dx += speed;
          setFacingLeft(false);
        }

        // 2. Mouse/Touch Target Position velocity
        if (targetPos && dx === 0 && dy === 0) {
          const distX = targetPos.x - robotPos.x;
          const distY = targetPos.y - robotPos.y;
          const distance = Math.hypot(distX, distY);

          if (distance > speed) {
            dx = (distX / distance) * speed;
            dy = (distY / distance) * speed;
            if (dx < -0.5) setFacingLeft(true);
            if (dx > 0.5) setFacingLeft(false);
          } else {
            setTargetPos(null);
          }
        }

        // Calculate clamped next coordinates
        const nextX = Math.max(15, Math.min(dimensions.width - robotWidth - 15, robotPos.x + dx));
        const nextY = Math.max(60, Math.min(dimensions.height - robotHeight - 30, robotPos.y + dy));

        // Check if the robot actually moved across coordinates
        const actualDx = nextX - robotPos.x;
        const actualDy = nextY - robotPos.y;
        const isActuallyMoving = Math.abs(actualDx) > 0.05 || Math.abs(actualDy) > 0.05;

        if (isActuallyMoving) {
          setIsMoving(true);
          safePlayStep();

          // Advance tyre walk animation frame STRICTLY while actually translating space
          walkFrameTick.current += 1;
          if (walkFrameTick.current >= 5) {
            walkFrameTick.current = 0;
            const rollStep = (actualDx < 0 || (actualDx === 0 && actualDy < 0)) ? -1 : 1;
            setWalkFrame((prev) => (prev + rollStep + 4) % 4);
          }

          setRobotPos({ x: nextX, y: nextY });
        } else {
          // Strictly stopped at one place or reached boundary
          setIsMoving(false);
          setWalkFrame(0);
          walkFrameTick.current = 0;
          if (targetPos) {
            setTargetPos(null);
          }
        }

        // 3. Collision detection with folders
        const robotCenterX = robotPos.x + robotHalfW;
        const robotCenterY = robotPos.y + robotHalfH;

        let collidedFolder: FolderItem | null = null;
        for (const f of folders) {
          const folderCenterX = dimensions.width * f.xPercent;
          const folderCenterY = dimensions.height * f.yPercent + 10;
          const dist = Math.hypot(robotCenterX - folderCenterX, robotCenterY - folderCenterY);

          if (dist < collisionRadius) {
            collidedFolder = f;
            break;
          }
        }

        if (collidedFolder) {
          if (activeFolderId !== collidedFolder.id) {
            setActiveFolderId(collidedFolder.id);
            safePlaySelect();

            // Set dwell timer: if robot stays on folder for 320ms, begin opening!
            if (dwellTimerRef.current) clearTimeout(dwellTimerRef.current);
            dwellTimerRef.current = setTimeout(() => {
              startLoadingFolder(collidedFolder!);
            }, 320);
          }
        } else {
          if (activeFolderId !== null) {
            setActiveFolderId(null);
            if (dwellTimerRef.current) {
              clearTimeout(dwellTimerRef.current);
              dwellTimerRef.current = null;
            }
          }
        }
      }

      animId = requestAnimationFrame(gameLoop);
    };

    animId = requestAnimationFrame(gameLoop);
    return () => {
      cancelAnimationFrame(animId);
      if (dwellTimerRef.current) clearTimeout(dwellTimerRef.current);
    };
  }, [
    robotPos,
    targetPos,
    dimensions,
    isLoading,
    showAboutModal,
    showResumeModal,
    activeFolderId,
    folders,
    safePlayStep,
    safePlaySelect,
    startLoadingFolder,
    isMobile,
    robotWidth,
    robotHeight,
    robotHalfW,
    robotHalfH,
    collisionRadius,
  ]);

  // Screen click / tap / drag to move
  const handleArenaPointer = (e: React.PointerEvent) => {
    if (isLoading || showAboutModal || showResumeModal) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left - robotHalfW;
    const y = e.clientY - rect.top - robotHalfH;
    setTargetPos({ x, y });
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handleArenaPointer}
      onPointerMove={(e) => {
        if (e.buttons === 1) handleArenaPointer(e);
      }}
      className="relative w-screen h-screen overflow-hidden select-none bg-[#f3f8fc] cursor-default font-['Press_Start_2P',monospace]"
      style={{
        backgroundImage: "radial-gradient(#94a3b8 1.5px, transparent 1.5px)",
        backgroundSize: "26px 26px",
      }}
    >
      {/* Top Left Navigation / Audio Controls */}
      <div className="absolute top-5 left-5 z-20 flex items-center gap-3">
        <button
          onClick={() => {
            safePlayClick();
            setRobotPos({
              x: dimensions.width * 0.5 - robotHalfW,
              y: dimensions.height * 0.22,
            });
            setTargetPos(null);
            setActiveFolderId(null);
          }}
          className="w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800 transition-transform active:scale-95 shadow-md border-2 border-slate-700"
          title="Reset Robot Position"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        <button
          onClick={() => setIsMuted(!isMuted)}
          className="w-11 h-11 rounded-full bg-white/80 hover:bg-white text-slate-800 flex items-center justify-center transition-all border border-slate-300 shadow-sm"
          title={isMuted ? "Unmute Audio" : "Mute Audio"}
        >
          {isMuted ? <VolumeX className="w-5 h-5 text-slate-400" /> : <Volume2 className="w-5 h-5 text-cyan-600" />}
        </button>
      </div>

      {/* Top Right Header Banner */}
      <div className="absolute top-6 right-6 md:top-8 md:right-10 z-10 text-right pointer-events-none">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wider text-slate-900 mb-2 drop-shadow-sm">
          NIMRA WANI
        </h1>
        <p className="text-[9px] sm:text-[10px] md:text-xs tracking-wider text-slate-700 font-bold opacity-90">
          WALK OVER A FOLDER OR CLICK
        </p>
      </div>

      {/* Bottom Left Navigation Hints */}
      <div className="absolute bottom-6 left-6 z-10 pointer-events-none text-slate-600">
        <p className="text-[9px] sm:text-[10px] md:text-xs tracking-wider uppercase font-bold">
          WASD OR ARROW KEYS TO MOVE
        </p>
        {isMobile && (
          <p className="text-[8px] sm:text-[9px] text-slate-500 mt-1 tracking-wider uppercase">
            OR TAP / DRAG SCREEN TO WALK
          </p>
        )}
      </div>

      {/* The 3 Folders on Canvas */}
      {folders.map((folder) => {
        const isActive = activeFolderId === folder.id;
        const posX = dimensions.width * folder.xPercent;
        const posY = dimensions.height * folder.yPercent;

        return (
          <div
            key={folder.id}
            onClick={(e) => handleFolderClick(folder, e)}
            onTouchEnd={(e) => handleFolderClick(folder, e)}
            style={{
              position: "absolute",
              left: `${posX}px`,
              top: `${posY}px`,
              transform: "translate(-50%, -50%)",
            }}
            className="z-10 flex flex-col items-center justify-center cursor-pointer group transition-transform active:scale-95"
          >
            {/* Folder Pixel Sprite */}
            <div
              className={`relative transition-transform duration-200 ${
                isActive ? "scale-110 drop-shadow-[0_8px_20px_rgba(0,0,0,0.25)]" : "group-hover:scale-105"
              }`}
            >
              <img
                src={isActive ? folder.activeSprite : folder.defaultSprite}
                alt={folder.label}
                draggable={false}
                className="w-24 sm:w-28 md:w-32 h-auto select-none pointer-events-none"
                style={{ imageRendering: "pixelated" }}
              />

              {/* Active pulsing highlight ring */}
              {isActive && (
                <div className="absolute -inset-1 rounded-xl border-2 border-dashed border-slate-900/40 animate-pulse pointer-events-none" />
              )}
            </div>

            {/* Folder Label */}
            <span
              style={{ color: folder.textColor }}
              className="mt-3 text-[11px] sm:text-xs md:text-sm font-extrabold tracking-wider drop-shadow-sm select-none"
            >
              {folder.label}
            </span>
          </div>
        );
      })}

      {/* The Walking Pixel Robot */}
      <div
        style={{
          position: "absolute",
          left: `${robotPos.x}px`,
          top: `${robotPos.y}px`,
          transform: `${facingLeft ? "scaleX(-1)" : "scaleX(1)"} ${isMoving ? "translateY(-3px)" : "translateY(0)"}`,
          transition: "transform 0.08s ease-out",
        }}
        className="z-20 pointer-events-none select-none"
      >
        <img
          src={isMoving ? `/robot_walk_${walkFrame}.png` : "/robot.png"}
          alt="Nimra Robot"
          draggable={false}
          style={{
            width: `${robotWidth}px`,
            height: `${robotHeight}px`,
            imageRendering: "pixelated",
          }}
          className="select-none drop-shadow-xl"
        />
      </div>

      {/* Mobile Touch Directional Controls (Virtual D-Pad for phones) */}
      {isMobile && !isLoading && !showAboutModal && !showResumeModal && (
        <div className="absolute bottom-5 right-5 z-20 flex flex-col items-center gap-1 bg-slate-900/10 backdrop-blur-sm p-2 rounded-2xl border border-slate-900/20 shadow-md">
          <button
            onPointerDown={() => {
              keysPressed.current["w"] = true;
              setTargetPos(null);
            }}
            onPointerUp={() => {
              keysPressed.current["w"] = false;
            }}
            onPointerLeave={() => {
              keysPressed.current["w"] = false;
            }}
            onPointerCancel={() => {
              keysPressed.current["w"] = false;
            }}
            className="w-10 h-10 bg-slate-900 text-white rounded-lg flex items-center justify-center active:bg-cyan-600 text-sm shadow"
          >
            ▲
          </button>
          <div className="flex gap-1">
            <button
              onPointerDown={() => {
                keysPressed.current["a"] = true;
                setTargetPos(null);
              }}
              onPointerUp={() => {
                keysPressed.current["a"] = false;
              }}
              onPointerLeave={() => {
                keysPressed.current["a"] = false;
              }}
              onPointerCancel={() => {
                keysPressed.current["a"] = false;
              }}
              className="w-10 h-10 bg-slate-900 text-white rounded-lg flex items-center justify-center active:bg-cyan-600 text-sm shadow"
            >
              ◀
            </button>
            <button
              onPointerDown={() => {
                keysPressed.current["s"] = true;
                setTargetPos(null);
              }}
              onPointerUp={() => {
                keysPressed.current["s"] = false;
              }}
              onPointerLeave={() => {
                keysPressed.current["s"] = false;
              }}
              onPointerCancel={() => {
                keysPressed.current["s"] = false;
              }}
              className="w-10 h-10 bg-slate-900 text-white rounded-lg flex items-center justify-center active:bg-cyan-600 text-sm shadow"
            >
              ▼
            </button>
            <button
              onPointerDown={() => {
                keysPressed.current["d"] = true;
                setTargetPos(null);
              }}
              onPointerUp={() => {
                keysPressed.current["d"] = false;
              }}
              onPointerLeave={() => {
                keysPressed.current["d"] = false;
              }}
              onPointerCancel={() => {
                keysPressed.current["d"] = false;
              }}
              className="w-10 h-10 bg-slate-900 text-white rounded-lg flex items-center justify-center active:bg-cyan-600 text-sm shadow"
            >
              ▶
            </button>
          </div>
        </div>
      )}

      {/* ================= 100% LOADING SEQUENCE ================= */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#f3f8fc] flex flex-col items-center justify-center font-['Press_Start_2P',monospace]"
            style={{
              backgroundImage: "radial-gradient(#94a3b8 1.5px, transparent 1.5px)",
              backgroundSize: "26px 26px",
            }}
          >
            {/* Top-left cancel button */}
            <button
              onClick={() => {
                setIsLoading(false);
                setActiveFolderId(null);
              }}
              className="absolute top-6 left-6 w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800 transition-transform active:scale-95 shadow-md border-2 border-slate-700"
              title="Cancel"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Central Loading Box */}
            <div className="flex flex-col items-center max-w-sm w-full px-6 text-center">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-6 tracking-widest drop-shadow-sm">
                LOADING
              </h2>

              {/* Progress Bar with solid 4px pixel border */}
              <div className="w-full max-w-[340px] h-7 border-4 border-slate-900 bg-white p-0.5 shadow-sm">
                <motion.div
                  className="h-full bg-[#f97316] transition-all ease-linear"
                  style={{ width: `${loadingProgress}%` }}
                />
              </div>

              {/* Animated Progress Percentage */}
              <p className="mt-4 text-sm font-bold text-slate-900 tracking-wider">
                {loadingProgress}%
              </p>

              {/* Smoothly Rotating Robot Graphic */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                className="mt-8 select-none"
              >
                <img
                  src="/robot.png"
                  alt="Rotating Robot"
                  draggable={false}
                  style={{
                    width: isMobile ? "130px" : "190px",
                    height: "auto",
                    imageRendering: "pixelated",
                  }}
                  className="drop-shadow-xl select-none"
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= ABOUT ME RETRO MODAL ================= */}
      <AnimatePresence>
        {showAboutModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-3xl bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] p-6 sm:p-8 font-sans my-8 text-slate-800 max-h-[92vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowAboutModal(false)}
                className="absolute top-4 right-4 w-9 h-9 border-2 border-slate-900 bg-slate-100 hover:bg-red-500 hover:text-white flex items-center justify-center font-bold transition-colors shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] z-10"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header with User's Official Profile Picture */}
              <div className="flex items-center gap-4 sm:gap-5 border-b-2 border-slate-900 pb-5 mb-6">
                <div className="w-20 h-20 sm:w-24 sm:h-24 border-2 border-slate-900 p-0.5 bg-white shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] rounded-xl overflow-hidden shrink-0">
                  <img
                    src="/nimra-profile.jpg"
                    alt="Nimra Wani"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 font-['Press_Start_2P',monospace]">
                      NIMRA WANI
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold inline-flex items-center gap-1 border border-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Open to Work
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">
                    Computer Science Undergraduate | Full-Stack Developer | AI/ML Explorer
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5 font-medium">
                    Central University of Kashmir (CUK) • Srinagar, J&K
                  </p>
                </div>
              </div>

              {/* Content Space */}
              <div className="space-y-5 text-xs sm:text-sm leading-relaxed text-slate-700">
                {/* Official Bio */}
                <div className="p-4 sm:p-5 bg-slate-50 border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
                  <p className="font-medium text-slate-800 leading-relaxed">
                    I'm Nimra Wani, a Computer Science undergraduate and Full-Stack Developer passionate about solving real-world problems through software development, Artificial Intelligence, and innovation. I focus on building practical, user-centric applications and have worked on AI-powered platforms, intelligent assistants, and full-stack solutions, while actively contributing to open-source communities.
                  </p>
                </div>

                {/* Research Highlight */}
                <div className="p-4 bg-purple-50 border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
                  <div className="flex items-center gap-2 text-purple-900 font-bold mb-1">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <span className="font-['Press_Start_2P',monospace] text-[9px] sm:text-[10px]">ACTIVE RESEARCH (UNPUBLISHED)</span>
                  </div>
                  <p className="font-bold text-slate-900 text-xs sm:text-sm">
                    "Closed-Loop Memory Lifecycles for LLM Agents"
                  </p>
                  <p className="text-[11px] text-slate-600 mt-1">
                    Focusing on persistent episodic memory, consolidation pipelines, and long-horizon autonomy for AI agent architectures.
                  </p>
                </div>

                {/* Full Categorized Skills Section */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-slate-900 border-b border-slate-200 pb-1">
                    <Code className="w-4 h-4 text-blue-600" />
                    <h3 className="font-['Press_Start_2P',monospace] text-[10px] sm:text-[11px] tracking-wider">
                      TECHNICAL EXPERTISE
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* 1. Programming Languages */}
                    <div className="p-3.5 bg-amber-50/70 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                      <p className="text-[11px] font-black uppercase text-amber-950 tracking-wider mb-2">Programming Languages</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Python", "C", "C++", "JavaScript", "TypeScript", "HTML5", "CSS3"].map((s) => (
                          <span key={s} className="px-2 py-0.5 bg-white border border-slate-900 text-[10px] font-bold text-slate-800 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 2. Frontend Development */}
                    <div className="p-3.5 bg-blue-50/70 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                      <p className="text-[11px] font-black uppercase text-blue-950 tracking-wider mb-2">Frontend Development</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["React", "Tailwind CSS", "Bootstrap"].map((s) => (
                          <span key={s} className="px-2 py-0.5 bg-white border border-slate-900 text-[10px] font-bold text-slate-800 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 3. Backend Development */}
                    <div className="p-3.5 bg-emerald-50/70 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                      <p className="text-[11px] font-black uppercase text-emerald-950 tracking-wider mb-2">Backend Development</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Node.js", "Express.js", "REST APIs"].map((s) => (
                          <span key={s} className="px-2 py-0.5 bg-white border border-slate-900 text-[10px] font-bold text-slate-800 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 4. AI / Machine Learning */}
                    <div className="p-3.5 bg-purple-50/70 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                      <p className="text-[11px] font-black uppercase text-purple-950 tracking-wider mb-2">AI / Machine Learning</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Pandas", "NumPy", "Scikit-learn", "RAG", "LLM Integration", "Computer Vision"].map((s) => (
                          <span key={s} className="px-2 py-0.5 bg-white border border-slate-900 text-[10px] font-bold text-slate-800 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 5. Databases & Deployment */}
                    <div className="p-3.5 bg-rose-50/70 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                      <p className="text-[11px] font-black uppercase text-rose-950 tracking-wider mb-2">Databases & Deployment</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["PostgreSQL", "MySQL", "Vercel", "Netlify"].map((s) => (
                          <span key={s} className="px-2 py-0.5 bg-white border border-slate-900 text-[10px] font-bold text-slate-800 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 6. Tools & Hardware */}
                    <div className="p-3.5 bg-cyan-50/70 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                      <p className="text-[11px] font-black uppercase text-cyan-950 tracking-wider mb-2">Tools & Hardware</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Git", "GitHub", "VS Code", "Arduino", "Embedded Systems"].map((s) => (
                          <span key={s} className="px-2 py-0.5 bg-white border border-slate-900 text-[10px] font-bold text-slate-800 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact & Links (Strictly Gmail & LinkedIn, NO phone numbers) */}
                <div className="p-4 bg-slate-900 text-white border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] rounded-lg">
                  <p className="text-[10px] font-['Press_Start_2P',monospace] text-cyan-400 mb-2">CONNECT DIRECTLY:</p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href="mailto:nimrawani04@gmail.com"
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded border border-white/20 transition-all shadow-sm"
                    >
                      <Mail className="w-4 h-4 text-red-400" />
                      nimrawani04@gmail.com
                    </a>
                    <a
                      href="https://www.linkedin.com/in/nimra-wani"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded border border-white/20 transition-all shadow-sm"
                    >
                      <FaLinkedin className="w-4 h-4 text-blue-400" />
                      LinkedIn
                    </a>
                    <a
                      href="https://github.com/nimrawani04"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded border border-white/20 transition-all shadow-sm"
                    >
                      <FaGithub className="w-4 h-4 text-slate-300" />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap gap-3 justify-end border-t-2 border-slate-900 pt-4">
                <button
                  onClick={() => setShowAboutModal(false)}
                  className="px-5 py-2.5 bg-slate-900 text-white font-bold text-xs uppercase tracking-wider hover:bg-slate-800 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.3)] transition-transform active:translate-x-0.5 active:translate-y-0.5 font-['Press_Start_2P',monospace]"
                >
                  ← BACK TO HUB
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= RESUME DOWNLOAD CONFIRMATION MODAL ================= */}
      <AnimatePresence>
        {showResumeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] p-6 font-sans text-center text-slate-800"
            >
              <button
                onClick={() => setShowResumeModal(false)}
                className="absolute top-3 right-3 w-8 h-8 border-2 border-slate-900 bg-slate-100 hover:bg-red-500 hover:text-white flex items-center justify-center font-bold"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-14 h-14 mx-auto mb-4 border-2 border-slate-900 bg-amber-100 flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
                <FileText className="w-7 h-7 text-amber-700" />
              </div>

              <h3 className="text-base sm:text-lg font-black text-slate-900 font-['Press_Start_2P',monospace] mb-2">
                RESUME OPENED!
              </h3>
              <p className="text-xs text-slate-600 mb-6">
                Nimra Wani's official resume has been opened in a new tab. You can also download or view the PDF directly below.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="/nimrawani_Resume.pdf"
                  download="Nimra_Wani_Resume.pdf"
                  className="px-4 py-2.5 bg-[#f97316] text-white font-bold text-xs uppercase border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center gap-2 hover:bg-orange-600 transition-transform active:translate-x-0.5 active:translate-y-0.5"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </a>
                <button
                  onClick={() => setShowResumeModal(false)}
                  className="px-4 py-2.5 bg-slate-900 text-white font-bold text-xs uppercase border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:bg-slate-800 transition-transform active:translate-x-0.5 active:translate-y-0.5"
                >
                  Back to Hub
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RobotHub;
