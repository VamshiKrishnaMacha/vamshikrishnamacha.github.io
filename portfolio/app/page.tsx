/**
 * app/page.tsx — Main Portfolio Page
 * ===================================
 * Agent 2 (Architect): Server component shell — imports client section components.
 * Sections ordered by recruiter conversion priority (Agent 3):
 *   Hero → Projects → Experience → Awards → Education → Certs → Social Impact → Contact
 */

import { Navigation }    from "@/components/Navigation";
import { Hero }          from "@/components/sections/Hero";
import { Projects }      from "@/components/sections/Projects";
import { Experience }    from "@/components/sections/Experience";
import { Awards }        from "@/components/sections/Awards";
import { Education }     from "@/components/sections/Education";
import { Certifications} from "@/components/sections/Certifications";
import { SocialImpact }  from "@/components/sections/SocialImpact";
import { Contact }       from "@/components/sections/Contact";

export default function Page() {
  return (
    <>
      <Navigation />

      <main>
        {/* 1. Hero — First impression, typing cycle, stats, availability CTA */}
        <Hero />

        {/* 2. Projects — Flagship work at national/international scale */}
        <Projects />

        {/* 3. Experience — Professional work history, quantified results */}
        <Experience />

        {/* 4. Awards — Government grant, NSO Gold, Global Trainee */}
        <Awards />

        {/* 5. Education — WorldQuant fellowship, SUNY, UMD, Parul, Ureka France */}
        <Education />

        {/* 6. Certifications — 63+ credentials with animated ticker */}
        <Certifications />

        {/* 7. Social Impact — Child nutrition, campus mentorship, AgriTech */}
        <SocialImpact />

        {/* 8. Contact — Direct hire card + form */}
        <Contact />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-12 px-6 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-lg font-bold tracking-tight">
              <span className="gradient-text">&lt;</span>
              <span className="text-[#F5F5F7]">VKM</span>
              <span className="gradient-text">/&gt;</span>
            </span>
          </div>
          <p className="text-xs text-[rgba(245,245,247,0.35)] text-center">
            © 2026 Vamshi Krishna Macha · AI Engineer &amp; Architect · Hyderabad, India
          </p>
          <div className="flex gap-4 text-xs">
            <a
              href="https://linkedin.com/in/vamshi-krishna-macha-56b9181b4"
              target="_blank" rel="noopener noreferrer"
              className="text-[rgba(245,245,247,0.4)] hover:text-[#F5F5F7] transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-[rgba(245,245,247,0.2)]">·</span>
            <a
              href="https://github.com/VamshiKrishnaMacha"
              target="_blank" rel="noopener noreferrer"
              className="text-[rgba(245,245,247,0.4)] hover:text-[#F5F5F7] transition-colors"
            >
              GitHub
            </a>
            <span className="text-[rgba(245,245,247,0.2)]">·</span>
            <a
              href="mailto:vamshikrishnamacha1358@gmail.com"
              className="text-[rgba(245,245,247,0.4)] hover:text-[#F5F5F7] transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
