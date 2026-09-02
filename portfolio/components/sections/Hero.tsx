"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Mail, Phone } from "lucide-react";

// Inline SVG icons not available in this lucide-react version
const GithubSVG = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);
const LinkedInSVG = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const PHRASES = [
  "Agentic AI Systems",
  "RAG Orchestration",
  "Computer Vision",
  "LLMOps & MLOps",
  "Multi-Agent Workflows",
  "LLM Evaluation",
  "Enterprise AI Architecture",
];

function TypingEffect() {
  const [phrase,   setPhrase]   = useState(PHRASES[0]);
  const [display,  setDisplay]  = useState("");
  const [deleting, setDeleting] = useState(false);
  const [pIdx,     setPIdx]     = useState(0);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (!deleting && display.length < phrase.length) {
      timer = setTimeout(() => setDisplay(phrase.slice(0, display.length + 1)), 70);
    } else if (!deleting && display.length === phrase.length) {
      timer = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && display.length > 0) {
      timer = setTimeout(() => setDisplay(display.slice(0, -1)), 38);
    } else if (deleting && display.length === 0) {
      const next = (pIdx + 1) % PHRASES.length;
      setPIdx(next);
      setPhrase(PHRASES[next]);
      setDeleting(false);
    }
    return () => clearTimeout(timer);
  }, [display, deleting, phrase, pIdx]);

  return (
    <span className="text-[#2997FF] font-semibold">
      {display}
      <span className="animate-blink">|</span>
    </span>
  );
}

