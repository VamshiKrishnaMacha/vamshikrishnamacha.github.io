"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useEffect } from "react";
import ComputeScene from "./ComputeScene";
import RoadScene from "./RoadScene";
import WagonScene from "./WagonScene";

function ContextEvents({ onError }: { onError: () => void }) {
  const { gl } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onError);
    return () => canvas.removeEventListener("webglcontextlost", onError);
  }, [gl, onError]);
  return null;
}

type Props = {
  slug: string;
  step: number;
  angle: number;
  accent: string;
  animated: boolean;
  hotspot: string | null;
  onHotspot: (id: string | null) => void;
  onError: () => void;
};

export default function Scene({ slug, step, angle, accent, animated, hotspot, onHotspot, onError }: Props) {
  const interaction = { step, animated, hotspot, onHotspot };
  return <div className="canvas-layer" aria-hidden="true">
    <Canvas camera={{ position: [6, 4, 8], fov: 43, far: 180 }}
      dpr={[1, 1.5]} frameloop={animated ? "always" : "demand"}
      gl={{ antialias: true, powerPreference: "default" }}
      fallback={<p className="scene-status">WebGL is unavailable. The illustrated walkthrough is below.</p>}>
      {slug === "wagon-vision" ? <WagonScene {...interaction} angle={angle} /> :
        slug === "roadvision" ? <RoadScene {...interaction} /> :
        <ComputeScene {...interaction} slug={slug} accent={accent} />}
      <ContextEvents onError={onError} />
    </Canvas>
  </div>;
}
