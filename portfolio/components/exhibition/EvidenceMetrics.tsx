import type { ReactNode } from "react";
import { handshakeReferenceNrmse, regressionNetResults } from "@/data/evidence";
import { links, projects, roadVisionResults } from "@/data/exhibition";

const roadVisionRepository = projects.find(({ slug }) => slug === "roadvision")?.repository;
const caseSlugs = ["regressionnet", "roadvision", "handshake-eval"] as const;
type CaseSlug = (typeof caseSlugs)[number];

function EvidencePanel({ title, series, standalone, children }: {
  title: string;
  series: CaseSlug;
  standalone: boolean;
  children: ReactNode;
}) {
  const Heading = standalone ? "h2" : "h3";

  return (
    <article className="evidence-panel" data-series={series}>
      <Heading className="evidence-title">{title}</Heading>
      {children}
    </article>
  );
}

function RegressionNetEvidence({ standalone }: { standalone: boolean }) {
  const { baselineRate, finalRate, passingTests, detectedRegressions, totalRegressions } = regressionNetResults;

  return (
    <EvidencePanel title="RegressionNet" series="regressionnet" standalone={standalone}>
      <p className="evidence-context">micro1 Frontier Engineering Challenge 2026</p>
      <figure className="evidence-comparison">
        <figcaption>Pooled regression detection rate</figcaption>
        {[["Baseline", baselineRate], ["Final", finalRate]].map(([label, value]) => (
          <div className="evidence-reading" key={label}>
            <div>
              <span>{label}</span>
              <strong>{value}%</strong>
            </div>
            <meter min={0} max={100} value={Number(value)} aria-label={label + " pooled regression detection rate"} />
          </div>
        ))}
      </figure>
      <dl className="evidence-counts">
        <div>
          <dt>Passing tests</dt>
          <dd>{passingTests}</dd>
        </div>
        <div>
          <dt>Regression cases detected</dt>
          <dd>{detectedRegressions}/{totalRegressions}</dd>
        </div>
      </dl>
      <p className="evidence-source">Challenge result reported on <a className="text-link" href={links.linkedin}>LinkedIn</a></p>
    </EvidencePanel>
  );
}

function HandshakeEvidence({ standalone }: { standalone: boolean }) {
  const [coefficient, exponent] = handshakeReferenceNrmse.toExponential().split("e");

  return (
    <EvidencePanel title="Handshake reference validation" series="handshake-eval" standalone={standalone}>
      <dl className="evidence-counts evidence-counts-single">
        <div>
          <dt>Normalized root mean squared error (NRMSE)</dt>
          <dd>
            <span aria-hidden="true">≈ {coefficient} × 10<sup>{exponent.replace("-", "−")}</sup></span>
            <span className="sr-only">Approximately {coefficient} times ten to the power of {exponent}</span>
          </dd>
        </div>
      </dl>
      <p className="evidence-source">Reference validation result reported on <a className="text-link" href={links.linkedin}>LinkedIn</a></p>
    </EvidencePanel>
  );
}

function RoadVisionEvidence({ standalone }: { standalone: boolean }) {
  return (
    <EvidencePanel title="RoadVision evaluation" series="roadvision" standalone={standalone}>
      <p className="evidence-context">YOLOv11 mAP@50 by dataset</p>
      <div className="evidence-datasets">
        {roadVisionResults.map(({ dataset, task, result }) => (
          <div key={dataset} className="evidence-reading">
            <div>
              <span>{dataset}<small>{task}</small></span>
              <strong>{result.toFixed(2)}</strong>
            </div>
            <meter min={0} max={1} value={result} aria-label={dataset + " mAP at 50"} />
          </div>
        ))}
      </div>
      <p className="evidence-source">
        Reported in the {roadVisionRepository ? <a className="text-link" href={roadVisionRepository}>public repository</a> : "public repository"}
      </p>
    </EvidencePanel>
  );
}

export function EvidenceMetrics({ slug }: { slug?: string }) {
  if (slug !== undefined && !caseSlugs.some((caseSlug) => caseSlug === slug)) return null;
  const standalone = slug !== undefined;

  return (
    <div className="evidence-grid" data-layout={standalone ? "case-study" : "overview"}>
      {(!standalone || slug === "regressionnet") && <RegressionNetEvidence standalone={standalone} />}
      {(!standalone || slug === "roadvision") && <RoadVisionEvidence standalone={standalone} />}
      {(!standalone || slug === "handshake-eval") && <HandshakeEvidence standalone={standalone} />}
    </div>
  );
}