const STATS = [
  { value: "63+",     label: "Certifications"          },
  { value: "100%",    label: "Regression Detection Rate" },
  { value: "36/36",   label: "Regression Cases Found"  },
  { value: "₹2.56L",  label: "Innovation Grant Awarded" },
];

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.offsetTop - 68, behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center justify-center
        px-6 pt-24 pb-16 overflow-hidden"
      aria-label="Hero"
    >
      {/* Mesh gradient blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="animate-blob absolute rounded-full w-[700px] h-[700px] -top-32 -left-32
            bg-[radial-gradient(circle,rgba(41,151,255,0.18)_0%,transparent_70%)] blur-[80px]"
        />
        <div
          className="animate-blob animation-delay-2 absolute rounded-full w-[600px] h-[600px] top-1/4 -right-24
            bg-[radial-gradient(circle,rgba(191,90,242,0.15)_0%,transparent_70%)] blur-[80px]"
        />
        <div
          className="animate-blob animation-delay-4 absolute rounded-full w-[500px] h-[500px] bottom-0 left-1/3
            bg-[radial-gradient(circle,rgba(255,55,95,0.1)_0%,transparent_70%)] blur-[80px]"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center gap-6">

        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full
            glass border border-white/[0.1] text-sm font-medium text-[rgba(245,245,247,0.8)]"
        >
          <span className="animate-pulse-dot w-2 h-2 rounded-full bg-[#30D158] shrink-0" />
          Available for Direct Client Consulting &amp; Contract Projects
        </motion.div>

        {/* Name */}
        <div className="overflow-hidden">
          {["Vamshi", "Krishna", "Macha"].map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.09, ease: [0.32, 0.72, 0, 1] }}
              className={`
                inline-block text-[clamp(3.2rem,9vw,7.5rem)]
                font-black tracking-[-0.04em] leading-[0.95]
                mr-[0.18em] last:mr-0
                ${i === 2 ? "gradient-text" : "text-[#F5F5F7]"}
              `}
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Role */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.42, ease: [0.32, 0.72, 0, 1] }}
          className="text-xl md:text-2xl font-medium tracking-tight text-[rgba(245,245,247,0.65)]"
        >
          AI Engineer &amp; Architect
          <span className="mx-2 opacity-40">·</span>
          <TypingEffect />
        </motion.p>

        {/* Value prop */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.52, ease: [0.32, 0.72, 0, 1] }}
          className="max-w-2xl text-base md:text-lg text-[rgba(245,245,247,0.55)] leading-[1.75]"
        >
          Designing hyperscale intelligent systems — from autonomous{" "}
          <span className="text-[#F5F5F7] font-semibold">RAG orchestration</span> and{" "}
          <span className="text-[#F5F5F7] font-semibold">multi-agent workflows</span> to
          production{" "}
          <span className="text-[#F5F5F7] font-semibold">Computer Vision</span> platforms
          deployed at Indian Railways scale.
        </motion.p>

        {/* Credential badges */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6, ease: [0.32, 0.72, 0, 1] }}
          className="flex flex-wrap justify-center gap-2"
        >
          {[
            "🏛️ Oracle OCI Architect",
            "🎓 WorldQuant MScFE Fellow",
            "🥇 NSO Gold Medalist",
            "🤖 AI Engineer @ AiSPRY",
            "🔐 ISC² CISSP Path",
          ].map((badge) => (
            <span
              key={badge}
              className="px-3 py-1.5 rounded-full text-xs font-semibold
                glass border border-white/[0.1] text-[rgba(245,245,247,0.7)]
                hover:border-white/[0.2] hover:text-white transition-all duration-150"
            >
              {badge}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="flex flex-wrap justify-center gap-3 mt-2"
        >
          <button
            onClick={() => scrollTo("projects")}
            className="px-7 py-3 rounded-xl text-base font-semibold
              bg-[#F5F5F7] text-black
              hover:scale-[1.04] active:scale-[0.97]
              transition-transform duration-150"
          >
            View Projects
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="px-7 py-3 rounded-xl text-base font-semibold
              glass border border-white/[0.15] text-[#F5F5F7]
              hover:border-white/[0.3] hover:bg-white/[0.06]
              hover:scale-[1.04] active:scale-[0.97]
              transition-all duration-150"
          >
            Hire / Consult
          </button>
          <a
            href="https://linkedin.com/in/vamshi-krishna-macha-56b9181b4"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-base font-medium
              glass border border-white/[0.1] text-[rgba(245,245,247,0.7)]
              hover:text-white hover:border-white/[0.2]
              hover:scale-[1.03] transition-all duration-150"
          >
            <LinkedInSVG size={16} /> LinkedIn
          </a>
          <a
            href="https://github.com/VamshiKrishnaMacha"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-base font-medium
              glass border border-white/[0.1] text-[rgba(245,245,247,0.7)]
              hover:text-white hover:border-white/[0.2]
              hover:scale-[1.03] transition-all duration-150"
          >
            <GithubSVG size={16} /> GitHub
          </a>
        </motion.div>

        {/* Contact quick links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.85 }}
          className="flex flex-wrap justify-center gap-5 mt-1"
        >
          <a href="mailto:vamshikrishnamacha1358@gmail.com"
            className="inline-flex items-center gap-1.5 text-xs text-[rgba(245,245,247,0.45)] hover:text-[rgba(245,245,247,0.75)] transition-colors">
            <Mail size={13} /> vamshikrishnamacha1358@gmail.com
          </a>
          <a href="tel:+917993610145"
            className="inline-flex items-center gap-1.5 text-xs text-[rgba(245,245,247,0.45)] hover:text-[rgba(245,245,247,0.75)] transition-colors">
            <Phone size={13} /> +91 79936 10145
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.95, ease: [0.32, 0.72, 0, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px mt-6 w-full max-w-2xl
            glass border border-white/[0.08] rounded-2xl overflow-hidden"
        >
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col items-center py-5 px-2 bg-white/[0.02]">
              <span className="text-2xl md:text-3xl font-black tracking-tight gradient-text leading-none mb-1">
                {s.value}
              </span>
              <span className="text-[10px] font-semibold text-[rgba(245,245,247,0.4)] uppercase tracking-[0.08em] text-center">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        aria-hidden
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-[rgba(245,245,247,0.3)]" />
        </motion.div>
        <span className="text-[9px] tracking-[0.2em] uppercase text-[rgba(245,245,247,0.25)]">scroll</span>
      </motion.div>
    </section>
  );
}
