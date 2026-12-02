import type { CSSProperties } from "react";
import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { Exhibit } from "@/components/exhibition/Exhibit";
import { engineeringNotes, projects, roadVisionResults } from "@/data/exhibition";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const path = "/projects/" + slug + "/";
  return { title: project.title, description: project.summary, alternates: { canonical: path }, openGraph: { title: project.title, description: project.summary, url: path, images: ["/images/" + slug + ".jpg"] } };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const notes = engineeringNotes[slug];
  const next = projects[(index + 1) % projects.length];

  return <main className="section shell case-shell" style={{ "--case-accent": project.accent } as CSSProperties}>
    <a className="text-link" href="/#work">All projects</a>
    <header className="case-heading">
      <p className="eyebrow">{project.field}</p>
      <h1 className="case-title">{project.title}</h1>
      <p>{project.summary}</p>
    </header>
    <Exhibit project={project} aboveFold />
    <div className="case-body item-grid">
      <article className="surface"><h2>Problem</h2><p>{project.problem}</p></article>
      <article className="surface"><h2>Engineering approach</h2><p>{project.solution}</p></article>
      <article className="surface"><h2>Technology</h2><ul className="tags">{project.stack.map((tool) => <li key={tool}>{tool}</li>)}</ul></article>
    </div>
    {notes?.length > 0 && <section className="case-notes">
      <h2>Engineering decisions</h2>
      <div className="item-grid">{notes.map(([title, detail]) => <details className="surface" key={title}>
        <summary>{title}</summary><p>{detail}</p>
      </details>)}</div>
    </section>}
    {slug === "roadvision" && <section className="surface result-chart">
      <h2>RoadVision evaluation</h2><p>YOLOv11 mAP@50 reported in the public repository.</p>
      <div className="result-bars">{roadVisionResults.map(({ dataset, task, result }) => <article key={dataset}>
        <header><h3>{dataset}</h3><strong>{result.toFixed(2)}</strong></header>
        <meter min={0} max={1} value={result} aria-label={dataset + " mAP at 50"}>{result}</meter>
        <p>{task} · Intersection-over-union threshold of 0.50</p>
      </article>)}</div>
    </section>}
    <div className="hero-actions">
      {project.repository && <a className="button" href={project.repository}>Public repository</a>}
      {slug === "roadvision" && <a className="button" href="/#research">Transportation research preprint</a>}
      <a className="button" href={"/projects/" + next.slug + "/"}>Next project · {next.title}</a>
    </div>
  </main>;
}
