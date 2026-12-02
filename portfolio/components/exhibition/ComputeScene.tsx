"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import {
  CanvasTexture, CatmullRomCurve3, DoubleSide, MathUtils, SRGBColorSpace,
  Vector3, type Group, type PerspectiveCamera,
} from "three";

type Point = [number, number, number];
type Route = { points: Point[]; stage: number; accent?: string };
type ComputeProps = {
  slug: string;
  step: number;
  animated: boolean;
  accent: string;
  hotspot: string | null;
  onHotspot?: (id: string | null) => void;
};

function Block({ at, size, color, glow = 0 }: { at: Point; size: Point; color: string; glow?: number }) {
  return <mesh position={at}>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} roughness={.36} metalness={.53} emissive={color} emissiveIntensity={glow} />
  </mesh>;
}

function Disk({ at, radius, height, color, glow = 0 }: { at: Point; radius: number; height: number; color: string; glow?: number }) {
  return <mesh position={at}>
    <cylinderGeometry args={[radius, radius, height, 32]} />
    <meshStandardMaterial color={color} roughness={.32} metalness={.64} emissive={color} emissiveIntensity={glow} />
  </mesh>;
}

function Halo({ at, radius, color, opacity = .72 }: { at: Point; radius: number; color: string; opacity?: number }) {
  return <mesh position={at} rotation-x={-Math.PI / 2}>
    <torusGeometry args={[radius, .012, 5, 50]} /><meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} />
  </mesh>;
}

function Plate({ at, size, color, opacity }: { at: Point; size: [number, number]; color: string; opacity: number }) {
  return <mesh position={at}>
    <planeGeometry args={size} /><meshBasicMaterial color={color} transparent opacity={opacity} side={DoubleSide} depthWrite={false} toneMapped={false} />
  </mesh>;
}

function texture(label: string, detail: string, tint: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#08101ae8";
  ctx.fillRect(2, 2, 508, 124);
  ctx.strokeStyle = tint + "96";
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, 508, 124);
  ctx.fillStyle = tint;
  ctx.fillRect(2, 2, 8, 124);
  ctx.fillStyle = "#edf5ff";
  ctx.font = "700 49px monospace";
  ctx.fillText(label, 31, 55, 448);
  ctx.fillStyle = tint;
  ctx.font = "600 30px monospace";
  ctx.fillText(detail, 33, 101, 445);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  return map;
}

function Label({ at, title, detail, tint, width = 1.68 }: { at: Point; title: string; detail: string; tint: string; width?: number }) {
  const map = useMemo(() => texture(title, detail, tint), [title, detail, tint]);
  useEffect(() => () => map?.dispose(), [map]);
  if (!map) return null;
  return <sprite position={at} scale={[width, width / 4, 1]}>
    <spriteMaterial map={map} transparent depthWrite={false} toneMapped={false} />
  </sprite>;
}

function Console({ title, rows, tint, variant = "lines" }: {
  title: string; rows: readonly string[]; tint: string; variant?: "lines" | "chart" | "chat";
}) {
  const map = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 480;
    canvas.height = 300;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const shade = ctx.createLinearGradient(0, 0, 480, 300);
    shade.addColorStop(0, "#13253a");
    shade.addColorStop(1, "#050911");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, 480, 300);
    ctx.strokeStyle = tint + "bd";
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, 476, 296);
    ctx.fillStyle = tint;
    ctx.fillRect(3, 3, 474, 8);
    ctx.font = "700 31px monospace";
    ctx.fillText(title, 27, 57, 428);
    ctx.font = "600 23px monospace";
    rows.forEach((row, index) => {
      const y = 104 + index * 39;
      if (variant === "chat") {
        ctx.fillStyle = index ? "#193244" : "#2a4059";
        ctx.fillRect(index ? 22 : 103, y - 26, index ? 403 : 340, 37);
      } else {
        ctx.fillStyle = tint;
        ctx.fillRect(28, y - 14, 7, 7);
      }
      ctx.fillStyle = "#eaf6ff";
      ctx.fillText(row, variant === "chat" && index === 0 ? 112 : 46, y, variant === "chart" ? 230 : 389);
    });
    if (variant === "chart") {
      ctx.strokeStyle = tint + "50";
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(301, 101 + i * 34);
        ctx.lineTo(433, 101 + i * 34);
        ctx.stroke();
      }
      ctx.strokeStyle = tint;
      ctx.lineWidth = 6;
      ctx.beginPath();
      [[300, 226], [330, 190], [356, 203], [383, 152], [412, 163], [436, 112]].forEach(([x, y], index) =>
        index === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
      ctx.stroke();
    }
    ctx.fillStyle = tint + "95";
    ctx.fillRect(25, 263, 425, 3);
    const result = new CanvasTexture(canvas);
    result.colorSpace = SRGBColorSpace;
    return result;
  }, [title, rows, tint, variant]);
  useEffect(() => () => map?.dispose(), [map]);
  if (!map) return null;
  return <group>
    <Block at={[0, 0, -.045]} size={[1.5, .95, .1]} color="#233549" />
    <mesh position={[0, 0, .013]}>
      <planeGeometry args={[1.43, .895]} /><meshBasicMaterial map={map} toneMapped={false} />
    </mesh>
  </group>;
}

