import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface DockItemData {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  href?: string;
}

interface DockProps {
  items: DockItemData[];
  className?: string;
}

export const Dock = ({ items, className = "" }: DockProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleAction = (item: DockItemData) => {
    setMobileOpen(false);
    if (item.href) {
      const element = document.querySelector(item.href);
      element?.scrollIntoView({ behavior: "smooth" });
    } else if (item.onClick) {
      item.onClick();
    }
  };

  // Split section links vs action buttons (MacBook View / Arcade)
  const navLinks = items.filter(
    (item) =>
      item.label !== "Home" &&
      item.label !== "MacBook View" &&
      item.label !== "Arcade"
  );
  const actionLinks = items.filter(
    (item) => item.label === "MacBook View" || item.label === "Arcade"
  );

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 border-b border-slate-800/70 bg-[#090D14]/82 backdrop-blur-md",
        className
      )}
      style={{ fontFamily: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleAction({ icon: null, label: "Home", href: "#hero" })}
          className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-slate-100 hover:text-cyan-300 font-semibold transition-colors whitespace-nowrap"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
          <span>Nimra Wani</span>
        </button>

        {/* Desktop Center Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleAction(item)}
              className="px-3.5 py-2 rounded-lg text-[11px] font-mono uppercase tracking-[0.16em] text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop Right Action Icons */}
        <div className="hidden lg:flex items-center gap-2">
          {actionLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleAction(item)}
              title={item.label}
              aria-label={item.label}
              className="h-9 w-9 rounded-full border border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-cyan-400/60 hover:bg-cyan-500/12 hover:text-cyan-200 flex items-center justify-center transition-all"
            >
              <span className="w-4 h-4 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4">
                {item.icon}
              </span>
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden h-9 w-9 rounded-lg border border-slate-800 bg-slate-900/80 text-slate-200 hover:text-white hover:border-slate-700 flex items-center justify-center transition-colors"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="lg:hidden overflow-hidden border-t border-slate-800/80 bg-[#090D14]/96 backdrop-blur-lg"
          >
            <div className="px-5 py-3 flex flex-col gap-1">
              {navLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleAction(item)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono uppercase tracking-[0.16em] text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors text-left"
                >
                  <span className="text-cyan-400 [&>svg]:w-4 [&>svg]:h-4">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              ))}
              {actionLinks.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2 mt-1 border-t border-slate-800/80">
                  {actionLinks.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleAction(item)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] font-semibold border border-slate-700 bg-slate-900 text-slate-200 hover:border-cyan-400/60"
                    >
                      <span className="[&>svg]:w-3.5 [&>svg]:h-3.5">{item.icon}</span>
                      <span>{item.label === "MacBook View" ? "MacBook" : item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
