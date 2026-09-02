"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GraduationCap, Globe, FlaskConical, BookOpen } from "lucide-react";

const EDUCATION = [
  {
    id: "worldquant",
    icon: <GraduationCap size={22} className="text-[#30D158]" />,
    degree: "MSc Financial Engineering",
    badge: "Fellowship",
    badgeColor: "text-[#30D158] bg-[rgba(48,209,88,0.12)] border-[rgba(48,209,88,0.25)]",
    school: "WorldQuant University",
    location: "USA · Online",
    period: "Oct 2025 – Nov 2027",
    color: "#30D158",
    note: "Competitive fellowship-based selection. Program covers quantitative finance, risk engineering, and algorithmic trading systems.",
    skills: ["Financial Engineering", "Quantitative Finance", "Risk Analytics", "Algorithmic Trading"],
  },
  {
    id: "suny",
    icon: <FlaskConical size={22} className="text-[#2997FF]" />,
    degree: "Diploma · Data Science & Artificial Intelligence",
    badge: "USA Program",
    badgeColor: "text-[#2997FF] bg-[rgba(41,151,255,0.12)] border-[rgba(41,151,255,0.25)]",
    school: "SUNY Potsdam",
    location: "New York, USA",
    period: "Apr – Oct 2026",
    color: "#2997FF",
    note: "Advanced coursework in Agentic AI Development, Generative AI systems, and production ML architecture.",
    skills: ["Agentic AI", "Generative AI", "LLMOps", "MLOps", "Deep Learning"],
  },
  {
    id: "umd",
    icon: <BookOpen size={22} className="text-[#BF5AF2]" />,
    degree: "Executive Education Certification",
    badge: "Executive Ed",
    badgeColor: "text-[#BF5AF2] bg-[rgba(191,90,242,0.12)] border-[rgba(191,90,242,0.25)]",
    school: "University of Maryland — Robert H. Smith School of Business",
    location: "USA",
    period: "Jan – May 2026",
    color: "#BF5AF2",
    note: "Non-credit executive course completed through one of the top-ranked business schools in the USA.",
    skills: ["Business Strategy", "Executive Leadership", "Strategic Management"],
  },
  {
    id: "parul-mba",
    icon: <BookOpen size={22} className="text-[#FF9F0A]" />,
    degree: "MBA — Big Data & Business Analytics",
    badge: "Master's",
    badgeColor: "text-[#FF9F0A] bg-[rgba(255,159,10,0.12)] border-[rgba(255,159,10,0.25)]",
    school: "Parul University",
    location: "India",
    period: "Jul 2022 – May 2024",
    color: "#FF9F0A",
    note: "Data analytics projects, case study competitions, business strategy analysis, and team presentations.",
    skills: ["Python", "SPSS", "Data Analytics", "Business Analytics", "Big Data"],
  },
  {
    id: "parul-bba",
    icon: <Globe size={22} className="text-[rgba(245,245,247,0.5)]" />,
    degree: "BBA — Business Administration & International Business",
    badge: "Bachelor's",
    badgeColor: "text-[rgba(245,245,247,0.5)] bg-white/[0.06] border-white/[0.12]",
    school: "Parul University",
    location: "India",
    period: "Jul 2019 – Apr 2022",
    color: "rgba(245,245,247,0.5)",
    note: "Strong foundation in business management, finance, marketing, analytics, and international business.",
    skills: ["Business Management", "Finance", "Marketing", "International Business"],
  },
  {
    id: "ureka",
    icon: <Globe size={22} className="text-[#2997FF]" />,
    degree: "Global Trainee — Finance & International Business",
    badge: "🇫🇷 France",
    badgeColor: "text-[#2997FF] bg-[rgba(41,151,255,0.12)] border-[rgba(41,151,255,0.25)]",
    school: "Ureka Education Group",
    location: "France · International",
    period: "Jun – Jul 2020",
    color: "#2997FF",
    note: "International mentorship program. Designed and implemented robust financial frameworks. Featured on Parul University website.",
    skills: ["Financial Analysis", "Corporate Finance", "International Finance", "Strategic Projects"],
  },
];

export function Education() {
  return (
    <section id="education" className="py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="EDUCATION & FELLOWSHIPS"
          heading={<>Global Education<br />&amp; Fellowships</>}
          sub="Multidisciplinary academic journey spanning AI, financial engineering, and international business across USA, France, and India."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {EDUCATION.map((edu, i) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.32, 0.72, 0, 1] }}
              whileHover={{ y: -4 }}
              className="glass border border-white/[0.08] rounded-2xl p-5 flex gap-4
                hover:border-white/[0.15] transition-all duration-300"
            >
              {/* Icon */}
              <div
                className="w-10 h-10 rounded-xl glass border border-white/[0.1] flex items-center justify-center shrink-0 mt-0.5"
              >
                {edu.icon}
              </div>

              {/* Body */}
              <div className="flex flex-col gap-2 min-w-0">
                {/* Badge */}
                <span className={`text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-full border self-start ${edu.badgeColor}`}>
                  {edu.badge}
                </span>

                {/* Degree */}
                <div>
                  <h3 className="text-sm font-bold tracking-tight text-[#F5F5F7] leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-xs font-semibold mt-0.5" style={{ color: edu.color }}>
                    {edu.school}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] font-mono text-[rgba(245,245,247,0.35)]">{edu.period}</span>
                    <span className="text-[10px] text-[rgba(245,245,247,0.3)]">· {edu.location}</span>
                  </div>
                </div>

                {/* Note */}
                <p className="text-[11px] text-[rgba(245,245,247,0.52)] leading-relaxed">
                  {edu.note}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-1 mt-auto">
                  {edu.skills.map((s) => (
                    <span
                      key={s}
                      className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full
                        bg-white/[0.05] border border-white/[0.08] text-[rgba(245,245,247,0.5)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
