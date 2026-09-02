"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const FEATURED_CERTS = [
  {
    id: "claude-mcp",
    logo: "ANTHROPIC",
    logoClass: "text-[#BF5AF2] bg-[rgba(191,90,242,0.1)] border-[rgba(191,90,242,0.2)]",
    name: "Claude Academy: MCP Advanced Topics",
    issuer: "Anthropic",
    date: "Aug 2026",
    ribbon: "Advanced",
    ribbonClass: "text-[#BF5AF2] bg-[rgba(191,90,242,0.12)] border-[rgba(191,90,242,0.25)]",
    credId: "a1c7a8f164247934375eb1cf6780c846",
  },
  {
    id: "claude-ai",
    logo: "ANTHROPIC",
    logoClass: "text-[#BF5AF2] bg-[rgba(191,90,242,0.1)] border-[rgba(191,90,242,0.2)]",
    name: "Claude Academy: AI Capabilities & Limitations",
    issuer: "Anthropic",
    date: "Aug 2026",
    ribbon: "AI Fluency",
    ribbonClass: "text-[#BF5AF2] bg-[rgba(191,90,242,0.12)] border-[rgba(191,90,242,0.25)]",
    credId: "0df50f1ccc8be2df89997e767cd7aaba",
  },
  {
    id: "oracle-arch",
    logo: "ORACLE",
    logoClass: "text-[#FF6B6B] bg-[rgba(255,0,0,0.08)] border-[rgba(255,0,0,0.2)]",
    name: "OCI Architect Associate (1Z0-1072-26)",
    issuer: "Oracle",
    date: "Aug 2026 · Expires Aug 2028",
    ribbon: "Certified",
    ribbonClass: "text-[#FF6B6B] bg-[rgba(255,0,0,0.1)] border-[rgba(255,0,0,0.2)]",
    credId: "1Z0-1072-26",
  },
  {
    id: "oracle-genai",
    logo: "ORACLE",
    logoClass: "text-[#FF6B6B] bg-[rgba(255,0,0,0.08)] border-[rgba(255,0,0,0.2)]",
    name: "OCI 2025 Generative AI Professional",
    issuer: "Oracle University",
    date: "Aug 2026",
    ribbon: "Professional",
    ribbonClass: "text-[#FF6B6B] bg-[rgba(255,0,0,0.1)] border-[rgba(255,0,0,0.2)]",
    credId: "Oracle University",
  },
  {
    id: "oracle-vector",
    logo: "ORACLE",
    logoClass: "text-[#FF6B6B] bg-[rgba(255,0,0,0.08)] border-[rgba(255,0,0,0.2)]",
    name: "Oracle AI Vector Search Certified Professional",
    issuer: "Oracle University",
    date: "2026",
    ribbon: "Vector Search",
    ribbonClass: "text-[#FF6B6B] bg-[rgba(255,0,0,0.1)] border-[rgba(255,0,0,0.2)]",
    credId: "Oracle University",
  },
  {
    id: "google-gemini",
    logo: "GOOGLE",
    logoClass: "text-[#2997FF] bg-[rgba(41,151,255,0.08)] border-[rgba(41,151,255,0.2)]",
    name: "Gemini Certified University Student",
    issuer: "Google",
    date: "Oct 2025 – Oct 2028",
    ribbon: "Google",
    ribbonClass: "text-[#2997FF] bg-[rgba(41,151,255,0.1)] border-[rgba(41,151,255,0.25)]",
    credId: "163573885",
  },
  {
    id: "hf-agents",
    logo: "🤗 HF",
    logoClass: "text-[#FFC700] bg-[rgba(255,199,0,0.08)] border-[rgba(255,199,0,0.2)]",
    name: "AI Agents Fundamentals",
    issuer: "Hugging Face",
    date: "Aug 2026",
    ribbon: "Agents",
    ribbonClass: "text-[#FFC700] bg-[rgba(255,199,0,0.1)] border-[rgba(255,199,0,0.25)]",
    credId: "vamshikrishnamacha",
  },
  {
    id: "deeplearning-cnn",
    logo: "DL.AI",
    logoClass: "text-[#FF9F0A] bg-[rgba(255,159,10,0.08)] border-[rgba(255,159,10,0.2)]",
    name: "Convolutional Neural Networks",
    issuer: "DeepLearning.AI",
    date: "May 2026",
    ribbon: "Deep Learning",
    ribbonClass: "text-[#FF9F0A] bg-[rgba(255,159,10,0.1)] border-[rgba(255,159,10,0.25)]",
    credId: "BTS78TFMMPC9",
  },
  {
    id: "isc2",
    logo: "ISC²",
    logoClass: "text-[#30D158] bg-[rgba(48,209,88,0.08)] border-[rgba(48,209,88,0.2)]",
    name: "CISSP — Cybersecurity Foundations",
    issuer: "ISC²",
    date: "Aug 2026",
    ribbon: "Security",
    ribbonClass: "text-[#30D158] bg-[rgba(48,209,88,0.1)] border-[rgba(48,209,88,0.25)]",
    credId: "58e0bba60c9bb444ff944c9243735e12",
  },
  {
    id: "azure",
    logo: "AZURE",
    logoClass: "text-[#2997FF] bg-[rgba(41,151,255,0.08)] border-[rgba(41,151,255,0.2)]",
    name: "Microsoft Azure AI Essentials",
    issuer: "Microsoft",
    date: "Aug 2026",
    ribbon: "Azure AI",
    ribbonClass: "text-[#2997FF] bg-[rgba(41,151,255,0.1)] border-[rgba(41,151,255,0.25)]",
    credId: "Azure AI Foundry",
  },
  {
    id: "n8n",
    logo: "n8n",
    logoClass: "text-[#FF375F] bg-[rgba(255,55,95,0.08)] border-[rgba(255,55,95,0.2)]",
    name: "Build AI Agents & Automate with n8n",
    issuer: "LinkedIn Learning",
    date: "Aug 2026",
    ribbon: "Automation",
    ribbonClass: "text-[#FF375F] bg-[rgba(255,55,95,0.1)] border-[rgba(255,55,95,0.25)]",
    credId: "LinkedIn",
  },
  {
    id: "rag-practical",
    logo: "RAG",
    logoClass: "text-[#BF5AF2] bg-[rgba(191,90,242,0.08)] border-[rgba(191,90,242,0.2)]",
    name: "Advanced LLMs with RAG — Practical Projects",
    issuer: "LinkedIn Learning",
    date: "Aug 2026",
    ribbon: "RAG",
    ribbonClass: "text-[#BF5AF2] bg-[rgba(191,90,242,0.1)] border-[rgba(191,90,242,0.25)]",
    credId: "LinkedIn",
  },
];

