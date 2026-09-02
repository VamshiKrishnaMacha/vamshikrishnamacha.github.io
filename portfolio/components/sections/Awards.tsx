"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Award, Trophy, Sprout } from "lucide-react";

const AWARDS = [
  {
    id: "ihub",
    icon: <Sprout size={28} className="text-[#30D158]" />,
    title: "i-Hub Mind to Market Innovation Grant",
    org: "i-Hub Gujarat — Government of Gujarat",
    period: "Dec 2020 – Apr 2021",
    amount: "₹2,56,000",
    amountLabel: "Grant Awarded",
    color: "#30D158",
    bg: "rgba(48,209,88,0.1)",
    border: "rgba(48,209,88,0.2)",
    description:
      "Secured a government innovation grant of ₹2,56,000 for engineering an autonomous, low-cost drip irrigation automation system aimed at improving productivity and profitability for small farmers. Addressed complex problem statements across diverse industries through applied innovation and market-ready prototyping.",
    highlights: ["₹2,56,000 Grant", "Govt. of Gujarat", "Social Impact Tech", "AgriTech Innovation"],
  },
  {
    id: "nso",
    icon: <Trophy size={28} className="text-[#FF9F0A]" />,
    title: "NSO Gold Medal — National Science Olympiad",
    org: "Science Olympiad Foundation (SOF)",
    period: "2012",
    amount: "Gold",
    amountLabel: "Medal · Class 1st",
    color: "#FF9F0A",
    bg: "rgba(255,159,10,0.1)",
    border: "rgba(255,159,10,0.2)",
    description:
      "Secured First Rank / Class 1st nationally in the National Science Olympiad (NSO) conducted by the Science Olympiad Foundation (SOF). Credential ID: AP1136-10-005. This early academic distinction reflects a foundational commitment to analytical excellence and problem-solving.",
    highlights: ["National Gold Medal", "First Rank", "NSO SOF", "AP1136-10-005"],
  },
  {
    id: "global-trainee",
    icon: <Award size={28} className="text-[#2997FF]" />,
    title: "Global Trainee in Finance — Honoree",
    org: "Ureka Education Group · France",
    period: "Jun – Jul 2020",
    amount: "Honoree",
    amountLabel: "International Selection",
    color: "#2997FF",
    bg: "rgba(41,151,255,0.1)",
    border: "rgba(41,151,255,0.2)",
    description:
      "Honored with selection as a Global Trainee in Finance, reflecting international recognition of capabilities and potential. The program involved working closely with an international mentor to enhance financial analytical skills and contribute to strategic projects. Achievement highlighted on the Parul University website.",
    highlights: ["International Selection", "France Program", "Parul University Featured", "Financial Strategy"],
  },
];

export function Awards() {
  return (
    <section id="awards" className="py-32 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="GRANTS, AWARDS & HONORS"
          heading={<>Recognition &amp;<br />National Honors</>}
          sub="Government grants, national gold medals, and international program selections."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {AWARDS.map((award, i) => (
            <motion.article
              key={award.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.32, 0.72, 0, 1] }}
              whileHover={{ y: -6 }}
              className="relative glass border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-4
                hover:border-white/[0.15] transition-all duration-300 overflow-hidden"
            >
              {/* Background glow */}
              <div
                className="absolute -top-10 -right-10 w-48 h-48 rounded-full opacity-20 blur-[40px] pointer-events-none"
                style={{ background: award.color }}
              />

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center border z-10"
                style={{ background: award.bg, borderColor: award.border }}
              >
                {award.icon}
              </div>

              {/* Amount badge */}
              <div
                className="inline-flex items-center gap-2 w-fit z-10"
              >
                <span
                  className="text-3xl font-black tracking-tighter leading-none"
                  style={{ color: award.color }}
                >
                  {award.amount}
                </span>
                <span className="text-xs font-semibold text-[rgba(245,245,247,0.45)] uppercase tracking-[0.08em]">
                  {award.amountLabel}
                </span>
              </div>

              {/* Title & org */}
              <div className="z-10">
                <h3 className="text-lg font-bold tracking-tight text-[#F5F5F7] leading-tight mb-1">
                  {award.title}
                </h3>
                <p className="text-xs font-semibold" style={{ color: award.color }}>
                  {award.org}
                </p>
                <p className="text-xs font-mono text-[rgba(245,245,247,0.35)] mt-0.5">{award.period}</p>
              </div>

              {/* Description */}
              <p className="text-sm text-[rgba(245,245,247,0.58)] leading-relaxed z-10">
                {award.description}
              </p>

              {/* Highlight chips */}
              <div className="flex flex-wrap gap-1.5 mt-auto z-10">
                {award.highlights.map((h) => (
                  <span
                    key={h}
                    className="text-[10px] font-semibold px-2.5 py-1 rounded-full border"
                    style={{
                      background: award.bg,
                      borderColor: award.border,
                      color: award.color,
                    }}
                  >
                    {h}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