function Stage({
  at, stage, active, tint, children, onHotspot, title, detail, lift = 1.44,
}: {
  at: Point; stage: number; active: boolean; tint: string; children: ReactNode;
  onHotspot?: ComputeProps["onHotspot"]; title: string; detail: string; lift?: number;
}) {
  const key = String(stage);
  return <group position={at}>
    <Block at={[0, .065, 0]} size={[1.48, .13, 1.22]} color="#1a2738" />
    <Block at={[0, .143, 0]} size={[1.26, .04, 1.04]} color="#40566d" />
    <Block at={[0, .08, .622]} size={[.94, .024, .017]} color={tint} glow={active ? 1.15 : .25} />
    <Halo at={[0, .012, 0]} radius={.85} color={tint} opacity={active ? .92 : .24} />
    {active && <Halo at={[0, .016, 0]} radius={.96} color={tint} opacity={.36} />}
    {children}
    <Label at={[0, lift, .26]} title={title} detail={detail} tint={active ? tint : "#8299b5"} />
    {onHotspot && <mesh
      position={[0, .78, .03]}
      onPointerOver={(event) => { event.stopPropagation(); onHotspot(key); }}
      onPointerOut={() => onHotspot(null)}
      onClick={(event) => { event.stopPropagation(); onHotspot(key); }}>
      <boxGeometry args={[1.52, 1.4, 1.18]} />
      <meshBasicMaterial transparent opacity={0} colorWrite={false} depthWrite={false} />
    </mesh>}
  </group>;
}

function Paths({ routes, animated, tint, step }: { routes: Route[]; animated: boolean; tint: string; step: number }) {
  const groups = useRef<Group>(null);
  const clock = useRef(0);
  const curves = useMemo(() => routes.map(({ points }) => new CatmullRomCurve3(points.map((point) => new Vector3(...point)), false, "catmullrom", .22)), [routes]);
  useFrame((_, delta) => {
    if (!animated || !groups.current) return;
    clock.current += Math.min(delta, .06);
    groups.current.children.forEach((group, index) => {
      group.children.forEach((packet, offset) => {
        const speed = routes[index].stage === step ? .47 : .29;
        curves[index].getPointAt((clock.current * speed + offset / 2 + index * .117) % 1, packet.position);
      });
    });
  });
  return <>
    {curves.map((curve, index) => {
      const route = routes[index];
      const color = route.accent ?? tint;
      const selected = route.stage === step;
      return <group key={index}>
        <mesh>
          <tubeGeometry args={[curve, 28, .027, 5, false]} />
          <meshStandardMaterial color="#243647" metalness={.58} roughness={.48} />
        </mesh>
        <mesh position-y={.026}>
          <tubeGeometry args={[curve, 28, .0125, 5, false]} />
          <meshBasicMaterial color={color} transparent opacity={selected ? .9 : .38} toneMapped={false} />
        </mesh>
      </group>;
    })}
    <group ref={groups}>{curves.map((curve, index) => <group key={index}>
      {[.22, .66].map((offset) => <mesh position={curve.getPointAt(offset)} key={offset}>
        <sphereGeometry args={[routes[index].stage === step ? .073 : .05, 12, 8]} />
        <meshBasicMaterial color={routes[index].accent ?? "#eef5ff"} toneMapped={false} />
      </mesh>)}
    </group>)}</group>
  </>;
}

