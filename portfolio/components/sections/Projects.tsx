"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ExternalLink, Zap, Eye, Shield, Brain } from "lucide-react";

const PROJECTS = [
  {
    id: "regressionnet",
    badge: "🏆 Frontier Engineering Challenge 2026",
    badgeColor: "text-[#FF9F0A] bg-[rgba(255,159,10,0.12)] border-[rgba(255,159,10,0.25)]",
    icon: <Shield size={22} className="text-[#FF9F0A]" />,
    title: "RegressionNet",
    subtitle: "Agentic Regression Testing & Detection",
    org: "Frontier Engineering Challenge 2026",
    period: "Aug 2026 – Present",
    description:
      "End-to-end agentic regression-testing system using AI-generated tests, sandboxed execution, mutation testing, skeptic analysis, and iterative orchestration. Detects hidden regressions with trajectory recording for full reproducibility.",
    impact: [
      { value: "61.1% → 100%", label: "Detection Rate (RDR)" },
      { value: "248",          label: "Tests Passing"         },
      { value: "36/36",        label: "Regressions Detected"  },
    ],
    tech: ["Agentic AI", "Python", "Mutation Testing", "Pass@K", "Docker", "pytest", "CI/CD"],
    glow: "rgba(255,159,10,0.25)",
    size: "large",
  },
  {
    id: "wagon-vision",
    badge: "🚂 National Scale · Live",
    badgeColor: "text-[#30D158] bg-[rgba(48,209,88,0.12)] border-[rgba(48,209,88,0.25)]",
    icon: <Eye size={22} className="text-[#30D158]" />,
    title: "Wagon Vision Intelligence Platform",
    subtitle: "Hyperscale Distributed CV for Indian Railways",
    org: "North Western Indian Railways × AiSPRY",
    period: "Jul 2026 – Present",
    description:
      "Enterprise-grade AI-powered computer vision platform for automated wagon damage detection and intelligent inspection analytics at national infrastructure scale. Leverages distributed inference pipelines and cloud-native architecture.",
    impact: [
      { value: "National", label: "Deployment Scale"  },
      { value: "Real-time", label: "YOLO Inference"   },
      { value: "Distributed", label: "Architecture"   },
    ],
    tech: ["YOLO", "Computer Vision", "Flask", "React", "Redis", "MongoDB", "Docker", "MLOps"],
    glow: "rgba(48,209,88,0.25)",
    size: "medium",
  },
  {
    id: "roadvision",
    badge: "🌍 International Deployment",
    badgeColor: "text-[#2997FF] bg-[rgba(41,151,255,0.12)] border-[rgba(41,151,255,0.25)]",
    icon: <Zap size={22} className="text-[#2997FF]" />,
    title: "RoadVision AI",
    subtitle: "Pavement Intelligence & Road Safety Platform",
    org: "Oman Project × AiSPRY",
    period: "Apr – Jun 2026",
    description:
      "Deep learning-driven road marking semantics and pavement distress characterization system. Detects cracks, potholes, and road markings for autonomous transportation infrastructure assessment with MLOps-grade deployment.",
    impact: [
      { value: "6 Countries", label: "Training Data"    },
      { value: "Published",   label: "Research Preprint" },
      { value: "MLOps",       label: "Full Pipeline"     },
    ],
    tech: ["CNN", "Roboflow", "TensorFlow", "PyTorch", "MLOps", "Computer Vision", "Python"],
    glow: "rgba(41,151,255,0.25)",
    size: "medium",
  },
  {
    id: "rag-chatbot",
    badge: "🔍 LLMOps",
    badgeColor: "text-[#BF5AF2] bg-[rgba(191,90,242,0.12)] border-[rgba(191,90,242,0.25)]",
    icon: <Brain size={22} className="text-[#BF5AF2]" />,
    title: "RAG Document Intelligence Chatbot",
    subtitle: "Enterprise Document Q&A with LLMOps",
    org: "AiSPRY",
    period: "Jun 2026",
    description:
      "Production RAG pipeline enabling semantic document Q&A with LLMOps integration. Supports any document format with hybrid retrieval, context-aware answer generation, and full observability stack.",
    impact: [
      { value: "Hybrid",     label: "Retrieval Strategy" },
      { value: "Any Format", label: "Document Support"   },
      { value: "LLMOps",     label: "Observability"      },
    ],
    tech: ["RAG", "LlamaIndex", "LangChain", "Vector DB", "FastAPI", "MLflow"],
    glow: "rgba(191,90,242,0.25)",
    size: "medium",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[0];
  index: number;
}) {
  const isLarge = project.size === "large";
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.32, 0.72, 0, 1] }}
      whileHover={{ y: -6 }}
      className={`
        relative glass border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-4
        hover:border-white/[0.15]
        transition-all duration-300 cursor-default
        ${isLarge ? "md:col-span-2 md:row-span-2" : ""}
      `}
      style={{ "--glow": project.glow } as React.CSSProperties}
    >
      {/* Glow overlay */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 0%, ${project.glow} 0%, transparent 70%)` }}
      />
      <div className="relative z-10 flex flex-col gap-4 h-full">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <span className={`text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full border ${project.badgeColor}`}>
            {project.badge}
          </span>
          <span className="text-xs font-mono text-[rgba(245,245,247,0.35)]">{project.period}</span>
        </div>

        {/* Icon + Title */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl glass border border-white/[0.1] flex items-center justify-center shrink-0">
            {project.icon}
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight text-[#F5F5F7] leading-tight">
              {project.title}
            </h3>
            <p className="text-xs font-semibold text-[rgba(245,245,247,0.45)] mt-0.5">
              {project.subtitle}
            </p>
            <p className="text-xs text-[#2997FF] font-medium mt-0.5">{project.org}</p>
          </div>
        </div>

        {/* Description */}
        <p className={`text-sm text-[rgba(245,245,247,0.6)] leading-relaxed ${isLarge ? "" : "line-clamp-3"}`}>
          {project.description}
        </p>

        {/* Impact metrics */}
        <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
          {project.impact.map((m) => (
            <div key={m.label} className="text-center">
              <div className="text-sm font-black tracking-tight gradient-text leading-tight">
                {m.value}
              </div>
              <div className="text-[9px] uppercase tracking-[0.08em] text-[rgba(245,245,247,0.35)] mt-0.5 leading-tight">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[10px] font-semibold px-2.5 py-1 rounded-full
                bg-white/[0.06] border border-white/[0.09] text-[rgba(245,245,247,0.6)]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-32 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="PROJECTS"
          heading={<>Flagship<br />Engineering Projects</>}
          sub="Production-grade AI systems deployed at real-world, national, and international scale."
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
