"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Heart, Users, Sprout } from "lucide-react";

const IMPACT_ITEMS = [
  {
    icon: <Heart size={24} className="text-[#FF375F]" />,
    color: "#FF375F",
    bg: "rgba(255,55,95,0.1)",
    border: "rgba(255,55,95,0.2)",
    title: "Child Nutrition & Food Security Sponsor",
    org: "Charitable Initiatives",
    description:
      "Actively supports food provision and nutrition programs for underprivileged children through dedicated charitable initiatives — ensuring access to adequate nutrition as a foundation for development and opportunity.",
    tags: ["Child Welfare", "Food Security", "Nutrition Support", "Charitable Giving"],
  },
  {
    icon: <Users size={24} className="text-[#2997FF]" />,
    color: "#2997FF",
    bg: "rgba(41,151,255,0.1)",
    border: "rgba(41,151,255,0.2)",
    title: "Campus Ambassador & Student Partner",
    org: "Internshala · May 2023 – May 2024",
    description:
      "Orchestrated strategic promotional campaigns, mentored students on professional development opportunities, and facilitated platform adoption. Cultivated a culture of professional growth — driving a notable increase in platform registrations across academic institutions.",
    tags: ["Student Mentorship", "Campus Outreach", "Career Development", "Leadership"],
  },
  {
    icon: <Sprout size={24} className="text-[#30D158]" />,
    color: "#30D158",
    bg: "rgba(48,209,88,0.1)",
    border: "rgba(48,209,88,0.2)",
    title: "AgriTech Innovation — Drip Irrigation System",
    org: "i-Hub Gujarat · ₹2,56,000 Grant",
    description:
      "Engineered a low-cost drip irrigation automation system to improve small farmers' productivity and profitability. Funded by the Government of Gujarat's Mind to Market Innovation Challenge — a program designed to bring technology to underserved communities.",
    tags: ["Social Impact", "AgriTech", "Sustainable Tech", "₹2.56L Grant", "Small Farmers"],
  },
];

export function SocialImpact() {
  return (
    <section id="social-impact" className="py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="SOCIAL IMPACT & VOLUNTEERING"
          heading={<>Beyond Engineering:<br />Community Impact</>}
          sub="Engineering capabilities applied toward social good — from child nutrition to agricultural technology for underserved farmers."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {IMPACT_ITEMS.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.32, 0.72, 0, 1] }}
              whileHover={{ y: -6 }}
              className="relative glass border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-4
                hover:border-white/[0.15] transition-all duration-300 overflow-hidden"
            >
              {/* BG glow */}
              <div
                className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full opacity-15 blur-[50px] pointer-events-none"
                style={{ background: item.color }}
              />

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center border z-10"
                style={{ background: item.bg, borderColor: item.border }}
              >
                {item.icon}
              </div>

              {/* Title */}
              <div className="z-10">
                <h3 className="text-base font-bold tracking-tight text-[#F5F5F7] leading-snug mb-0.5">
                  {item.title}
                </h3>
                <p className="text-xs font-semibold" style={{ color: item.color }}>
                  {item.org}
                </p>
              </div>

              {/* Description */}
              <p className="text-sm text-[rgba(245,245,247,0.6)] leading-relaxed z-10">
                {item.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mt-auto z-10">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full border"
                    style={{ background: item.bg, borderColor: item.border, color: item.color }}
                  >
                    {tag}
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