function Server({ at, tint, shelves = 3 }: { at: Point; tint: string; shelves?: number }) {
  return <group position={at}>
    <Block at={[0, .39, 0]} size={[.76, .76, .68]} color="#152336" />
    {Array.from({ length: shelves }, (_, index) => <group key={index} position-y={.17 + index * (.56 / shelves)}>
      <Block at={[0, 0, .346]} size={[.69, .108, .028]} color="#394f68" />
      <Block at={[-.1, 0, .366]} size={[.32, .028, .011]} color="#081018" />
      {[.15, .23, .29].map((x) => <Block key={x} at={[x, 0, .369]} size={[.022, .028, .012]} color={tint} glow={.75} />)}
    </group>)}
    {[-.355, .355].map((x) => <Block key={x} at={[x, .39, .35]} size={[.058, .76, .053]} color="#57718c" />)}
  </group>;
}

const handshakePositions: Point[] = [[-3.84, 0, .42], [-1.38, 0, -1.58], [-1.32, 0, .35], [-1.15, 0, 2.12], [1.32, 0, -.47], [3.78, 0, .66]];
const regressionPositions: Point[] = [[-3.55, 0, .30], [-.86, 0, -1.12], [1.94, 0, -.88], [3.4, 0, 1.34]];
const ragPositions: Point[] = [[-4.0, 0, .45], [-1.9, 0, -.7], [.02, 0, .66], [2.04, 0, -.69], [4.04, 0, .64]];

function route(from: Point, to: Point, stage: number, vias: Point[] = [], accent?: string): Route {
  return { points: [[from[0], .06, from[2]], ...vias, [to[0], .06, to[2]]], stage, accent };
}

const handshakeRoutes = [
  route(handshakePositions[0], handshakePositions[1], 0, [[-2.53, .06, .41], [-2.31, .06, -1.57]]),
  route(handshakePositions[0], handshakePositions[2], 1),
  route(handshakePositions[0], handshakePositions[3], 1, [[-2.6, .06, .59], [-2.38, .06, 2.12]]),
  route(handshakePositions[1], handshakePositions[4], 2, [[-.1, .06, -1.58], [.31, .06, -.47]]),
  route(handshakePositions[2], handshakePositions[4], 2),
  route(handshakePositions[3], handshakePositions[4], 2, [[.43, .06, 2.12], [.82, .06, -.47]]),
  route(handshakePositions[4], handshakePositions[5], 3),
];
const regressionRoutes = [
  route(regressionPositions[0], regressionPositions[1], 0, [[-2.47, .06, .26], [-2.01, .06, -1.13]]),
  route(regressionPositions[1], regressionPositions[2], 1),
  route(regressionPositions[2], regressionPositions[3], 2, [[3.38, .06, -.89]]),
  route(regressionPositions[3], regressionPositions[0], 3, [[3.42, .06, 2.28], [.45, .06, 2.28], [-3.57, .06, 2.28]], "#e6b877"),
];
const ragRoutes = [
  route(ragPositions[0], ragPositions[1], 0),
  route(ragPositions[1], ragPositions[2], 1),
  route(ragPositions[2], ragPositions[3], 2),
  route(ragPositions[3], ragPositions[4], 3),
  route(ragPositions[4], ragPositions[1], 4, [[4.04, .06, 2.21], [1.12, .06, 2.21], [-1.9, .06, 2.21]], "#8d9dff"),
];

const scoreLines = ["Candidate runs", "Pass / fail checks", "Pass@K protocol"];
const generatorLines = ["Load test target", "Generate assertions", "Emit test suite"];
const mutationLines = ["Baseline behavior", "Injected change", "Compare outcome"];
const reviewLines = ["Inspect trace", "Confirm regression", "Send checks to repair"];
const chatLines = ["What is in the policy?", "Grounded answer", "Sources attached"];
const evaluationLines = ["Retrieved context", "Source alignment", "Response trace"];

type SetProps = { active: number; tint: string; animated: boolean; onHotspot?: ComputeProps["onHotspot"] };

