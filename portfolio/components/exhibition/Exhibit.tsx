"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Box, ChevronLeft, ChevronRight, Crosshair, ScanLine, X } from "lucide-react";
import { Component, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Project } from "@/data/exhibition";

const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <p className="scene-status" role="status">Loading the 3D model…</p>,
});

type Hotspot = { id: string; label: string; detail: string; mode?: number };

const wagonHotspots: Hotspot[] = [
  { id: "camera", label: "Inspection camera", detail: "Capture frames as the wagon passes the inspection point.", mode: 0 },
  { id: "panel", label: "Body panel", detail: "Mark the candidate region on the source frame for review.", mode: 1 },
  { id: "undercarriage", label: "Wheelset & underframe", detail: "Inspect the underframe as a separate region of interest.", mode: 2 },
];

const roadHotspots: Hotspot[] = [
  { id: "bus-lane", label: "Bus Lane", detail: "Designated road space marked for buses.", mode: 1 },
  { id: "dash-line", label: "Dash Line", detail: "Broken lane-divider markings guide the driver.", mode: 1 },
  { id: "junction-box", label: "Junction Box", detail: "A hatched area identifies space to keep clear at a junction.", mode: 1 },
  { id: "left-arrow", label: "Left Arrow", detail: "A pavement arrow indicates left-turn movement.", mode: 1 },
  { id: "right-arrow", label: "Right Arrow", detail: "A pavement arrow indicates right-turn movement.", mode: 1 },
  { id: "straight-arrow", label: "Straight Arrow", detail: "A pavement arrow indicates through movement.", mode: 1 },
  { id: "straight-left-arrow", label: "Straight-Left Arrow", detail: "A combined arrow indicates through or left movement.", mode: 1 },
  { id: "diamond", label: "Diamond", detail: "A painted diamond marks a designated lane or zone.", mode: 1 },
  { id: "pedestrian-crossing", label: "Pedestrian Crossing", detail: "Transverse stripes identify a marked crossing area.", mode: 1 },
  { id: "d00", label: "D00 Longitudinal Crack", detail: "A crack that runs broadly along the direction of travel.", mode: 2 },
  { id: "d10", label: "D10 Transverse Crack", detail: "A crack that crosses the prevailing direction of travel.", mode: 2 },
  { id: "d20", label: "D20 Alligator Crack", detail: "Interconnected cracking that forms a network in the pavement.", mode: 2 },
  { id: "d40", label: "D40 Pothole", detail: "A localized depression where surface material is missing.", mode: 2 },
];

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function Exhibit({ project, aboveFold = false }: { project: Project; aboveFold?: boolean }) {
  const [step, setStep] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [angle, setAngle] = useState(0);
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const reportError = useCallback(() => setFailed(true), []);
  const wagon = project.slug === "wagon-vision";
  const road = project.slug === "roadvision";
  const hotspots = wagon ? wagonHotspots : road ? roadHotspots :
    project.stages.map(([label, detail], index): Hotspot => ({ id: String(index), label, detail, mode: index }));
  const focused = hotspots.find(({ id }) => id === (hovered ?? selected));

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(preference.matches);
    updateMotion();
    preference.addEventListener("change", updateMotion);
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    }, { rootMargin: "80px" });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      preference.removeEventListener("change", updateMotion);
    };
  }, []);

  function openScene() {
    if (!window.WebGL2RenderingContext) {
      reportError();
      return;
    }
    setEnabled(true);
  }

  function changeStep(index: number) {
    setStep(index);
    setSelected(null);
    setHovered(null);
  }

  function selectHotspot(hotspot: Hotspot) {
    setSelected((current) => current === hotspot.id ? null : hotspot.id);
    if (hotspot.mode !== undefined && (!road || step !== 3)) setStep(hotspot.mode);
  }

  const stageLabels = road ? ["Original", "Marking detection", "Damage detection", "Combined"] : project.stages.map(([label]) => label);
  const topic = focused?.label ?? stageLabels[step];
  const description = focused?.detail ?? project.stages[step][1];

  function hotspotButtons(items: Hotspot[]) {
    return <div className="inspection-targets">{items.map((item) => <button key={item.id} type="button"
      aria-pressed={selected === item.id}
      onPointerEnter={() => setHovered(item.id)} onPointerLeave={() => setHovered(null)}
      onFocus={() => setHovered(item.id)} onBlur={() => setHovered(null)}
      onClick={() => selectHotspot(item)}>{item.label}</button>)}</div>;
  }

  return <div className="exhibit" ref={container} style={{ "--exhibit-accent": project.accent } as CSSProperties}>
    <div className="exhibit-stage">
      <Image fill src={"/images/exhibits/" + project.slug + ".webp"} alt={project.field + " 3D scene preview"}
        sizes="(max-width: 740px) 100vw, 1210px" className="exhibit-poster" loading={aboveFold ? "eager" : "lazy"} />
      {enabled && !failed && <SceneBoundary onError={reportError}>
        <Scene slug={project.slug} step={step} angle={angle} accent={project.accent} hotspot={focused?.id ?? null}
          animated={visible && !reduced} onHotspot={setHovered} onError={reportError} />
      </SceneBoundary>}
      <div className="viewfinder" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="scene-hud">
        <span className="scene-label"><ScanLine size={15} /> Illustrative simulation</span>
        <span className="scene-channel"><span />{enabled && !failed ? stageLabels[step] : "Scene preview"}</span>
      </div>
      {enabled && !failed && focused && <div className="scene-focus" aria-hidden="true"><Crosshair size={15} /> {focused.label}</div>}
      {!enabled && !failed && <button className="scene-open button primary" type="button" onClick={openScene}><Box size={18} /> Launch 3D exhibit</button>}
      {failed && <p role="status" className="scene-status">3D is unavailable. The interactive walkthrough is below.</p>}
      {enabled && !failed && <div className="scene-utilities" aria-label="3D view controls">
        {wagon && <>
          <button type="button" aria-label="Rotate left" onClick={() => setAngle((value) => value - Math.PI / 5)}><ChevronLeft size={17} /></button>
          <button type="button" aria-label="Rotate right" onClick={() => setAngle((value) => value + Math.PI / 5)}><ChevronRight size={17} /></button>
        </>}
        <button type="button" aria-label="Close 3D" onClick={() => { setEnabled(false); setHovered(null); }}><X size={17} /></button>
      </div>}
    </div>
    <div className="exhibit-console">
      <div className="step-buttons" role="group" aria-label="Exhibit stages">
        {stageLabels.map((label, index) => <button key={label} type="button" aria-pressed={step === index}
          onPointerEnter={wagon || road ? undefined : () => setHovered(String(index))}
          onPointerLeave={wagon || road ? undefined : () => setHovered(null)}
          onFocus={wagon || road ? undefined : () => setHovered(String(index))}
          onBlur={wagon || road ? undefined : () => setHovered(null)}
          onClick={() => changeStep(index)}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{label}</button>)}
      </div>
      <div className="exhibit-readout" aria-live="polite"><Crosshair size={19} aria-hidden="true" /><p><strong>{topic}</strong> {description}</p></div>
      {wagon && hotspotButtons(hotspots)}
      {road && <div className="road-classes">
        <details open={step === 1 || step === 3 || undefined}>
          <summary>Road marking classes</summary>{hotspotButtons(hotspots.filter(({ mode }) => mode === 1))}
        </details>
        <details open={step === 2 || step === 3 || undefined}>
          <summary>Pavement damage classes</summary>{hotspotButtons(hotspots.filter(({ mode }) => mode === 2))}
        </details>
      </div>}
    </div>
    <details className="text-walkthrough"><summary>Read the full walkthrough</summary><ol>{project.stages.map(([label, detail]) => <li key={label}><strong>{label}.</strong> {detail}</li>)}</ol></details>
  </div>;
}
