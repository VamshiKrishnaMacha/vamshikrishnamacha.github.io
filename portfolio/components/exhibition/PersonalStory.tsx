import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { EventPhoto, HeroDepth } from "./Interactions";
import { events, links } from "@/data/exhibition";

export function PersonalIntroduction() {
  return <HeroDepth>
    <div className="hero-grid shell">
      <div className="hero-copy">
        <h1 id="intro-title">Vamshi Krishna <span>Macha</span></h1>
        <p className="hero-role">AI Evaluation Specialist · Responsible AI</p>
        <p className="hero-specialty">LLM evaluation · Agentic systems · Computer vision</p>
        <p className="hero-statement">I build AI systems that can earn trust.</p>
        <p className="hero-description">I design, test, and refine intelligent systems, from autonomous reasoning to computer vision in the field.</p>
        <div className="hero-actions">
          <a className="button primary" href="#work">Explore my work</a>
          <a className="button hero-outline" href="#experience">View experience</a>
          <a className="text-link" href="#research">View research</a>
        </div>
        <div className="hero-social">
          <a href={links.github}>GitHub</a>
          <a href={links.linkedin}>LinkedIn</a>
          <a href="#contact">Let’s connect <ArrowUpRight size={15} /></a>
        </div>
      </div>
      <figure className="portrait">
        <picture>
          <source media="(max-width: 600px)" type="image/webp" srcSet="/images/optimized/portrait-small.webp" />
          <source type="image/webp" srcSet="/images/optimized/portrait.webp" />
          <Image src="/images/profile.png" alt="Portrait of Vamshi Krishna Macha" width={800} height={800}
            sizes="(max-width: 740px) 100vw, 50vw" fetchPriority="high" loading="eager" />
        </picture>
      </figure>
    </div>
    <a href="#philosophy" className="hero-scroll" aria-label="Scroll to professional philosophy"><ArrowDown size={18} /></a>
  </HeroDepth>;
}

export function StageStory() {
  return <section id="philosophy" className="stage-story" aria-labelledby="philosophy-title">
    <figure className="stage-photograph">
      <Image src="/images/speaking.jpg" alt="Vamshi Krishna Macha at the Google for Developers podium at DevFest Hyderabad"
        width={800} height={1066} sizes="(max-width: 740px) 100vw, 67vw" />
      <figcaption>Google DevFest Hyderabad</figcaption>
    </figure>
    <div className="stage-story-inner shell">
      <header className="stage-story-copy">
        <p className="eyebrow">Research &amp; engineering</p>
        <h2 id="philosophy-title">Beyond the Code.<br /><em>Building What’s Next.</em></h2>
        <p>AI engineering keeps me learning. I like taking a research idea into a working system, finding where it breaks, and using what I learn to design a better experiment.</p>
      </header>
    </div>
  </section>;
}

export function CommunityStory() {
  return <section id="community" className="community-story section" aria-labelledby="community-title">
    <div className="shell">
      {events.map((event) => <article className="community-spread" key={event.title}>
        <header className="community-copy">
          <p className="eyebrow">Professional community</p>
          <h2 id="community-title">Connecting Minds.<br /><em>Building the Future.</em></h2>
          <div className="community-event">
            <h3>{event.title}</h3>
            <p>{event.date} · {event.role}</p>
          </div>
          <p>{event.overview} I met <strong>Vasundhara Shukla, Developer Advocate at Neo4j</strong>, while networking at the event.</p>
          <a className="text-link" href={links.devfest}>DevFest profile <ArrowUpRight size={16} /></a>
        </header>
        <EventPhoto src={event.image} thumbnail={event.thumbnail} alt={event.alt} caption={event.caption} />
      </article>)}
    </div>
  </section>;
}
