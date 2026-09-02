"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const EXPERIENCES = [
  {
    role: "AI Engineer / Evaluation Specialist",
    company: "Handshake",
    type: "Part-time · Remote",
    period: "Jul 2026 – Present",
    color: "#BF5AF2",
    bullets: [
      "Engineered and hardened <strong>agentic AI evaluation benchmarks</strong> for autonomous reasoning, adversarial task design, and repository-level debugging.",
      "Achieved <strong>~1e-12 NRMSE</strong> on reference validation — systematically eliminating exploitable solution shortcuts through numerical error analysis.",
      "Implemented <strong>Pass@K evaluation framework</strong> using Python, Docker, pytest, and CI/CD automated verifiers.",
      "Designed adversarial test suites spanning repository-level debugging and multi-step autonomous reasoning chains.",
    ],
    tech: ["Python", "Docker", "pytest", "CI/CD", "Git", "Pass@K", "Numerical Analysis"],
  },
  {
    role: "AI Research & Engineering Intern",
    company: "AiSPRY",
    type: "Full-time · Hyderabad · On-site",
    period: "Jun 2026 – Present",
    color: "#30D158",
    bullets: [
      "Contributed to an <strong>AI-powered computer vision platform for North Western Railway</strong> (Indian Railways) — a nationally-scaled infrastructure project.",
      "Architected and optimized <strong>distributed AI inference workflows</strong> using React, Flask, and YOLO for real-time wagon damage detection.",
      "Engineered <strong>asynchronous task orchestration</strong> with Redis, MongoDB, and cloud storage to achieve horizontal scalability.",
      "Maintained <strong>MLOps best practices</strong> across Docker-based deployment pipelines ensuring production reliability.",
    ],
    tech: ["YOLO", "Flask", "React", "Redis", "MongoDB", "Docker", "MLOps", "Computer Vision"],
  },
  {
    role: "AI Engineering Intern",
    company: "AiSPRY",
    type: "Full-time · Hyderabad · On-site",
    period: "Apr – Jun 2026",
    color: "#2997FF",
    bullets: [
      "Spearheaded design, architecture, and deployment of <strong>enterprise-scale AI systems</strong> across the full Generative AI + Agentic AI stack.",
      "Delivered production-grade solutions using <strong>LangChain, LlamaIndex, RAG pipelines, Vector Databases, and LLMOps</strong> with MLflow observability.",
      "Built cloud-native infrastructure with <strong>FastAPI + Kubernetes + CI/CD</strong> for secure, scalable intelligent application delivery.",
      "Integrated <strong>Prompt Engineering, AI Agents, and Hugging Face</strong> model serving into production workflows.",
    ],
    tech: ["LangChain", "LlamaIndex", "RAG", "FastAPI", "Kubernetes", "MLflow", "Hugging Face", "LLMOps"],
  },
  {
    role: "Research Intern — Data Science",
    company: "Cognifyz Technologies",
    type: "Remote · AICTC-Approved",
    period: "Dec 2023 – Jan 2024",
    color: "#FF9F0A",
    bullets: [
      "Led <strong>end-to-end data analysis</strong> using Python and SQL with advanced preprocessing pipelines.",
      "Built <strong>predictive models</strong> for customer insights and interactive dashboards for data-driven decision-making.",
      "Delivered ML projects: Movie Recommender System (TMDB, 5,000+ rows) and Face Image Classification with CNNs.",
    ],
    tech: ["Python", "SQL", "Scikit-learn", "TensorFlow", "Pandas", "Dashboards"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-32 px-6 bg-black">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          label="EXPERIENCE"
          heading="Engineering History"
          sub="A track record of shipping production AI systems at scale."
        />

        {/* Timeline */}
        <ol className="relative" aria-label="Work experience timeline">
          {/* Vertical line */}
          <div className="absolute left-[22px] top-3 bottom-3 w-px bg-gradient-to-b from-[#2997FF]/50 via-white/10 to-transparent" aria-hidden />

          {EXPERIENCES.map((exp, i) => (
            <motion.li
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.32, 0.72, 0, 1] }}
              className="relative pl-14 pb-10 last:pb-0"
            >
              {/* Timeline dot */}
              <div
                className="absolute left-[14px] top-1.5 w-[17px] h-[17px] rounded-full border-2 flex items-center justify-center"
                style={{ borderColor: exp.color, background: "#000" }}
              >
                <div className="w-2 h-2 rounded-full" style={{ background: exp.color }} />
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
                className="glass border border-white/[0.08] rounded-2xl p-6 hover:border-white/[0.15] transition-all duration-300"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-[#F5F5F7] leading-tight">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold mt-0.5" style={{ color: exp.color }}>
                      {exp.company}{" "}
                      <span className="text-[rgba(245,245,247,0.4)] font-normal">· {exp.type}</span>
                    </p>
                  </div>
                  <time className="text-xs font-mono text-[rgba(245,245,247,0.35)] shrink-0 mt-0.5">
                    {exp.period}
                  </time>
                </div>

                {/* Bullets */}
                <ul className="space-y-2 mb-4">
                  {exp.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="flex gap-2.5 text-sm text-[rgba(245,245,247,0.62)] leading-relaxed"
                    >
                      <span className="mt-1.5 shrink-0 text-[#2997FF] text-xs">→</span>
                      <span dangerouslySetInnerHTML={{ __html: b.replace(/<strong>(.*?)<\/strong>/g, '<strong class="text-[#F5F5F7] font-semibold">$1</strong>') }} />
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-semibold px-2.5 py-1 rounded-full
                        bg-white/[0.06] border border-white/[0.09] text-[rgba(245,245,247,0.55)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