const TICKER_ITEMS = [
  "Oracle OCI ☁️", "Anthropic Claude 🤖", "Google Gemini 🔍", "DeepLearning.AI 🧠",
  "Hugging Face 🤗", "ISC² CISSP 🔐", "Microsoft Azure ☁️", "AWS 📦",
  "n8n Automation 🔗", "Deloitte Analytics 📊", "J.P. Morgan 💹", "BCG GenAI 💡",
  "Cisco Python 🐍", "SAP Tech 🏢", "Accenture Analytics 📈",
];

export function Certifications() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section id="certifications" className="py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          label="CERTIFICATIONS & CREDENTIALS"
          heading={<>63+ Industry<br />Credentials</>}
          sub="Continuously validated expertise across AI, cloud, security, data science, and engineering."
        />
      </div>

      {/* Animated ticker */}
      <div
        className="overflow-hidden py-5 border-y border-white/[0.06] mb-16"
        style={{ maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)" }}
        aria-hidden
      >
        <div className="animate-ticker flex gap-12 whitespace-nowrap w-max">
          {doubled.map((item, i) => (
            <span key={i} className="text-sm font-semibold text-[rgba(245,245,247,0.5)] tracking-wide">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Featured certs grid */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {FEATURED_CERTS.map((cert, i) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: [0.32, 0.72, 0, 1] }}
              whileHover={{ y: -4 }}
              className="relative glass border border-white/[0.08] rounded-2xl p-4 flex flex-col gap-3
                hover:border-white/[0.15] transition-all duration-300"
            >
              {/* Ribbon */}
              <span className={`absolute top-3 right-3 text-[9px] font-bold px-2 py-0.5 rounded-full border tracking-wide ${cert.ribbonClass}`}>
                {cert.ribbon}
              </span>

              {/* Logo */}
              <span className={`text-[10px] font-black tracking-[0.12em] px-2.5 py-1 rounded-full border self-start ${cert.logoClass}`}>
                {cert.logo}
              </span>

              {/* Name & issuer */}
              <div>
                <h3 className="text-sm font-bold text-[#F5F5F7] leading-snug pr-12">
                  {cert.name}
                </h3>
                <p className="text-xs text-[rgba(245,245,247,0.5)] mt-1">{cert.issuer} · {cert.date}</p>
                {cert.credId && cert.credId.length > 10 && (
                  <p className="text-[9px] font-mono text-[rgba(245,245,247,0.3)] mt-0.5 truncate">
                    ID: {cert.credId}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Total badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex justify-center"
        >
          <div className="glass border border-white/[0.1] rounded-full px-6 py-3 text-sm text-[rgba(245,245,247,0.6)]">
            Showing 12 of <span className="text-[#F5F5F7] font-semibold gradient-text">63+ credentials</span> — including Oracle, Anthropic, Google, Hugging Face, ISC², and more.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
