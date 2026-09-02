"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#about",          label: "About"    },
  { href: "#projects",       label: "Projects" },
  { href: "#experience",     label: "Experience" },
  { href: "#awards",         label: "Awards"   },
  { href: "#education",      label: "Education" },
  { href: "#certifications", label: "Certs"    },
  { href: "#contact",        label: "Contact"  },
];

export function Navigation() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section via IntersectionObserver
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.getElementById(href.slice(1));
    if (!el) return;
    const navH = 60;
    window.scrollTo({ top: el.offsetTop - navH - 8, behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,  opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        className={`
          fixed top-0 left-0 right-0 z-50 h-[60px] px-6
          transition-all duration-300
          ${scrolled
            ? "bg-black/90 border-b border-white/[0.1] backdrop-blur-[20px]"
            : "bg-transparent border-b border-transparent"}
        `}
      >
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="text-lg font-bold tracking-tight"
          >
            <span className="gradient-text">&lt;</span>
            <span className="text-[#F5F5F7]">VKM</span>
            <span className="gradient-text">/&gt;</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className={`
                    px-3 py-1.5 rounded-lg text-sm font-medium
                    transition-all duration-150
                    ${activeSection === link.href.slice(1)
                      ? "text-[#F5F5F7] bg-white/[0.08]"
                      : "text-[rgba(245,245,247,0.6)] hover:text-[#F5F5F7] hover:bg-white/[0.06]"}
                  `}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => scrollTo("#contact")}
                className="ml-2 px-4 py-1.5 rounded-lg text-sm font-semibold
                  bg-[#2997FF] text-white
                  hover:bg-[#2997FF]/90
                  transition-all duration-150 hover:scale-[1.03]"
              >
                Hire Me
              </button>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-[rgba(245,245,247,0.7)] hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
            className="fixed top-[60px] left-0 right-0 z-40 bg-black/95 backdrop-blur-[20px] border-b border-white/[0.08] px-6 py-4"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="w-full text-left px-4 py-3 rounded-xl text-base font-medium
                      text-[rgba(245,245,247,0.7)] hover:text-white hover:bg-white/[0.06]
                      transition-all duration-150"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