function Handshake({ active, tint, animated, onHotspot }: SetProps) {
  const rotor = useRef<Group>(null);
  useFrame((_, delta) => { if (animated && rotor.current) rotor.current.rotation.y += delta * .47; });
  return <>
    <Paths routes={handshakeRoutes} animated={animated} tint={tint} step={active} />
    <Stage at={handshakePositions[0]} stage={0} active={active === 0} tint={tint} onHotspot={onHotspot} title="ORCHESTRATE" detail="Task dependency graph" lift={1.77}>
      <Disk at={[0, .235, 0]} radius={.43} height={.13} color="#33465d" />
      <group ref={rotor} position={[0, .81, 0]}>
        <mesh>
          <icosahedronGeometry args={[.47, 0]} /><meshStandardMaterial color="#7a59bd" metalness={.72} roughness={.28} emissive={tint} emissiveIntensity={.25} flatShading />
        </mesh>
        <mesh rotation-z={.58}>
          <torusGeometry args={[.52, .027, 8, 46]} /><meshBasicMaterial color={tint} toneMapped={false} />
        </mesh>
        <mesh rotation-x={.9}><torusGeometry args={[.58, .011, 5, 40]} /><meshBasicMaterial color="#8b82fe" toneMapped={false} /></mesh>
      </group>
      {[.44, .51, .59].map((radius) => <Halo key={radius} at={[0, .34 + (radius - .44) * .46, 0]} radius={radius} color={tint} opacity={.6} />)}
    </Stage>
    {["EXECUTOR A", "EXECUTOR B", "EXECUTOR C"].map((label, index) => <Stage key={label} at={handshakePositions[index + 1]} stage={1} active={active === 1} tint={tint} onHotspot={onHotspot} title={label} detail="Isolated candidate run" lift={1.29}>
      <Server at={[0, .18, 0]} tint={tint} />
      <Block at={[0, .59, -.48]} size={[.045, .025, .44]} color={tint} glow={.65} />
    </Stage>)}
    <Stage at={handshakePositions[4]} stage={2} active={active === 2} tint={tint} onHotspot={onHotspot} title="VERIFY" detail="Deterministic checks" lift={1.72}>
      {[-.39, 0, .39].map((x, index) => <group key={x} position-x={x}>
        <Block at={[0, .60 + index * .06, -.04]} size={[.25, .89 + index * .12, .58]} color="#24364c" />
        <Block at={[0, .79, .26]} size={[.123, .43, .018]} color={index === 1 ? tint : "#6fafd5"} glow={active === 2 ? .9 : .32} />
        <Block at={[0, .35, .26]} size={[.11, .043, .02]} color="#b0f2ce" glow={.72} />
      </group>)}
    </Stage>
    <Stage at={handshakePositions[5]} stage={3} active={active === 3} tint={tint} onHotspot={onHotspot} title="SCORE" detail="Aggregate evidence" lift={1.97}>
      <Block at={[0, .54, -.18]} size={[.11, .74, .2]} color="#43516b" />
      <group position={[0, 1.05, 0]} rotation-y={-.10}><Console title="EVAL REPORT" rows={scoreLines} tint={tint} variant="chart" /></group>
    </Stage>
  </>;
}

function Regression({ active, tint, animated, onHotspot }: SetProps) {
  return <>
    <Paths routes={regressionRoutes} animated={animated} tint={tint} step={active} />
    <Label at={[.14, .28, 2.29]} title="REPAIR LOOP" detail="Evidence seeds new checks" tint="#e6b877" width={2.08} />
    <Stage at={regressionPositions[0]} stage={0} active={active === 0} tint={tint} onHotspot={onHotspot} title="GENERATE" detail="Candidate assertions" lift={1.91}>
      <Block at={[0, .53, .02]} size={[.71, .71, .12]} color="#243b42" />
      <group position={[0, .94, .04]} rotation-y={.11}><Console title="TEST SOURCE" rows={generatorLines} tint={tint} /></group>
    </Stage>
    <Stage at={regressionPositions[1]} stage={1} active={active === 1} tint={tint} onHotspot={onHotspot} title="SANDBOX" detail="Isolated execution" lift={1.58}>
      <Server at={[0, .19, .01]} tint={tint} shelves={4} />
      {[-.59, .59].flatMap((x) => [-.45, .45].map((z) => <Block at={[x, .74, z]} size={[.064, 1.1, .064]} color="#7a9e9d" key={x + ":" + z} />))}
      {[-.59, .59].map((x) => <Block at={[x, 1.28, 0]} size={[.065, .065, .96]} color="#79a1a2" key={x} />)}
      {[-.43, .47].map((z) => <Block key={z} at={[0, 1.28, z]} size={[1.24, .065, .065]} color="#79a1a2" />)}
      {[-.58, .58].map((x) => <group key={x} position-x={x} rotation-y={Math.PI / 2}><Plate at={[0, .76, 0]} size={[.95, .94]} color={tint} opacity={.12} /></group>)}
    </Stage>
    <Stage at={regressionPositions[2]} stage={2} active={active === 2} tint={tint} onHotspot={onHotspot} title="MUTATE" detail="Controlled divergence" lift={1.92}>
      <Block at={[0, .52, -.14]} size={[.13, .72, .20]} color="#486162" />
      <group position={[0, .98, .01]} rotation-y={.06}><Console title="BEHAVIOR DIFF" rows={mutationLines} tint="#f4a77d" /></group>
    </Stage>
    <Stage at={regressionPositions[3]} stage={3} active={active === 3} tint={tint} onHotspot={onHotspot} title="REVIEW" detail="Trace and reproduce" lift={1.91}>
      <Block at={[0, .53, -.16]} size={[.13, .77, .20]} color="#496162" />
      <group position={[0, .99, 0]} rotation-y={-.12}><Console title="TRACE REVIEW" rows={reviewLines} tint={tint} /></group>
    </Stage>
  </>;
}

