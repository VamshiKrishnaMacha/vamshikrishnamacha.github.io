import { ArrowUpRight } from "lucide-react";
import { FilterList, HeaderTools } from "@/components/exhibition/Interactions";
import { Exhibit } from "@/components/exhibition/Exhibit";
import { ProjectLab } from "@/components/exhibition/ProjectLab";
import { ProjectMotif } from "@/components/exhibition/ProjectMotif";
import { CommunityStory, PersonalIntroduction, StageStory } from "@/components/exhibition/PersonalStory";
import { additionalWork, credentials, education, experience, links, projects, research, roadVisionResults, skills } from "@/data/exhibition";

const navigation = [["Work", "#work"], ["Experience", "#experience"], ["Research", "#research"], ["Contact", "#contact"]];

export default function Page() {
  const [wagon, road, ...labProjects] = projects;
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#top" aria-label="Vamshi Krishna Macha, home">VKM<span>.</span></a>
        <nav aria-label="Main navigation">{navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
        <HeaderTools />
      </div>
    </header>
    <main id="main">
      <PersonalIntroduction />
      <StageStory />
      <CommunityStory />

      <section id="work" className="section shell selected-work">
        <header className="section-intro"><p className="eyebrow">Selected work</p><h2>Intelligence in Action.</h2><p>Explore how I’ve approached vision pipelines, agent evaluation, software verification and document intelligence.</p></header>
        <article className="flagship rail-feature">
          <div className="flagship-heading"><div><p className="eyebrow">{wagon.field}</p><h3>{wagon.title} Vision</h3><p>{wagon.summary}</p></div><a className="button" href="/projects/wagon-vision/">Read case study <ArrowUpRight size={16} /></a></div>
          <Exhibit project={wagon} />
          <ul className="tech-strip">{wagon.stack.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </article>
        <article className="flagship road-feature">
          <div className="flagship-heading"><div><p className="eyebrow">{road.field}</p><h3>{road.title}</h3><p>{road.summary}</p></div><a className="button" href="/projects/roadvision/">Read RoadVision case study <ArrowUpRight size={16} /></a></div>
          <div className="road-results" aria-label="Repository-reported YOLOv11 mAP at 50">
            {roadVisionResults.map(({ dataset, task, result }) => <div key={dataset}><strong>{result.toFixed(2)}</strong><p>{dataset} · {task}<small>YOLOv11 mAP@50</small></p></div>)}
            <a className="text-link" href={road.repository}>Evaluation source <ArrowUpRight size={15} /></a>
          </div>
          <Exhibit project={road} />
        </article>
        <ProjectLab projects={labProjects} />
        <div className="additional-work">
          <h3>More engineering work</h3>
          <div className="artifact-grid">{additionalWork.map((project, index) => <details className="artifact" key={project.slug}>
            <summary><ProjectMotif index={index} /><span><small>{project.discipline}</small>{project.title}</span></summary>
            {project.stages.length > 0 && <ol className="mini-pipeline">{project.stages.map((stage) => <li key={stage}>{stage}</li>)}</ol>}
            <a className="text-link" href={links.github + "/" + project.slug}>View repository</a>
          </details>)}</div>
        </div>
      </section>

      <section id="impact" className="section surface-band">
        <div className="shell"><header className="section-intro"><p className="eyebrow">Evaluation</p><h2>How I measure impact.</h2><p>The checks depend on the system and the behavior it needs to support.</p></header>
        <div className="item-grid">
          {[
            ["Agent evaluation", "Pass@K", "Measures whether a correct candidate appears within a defined sample of attempts."],
            ["Numerical validation", "NRMSE", "Compares model output with a reference after applying a specified normalization."],
            ["Object detection", "mAP@50", "Summarizes detection precision across classes at a fixed intersection-over-union threshold."],
            ["Test effectiveness", "Regression detection", "Compares which known regressions a test suite detects under a defined evaluation protocol."],
          ].map(([label, title, description]) => <details className="surface" key={title}><p className="eyebrow">{label}</p><summary>{title}</summary><p>{description}</p></details>)}
        </div></div>
      </section>

      <section id="experience" className="section shell editorial">
        <header className="section-intro"><p className="eyebrow">Career timeline</p><h2>Experience.</h2></header>
        <div className="timeline">
          {experience.map(({ org, roles }) => <article key={org}>
            <h3>{org}</h3>{roles.map(([title, dates, type, description]) => <div className="role" key={title}>
              <p className="eyebrow">{type} · {dates}</p><h4>{title}</h4><p>{description}</p>
            </div>)}
          </article>)}
        </div>
      </section>

      <section id="skills" className="section surface-band"><div className="shell">
        <header className="section-intro"><p className="eyebrow">Technical expertise</p><h2>Tools and disciplines.</h2></header><FilterList items={skills} kind="skills" />
      </div></section>

      <section id="education" className="section shell editorial">
        <header className="section-intro"><p className="eyebrow">Academic journey</p><h2>Education.</h2></header>
        <div className="timeline">{education.map(([school, program, dates, status]) => <article key={program}>
          <p className="eyebrow">{dates}{status ? " · " + status : ""}</p><h3>{school}</h3><p>{program}</p>
        </article>)}</div>
      </section>

      <section id="credentials" className="section shell">
        <header className="section-intro"><p className="eyebrow">Professional development</p><h2>Certifications.</h2></header>
        <FilterList items={credentials} kind="credentials" />
      </section>

      <section id="research" className="section surface-band"><div className="shell editorial">
        <header className="section-intro"><p className="eyebrow">Published work</p><h2>Research.</h2></header>
        <div className="stack">
          {research.map((item) => <article className="surface research-card" key={item.title}>
            <p className="eyebrow">{item.type}</p><h3>{item.title}</h3><p>{item.overview}</p>
            {item.project && <a className="text-link" href={item.project}>Explore RoadVision AI <ArrowUpRight size={16} /></a>}
          </article>)}
        </div>
      </div></section>

      <section id="recognition" className="section shell">
        <header className="section-intro"><p className="eyebrow">Recognition</p><h2>Awards &amp; achievements.</h2></header>
        <div className="recognition-row">
          {["i-Hub Gujarat Innovation Grant", "National Science Olympiad Gold Medal", "Global Trainee – Finance Honoree"].map((award) => <article className="surface" key={award}><h3>{award}</h3></article>)}
        </div>
      </section>

      <section id="contact" className="section shell contact">
        <p className="eyebrow">Contact</p><h2>Let’s Engineer<br />What’s Next.</h2>
        <div className="hero-actions"><a className="button primary" href={links.email}>Send an email</a><a className="button" href={links.linkedin}>LinkedIn</a><a className="button" href={links.github}>GitHub</a><a className="button" href={links.devfest}>DevFest</a></div>
      </section>
    </main>
    <footer className="shell site-footer"><span>Vamshi Krishna Macha</span><a href="#top">Back to top</a></footer>
  </>;
}
