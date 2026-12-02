"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, GitBranch, Layers3, Workflow } from "lucide-react";
import type { Project } from "@/data/exhibition";
import { Exhibit } from "./Exhibit";

const labMarks = {
  "handshake-eval": GitBranch,
  regressionnet: Workflow,
  "rag-chatbot": Layers3,
};

export function ProjectLab({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const project = projects[index];

  return <section className="project-lab" aria-labelledby="lab-title">
    <div className="lab-header">
      <h3 id="lab-title">Applied AI systems</h3>
      <p>Trace how agents are evaluated, regressions are caught, and documents become grounded answers.</p>
    </div>
    <div className="lab-choices" role="group" aria-label="Choose an AI exhibit">
      {projects.map((item, position) => {
        const Mark = labMarks[item.slug as keyof typeof labMarks] ?? Workflow;
        return <div key={item.slug} className="lab-choice" style={{ "--lab-color": item.accent } as CSSProperties} data-active={position === index}>
          <button type="button" aria-pressed={position === index} onClick={() => setIndex(position)}>
            <Mark size={21} aria-hidden="true" /><span>{item.title}</span>
          </button>
          <a href={"/projects/" + item.slug + "/"} aria-label={item.title + " case study"} title={"Read " + item.title + " case study"}><ArrowUpRight size={19} /></a>
        </div>;
      })}
    </div>
    <header className="lab-current"><div><h4>{project.title}</h4><p>{project.summary}</p></div><ul className="tech-strip">{project.stack.slice(0, 4).map((tool) => <li key={tool}>{tool}</li>)}</ul></header>
    <Exhibit key={project.slug} project={project} />
  </section>;
}