function Rag({ active, tint, animated, onHotspot }: SetProps) {
  const retrieval = useRef<Group>(null);
  useFrame((_, delta) => {
    if (!animated || !retrieval.current) return;
    retrieval.current.rotation.y += delta * .52;
    retrieval.current.rotation.x += delta * .14;
  });
  return <>
    <Paths routes={ragRoutes} animated={animated} tint={tint} step={active} />
    <Stage at={ragPositions[0]} stage={0} active={active === 0} tint={tint} onHotspot={onHotspot} title="INGEST" detail="PDF chunks + metadata" lift={1.70}>
      {[0, 1, 2].map((index) => <group key={index} position={[-.16 + index * .16, .78 + index * .11, -.25 + index * .19]} rotation-y={index * -.13}>
        <Block at={[0, 0, 0]} size={[.68, .88, .045]} color={index === 2 ? "#7eaac4" : "#2e5572"} glow={.05} />
        {[.26, .12, -.02, -.16, -.28].map((y, row) => <Block key={y} at={[-.04 - row * .017, y, .027]} size={[.45 - row * .035, .034, .014]} color={index === 2 ? "#192e42" : "#79d9fb"} glow={index === 2 ? 0 : .26} />)}
      </group>)}
    </Stage>
    <Stage at={ragPositions[1]} stage={1} active={active === 1} tint={tint} onHotspot={onHotspot} title="INDEX" detail="Chroma vector store" lift={1.70}>
      <Disk at={[0, .73, 0]} radius={.44} height={1.09} color="#20384e" />
      {[.26, .52, .78, 1.04, 1.25].map((y) => <group key={y}>
        <Disk at={[0, y, 0]} radius={.488} height={.075} color="#58758c" />
        <Halo at={[0, y - .047, 0]} radius={.474} color={tint} opacity={.83} />
      </group>)}
      {[-.24, -.14, -.04, .06, .16, .26].map((x) => <Block at={[x, .69, Math.sqrt(.456 ** 2 - x * x)]} size={[.015, .64, .014]} color={tint} glow={active === 1 ? .78 : .25} key={x} />)}
    </Stage>
    <Stage at={ragPositions[2]} stage={2} active={active === 2} tint={tint} onHotspot={onHotspot} title="RETRIEVE" detail="Similarity search" lift={1.69}>
      <Disk at={[0, .226, 0]} radius={.45} height={.10} color="#3a5a72" />
      <group ref={retrieval} position={[0, .829, 0]}>
        <mesh><icosahedronGeometry args={[.46, 2]} /><meshBasicMaterial color={tint} wireframe transparent opacity={.60} toneMapped={false} /></mesh>
        <mesh><icosahedronGeometry args={[.30, 0]} /><meshStandardMaterial color="#539dcb" roughness={.27} metalness={.71} emissive={tint} emissiveIntensity={.24} flatShading /></mesh>
        {[0, 1, 2, 3, 4].map((index) => <mesh position={[Math.cos(index * 1.26) * .51, Math.cos(index * 2.16) * .32, Math.sin(index * 1.26) * .44]} key={index}>
          <sphereGeometry args={[.052, 12, 8]} /><meshBasicMaterial color="#d5f3ff" toneMapped={false} />
        </mesh>)}
      </group>
    </Stage>
    <Stage at={ragPositions[3]} stage={3} active={active === 3} tint={tint} onHotspot={onHotspot} title="GENERATE" detail="Grounded response" lift={1.84}>
      <Block at={[0, .51, -.16]} size={[.11, .68, .20]} color="#527891" />
      <group position={[0, .93, 0]} rotation-y={.07}><Console title="ASSISTANT" rows={chatLines} tint={tint} variant="chat" /></group>
    </Stage>
    <Stage at={ragPositions[4]} stage={4} active={active === 4} tint={tint} onHotspot={onHotspot} title="EVALUATE" detail="Observe and trace" lift={1.86}>
      <Block at={[0, .55, -.16]} size={[.11, .75, .21]} color="#4a6382" />
      <group position={[0, .98, .02]} rotation-y={-.13}><Console title="TRACE VIEW" rows={evaluationLines} tint="#a5b5ff" variant="chart" /></group>
    </Stage>
  </>;
}

