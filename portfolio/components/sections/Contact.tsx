"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Mail, Phone, Send, CheckCircle, AlertCircle } from "lucide-react";

const GithubSVG = ({ size = 16, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);
const LinkedInSVG = ({ size = 16, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus("loading");

    try {
      // Replace with your Formspree or EmailJS endpoint
      const res = await fetch("https://formspree.io/f/your-form-id", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("Failed");
      }
    } catch {
      // Fallback: open mailto
      const mailto = `mailto:vamshikrishnamacha1358@gmail.com?subject=${encodeURIComponent(
        form.subject || "Portfolio Inquiry"
      )}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
      window.location.href = mailto;
      setStatus("error");
    }

    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <section id="contact" className="py-32 px-6 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[100px]
          bg-[radial-gradient(circle,rgba(41,151,255,0.12)_0%,transparent_70%)]" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full blur-[80px]
          bg-[radial-gradient(circle,rgba(191,90,242,0.1)_0%,transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          label="CONTACT & DIRECT HIRE"
          heading={<>Let&apos;s Build<br />Something Intelligent</>}
          sub="Open to AI engineering contracts, consulting engagements, full-time roles, and research collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* Left: Info + Direct Hire CTA */}
          <div className="flex flex-col gap-5">
            {/* Direct hire glass card */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
              className="glass border border-[rgba(41,151,255,0.25)] rounded-2xl p-6
                bg-[rgba(41,151,255,0.05)] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-[60px]
                bg-[rgba(41,151,255,0.2)] pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-[#30D158] animate-pulse-dot" />
                  <span className="text-xs font-semibold text-[#30D158] uppercase tracking-[0.1em]">
                    Available Now
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#F5F5F7] tracking-tight mb-2">
                  Open to Direct Consulting &amp; Contract Projects
                </h3>
                <p className="text-sm text-[rgba(245,245,247,0.6)] leading-relaxed mb-5">
                  Specializing in <strong className="text-[#F5F5F7]">Agentic AI</strong>,{" "}
                  <strong className="text-[#F5F5F7]">RAG Systems</strong>,{" "}
                  <strong className="text-[#F5F5F7]">Computer Vision</strong>, and{" "}
                  <strong className="text-[#F5F5F7]">LLMOps</strong> — from architecture
                  through production deployment.
                </p>
                <div className="flex gap-3 flex-wrap">
                  <a
                    href="mailto:vamshikrishnamacha1358@gmail.com"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2997FF] text-white
                      text-sm font-semibold hover:bg-[#2997FF]/90 hover:scale-[1.03]
                      transition-all duration-150"
                  >
                    <Mail size={15} /> Email Me
                  </a>
                  <a
                    href="https://linkedin.com/in/vamshi-krishna-macha-56b9181b4"
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl
                      glass border border-white/[0.15] text-[rgba(245,245,247,0.8)] text-sm font-semibold
                      hover:border-white/[0.3] hover:text-white hover:scale-[1.03]
                      transition-all duration-150"
                  >
                    <LinkedInSVG size={15} /> LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Contact links */}
            {[
              {
                icon: <Mail size={20} className="text-[#2997FF]" />,
                label: "Email",
                value: "vamshikrishnamacha1358@gmail.com",
                href: "mailto:vamshikrishnamacha1358@gmail.com",
              },
              {
                icon: <Phone size={20} className="text-[#30D158]" />,
                label: "Phone",
                value: "+91 79936 10145",
                href: "tel:+917993610145",
              },
              {
                icon: <LinkedInSVG size={20} className="text-[#0A66C2]" />,
                label: "LinkedIn",
                value: "vamshi-krishna-macha",
                href: "https://linkedin.com/in/vamshi-krishna-macha-56b9181b4",
              },
              {
                icon: <GithubSVG size={20} className="text-[rgba(245,245,247,0.7)]" />,
                label: "GitHub",
                value: "VamshiKrishnaMacha",
                href: "https://github.com/VamshiKrishnaMacha",
              },
            ].map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.07, ease: [0.32, 0.72, 0, 1] }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-4 glass border border-white/[0.08] rounded-xl
                  hover:border-white/[0.16] transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl glass border border-white/[0.1] flex items-center justify-center shrink-0">
                  {link.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold text-[rgba(245,245,247,0.4)] uppercase tracking-[0.08em]">
                    {link.label}
                  </div>
                  <div className="text-sm font-medium text-[rgba(245,245,247,0.8)] group-hover:text-[#F5F5F7] transition-colors truncate">
                    {link.value}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
            className="glass border border-white/[0.08] rounded-2xl p-6 md:p-8"
          >
            <h3 className="text-xl font-bold text-[#F5F5F7] tracking-tight mb-1">
              Send a Message
            </h3>
            <p className="text-sm text-[rgba(245,245,247,0.5)] mb-6">
              Response within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="text-xs font-semibold text-[rgba(245,245,247,0.55)]">
                    Name <span className="text-[#FF375F]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08]
                      text-[#F5F5F7] text-sm placeholder:text-[rgba(245,245,247,0.25)]
                      focus:outline-none focus:border-[#2997FF]/60 focus:bg-[rgba(41,151,255,0.05)]
                      transition-all duration-150"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="text-xs font-semibold text-[rgba(245,245,247,0.55)]">
                    Email <span className="text-[#FF375F]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08]
                      text-[#F5F5F7] text-sm placeholder:text-[rgba(245,245,247,0.25)]
                      focus:outline-none focus:border-[#2997FF]/60 focus:bg-[rgba(41,151,255,0.05)]
                      transition-all duration-150"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-subject" className="text-xs font-semibold text-[rgba(245,245,247,0.55)]">
                  Inquiry Type
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08]
                    text-[rgba(245,245,247,0.8)] text-sm
                    focus:outline-none focus:border-[#2997FF]/60 focus:bg-[rgba(41,151,255,0.05)]
                    transition-all duration-150 appearance-none"
                >
                  <option value="" className="bg-[#0a0a0a]">Select inquiry type...</option>
                  <option value="Contract / Consulting" className="bg-[#0a0a0a]">Contract / Consulting</option>
                  <option value="Full-time Role" className="bg-[#0a0a0a]">Full-time Role</option>
                  <option value="Research Collaboration" className="bg-[#0a0a0a]">Research Collaboration</option>
                  <option value="Project Partnership" className="bg-[#0a0a0a]">Project Partnership</option>
                  <option value="General Inquiry" className="bg-[#0a0a0a]">General Inquiry</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className="text-xs font-semibold text-[rgba(245,245,247,0.55)]">
                  Message <span className="text-[#FF375F]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, role, or opportunity..."
                  className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08]
                    text-[#F5F5F7] text-sm placeholder:text-[rgba(245,245,247,0.25)]
                    focus:outline-none focus:border-[#2997FF]/60 focus:bg-[rgba(41,151,255,0.05)]
                    transition-all duration-150 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl
                  bg-[#F5F5F7] text-black text-sm font-bold
                  hover:scale-[1.02] active:scale-[0.98]
                  disabled:opacity-50 disabled:cursor-not-allowed
                  transition-all duration-150"
              >
                {status === "loading" ? (
                  <span>Sending…</span>
                ) : status === "success" ? (
                  <><CheckCircle size={16} className="text-[#30D158]" /> Message Sent!</>
                ) : status === "error" ? (
                  <><AlertCircle size={16} className="text-[#FF9F0A]" /> Opening mail client…</>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