function Camera({ animated, slug }: { animated: boolean; slug: string }) {
  useFrame(({ camera, size, pointer }, delta) => {
    const regression = slug === "regressionnet";
    const blend = animated ? 1 - Math.exp(-3.5 * delta) : 1;
    const aspect = size.width / Math.max(size.height, 1);
    const compact = Math.max(0, 1.48 - aspect);
    const x = (regression ? .8 : .42) + (animated ? pointer.x * .27 : 0);
    const y = (regression ? 4.4 : 4.6) + compact * 2.0 + (animated ? pointer.y * .12 : 0);
    const z = 9.3 + compact * 7.8;
    camera.position.set(
      MathUtils.lerp(camera.position.x, x, blend),
      MathUtils.lerp(camera.position.y, y, blend),
      MathUtils.lerp(camera.position.z, z, blend),
    );
    camera.lookAt(0, .65, .18);
    (camera as PerspectiveCamera).updateMatrixWorld();
  });
  return null;
}

export default function ComputeScene({ slug, step, animated, accent, hotspot, onHotspot }: ComputeProps) {
  const active = hotspot === null ? step : Number(hotspot);
  const stage = { active, animated, tint: accent, onHotspot };
  const regression = slug === "regressionnet";
  const handshake = slug === "handshake-eval";
  const ambientTint = regression ? "#b4edcd" : handshake ? "#e1d4ff" : "#b8e5fc";
  const floor = regression ? "#101d1f" : handshake ? "#14182a" : "#102130";
  return <>
    <color attach="background" args={["#060a13"]} />
    <fog attach="fog" args={["#060a13", 12, 32]} />
    <hemisphereLight args={["#c2daff", "#141929", 1.92]} />
    <directionalLight color={ambientTint} intensity={2.25} position={[1.3, 6, 4]} />
    <pointLight color={accent} intensity={43} distance={11} decay={2} position={[-3.3, 2.2, -2.6]} />
    <pointLight color={regression ? "#58b0eb" : "#5f8edf"} intensity={33} distance={10} decay={2} position={[3.9, 2.15, .6]} />
    <mesh position={[0, -.052, 0]} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[42, 42]} />
      <meshStandardMaterial color={floor} metalness={.44} roughness={.58} />
    </mesh>
    <gridHelper args={[38, 76, "#36516c", "#263d52"]} position-y={-.045} />
    <Block at={[0, -.063, .40]} size={[10.7, .09, 5.9]} color={floor} />
    {[-2.62, 3.33].map((z) => <Block at={[0, -.013, z]} size={[10.73, .014, .023]} color={ambientTint} glow={.66} key={z} />)}
    {[-5.37, 5.37].map((x) => <Block at={[x, -.013, .35]} size={[.023, .014, 5.95]} color={ambientTint} glow={.50} key={x} />)}
    {[-4.55, -3.58, -2.6, -1.62, -.65, .65, 1.62, 2.6, 3.58, 4.55].map((x) => <Block at={[x, -.008, 3.17]} size={[.24, .016, .026]} color={accent} glow={.45} key={x} />)}
    {handshake ? <Handshake {...stage} /> : regression ? <Regression {...stage} /> : <Rag {...stage} />}
    <Camera animated={animated} slug={slug} />
  </>;
}
