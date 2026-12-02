"use client";

import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AdditiveBlending, CanvasTexture, Color, DoubleSide, MathUtils, Object3D,
  SRGBColorSpace, type Group, type InstancedMesh, type MeshStandardMaterial,
} from "three";

type Vector = [number, number, number];
type RailTexture = "steel" | "concrete" | "marking" | "shadow" | "beam";
type WagonProps = {
  step: number;
  angle: number;
  animated: boolean;
  hotspot: string | null;
  onHotspot?: (hotspot: string | null) => void;
};

const axlePositions = [-2.63, -1.83, 1.83, 2.63];
const sides = [-1, 1];
const railCenters = [-.88, .88];
const ribPositions = [-3.22, -2.46, -1.69, -.91, -.15, .63, 1.42, 2.19, 2.96];
const trackLevel = -1.4;
const standby = "#4293a1";
const scan = "#68f2fa";
const amber = "#ffb369";

function randomFrom(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function makeTexture(kind: RailTexture) {
  const canvas = document.createElement("canvas");
  canvas.width = kind === "steel" || kind === "concrete" ? 512 : 256;
  canvas.height = kind === "steel" || kind === "concrete" ? 512 : 128;
  const context = canvas.getContext("2d");
  if (!context) return null;
  const { width, height } = canvas;
  const next = randomFrom(173869);

  if (kind === "steel" || kind === "concrete") {
    const steel = kind === "steel";
    context.fillStyle = steel ? "#967968" : "#59616a";
    context.fillRect(0, 0, width, height);
    for (let i = 0; i < (steel ? 15000 : 20000); i++) {
      const tone = Math.round(34 + next() * 155);
      const opacity = .15 + next() * .32;
      context.fillStyle = steel
        ? "rgba(" + (tone + 28) + "," + tone + "," + Math.round(tone * .77) + "," + opacity + ")"
        : "rgba(" + tone + "," + (tone + 4) + "," + (tone + 8) + "," + opacity + ")";
      context.fillRect(next() * width, next() * height, 1 + next() * (steel ? 7 : 3), 1 + next() * 4);
    }
    if (steel) {
      for (let i = 0; i < 280; i++) {
        const length = next() * 200 + 30;
        const gradient = context.createLinearGradient(0, 0, 0, length);
        gradient.addColorStop(0, "rgba(38,19,13,.34)");
        gradient.addColorStop(1, "rgba(38,19,13,0)");
        const top = next() * height;
        const x = next() * width;
        context.save();
        context.translate(x, top);
        context.fillStyle = gradient;
        context.fillRect(0, 0, next() * 8 + .5, length);
        context.restore();
      }
      for (let i = 0; i < 75; i++) {
        const x = next() * width;
        const y = next() * height;
        context.strokeStyle = "rgba(231,204,167,.28)";
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(x + 20 + next() * 54, y + next() * 2 - 1);
        context.stroke();
      }
    }
  }

  if (kind === "marking") {
    context.strokeStyle = "rgba(243,223,178,.72)";
    context.strokeRect(5, 6, 225, 111);
    context.fillStyle = "#f3dfb2";
    context.font = "700 35px monospace";
    context.fillText("FREIGHT", 16, 51);
    context.font = "600 23px monospace";
    context.fillText("WX • 07", 16, 82);
    context.font = "13px monospace";
    context.fillText("INSPECTION MOCKUP", 16, 105);
    for (let i = 0; i < 500; i++) {
      context.clearRect(next() * width, next() * height, next() * 3, next() * 2);
    }
  }

  if (kind === "shadow") {
    context.save();
    context.scale(width / 256, height / 256);
    const gradient = context.createRadialGradient(128, 128, 3, 128, 128, 128);
    gradient.addColorStop(0, "rgba(0,0,0,.92)");
    gradient.addColorStop(.52, "rgba(0,0,0,.67)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 256, 256);
    context.restore();
  }

  if (kind === "beam") {
    const gradient = context.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, "rgba(118,247,255,0)");
    gradient.addColorStop(.45, "rgba(118,247,255,.05)");
    gradient.addColorStop(.5, "rgba(178,255,255,.68)");
    gradient.addColorStop(.55, "rgba(118,247,255,.05)");
    gradient.addColorStop(1, "rgba(118,247,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function useRailTextures() {
  const [textures] = useState(() => ({
    steel: makeTexture("steel"),
    concrete: makeTexture("concrete"),
    marking: makeTexture("marking"),
    shadow: makeTexture("shadow"),
    beam: makeTexture("beam"),
  }));
  useEffect(() => () => Object.values(textures).forEach((texture) => texture?.dispose()), [textures]);
  return textures;
}

type RailTextures = ReturnType<typeof useRailTextures>;

function BodyBlock({ at, size, color, roughness = .68, metalness = .24, map, rotation, emissive }: {
  at: Vector; size: Vector; color: string; roughness?: number; metalness?: number;
  map?: CanvasTexture | null; rotation?: Vector; emissive?: string;
}) {
  return <mesh position={at} rotation={rotation}>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} map={map} emissive={emissive} emissiveIntensity={.7} />
  </mesh>;
}

type BlockLayout = { at: Vector; size: Vector; rotation?: Vector };

const rivets = sides.flatMap((side) => ribPositions.flatMap((x) =>
  [1.46, 1.28, .9, .15, -.14].flatMap((y) => [-.065, .065].map((offset) => ({
    at: [x + offset, y, side * 1.2] as Vector,
    size: [.032, .032, .033] as Vector,
  }))),
));

const sleepers = Array.from({ length: 72 }, (_, index) => ({
  at: [index * .58 - 24, -1.3, 0] as Vector,
  size: [.21, .15, 2.75] as Vector,
}));

const fasteners = sleepers.flatMap(({ at: [x] }) => railCenters.flatMap((z) => [-.15, .15].map((offset) => ({
  at: [x, -1.205, z + offset] as Vector,
  size: [.19, .046, .06] as Vector,
}))));

function BlockBatch({ pieces, color, roughness = .72 }: { pieces: BlockLayout[]; color: string; roughness?: number }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const part = new Object3D();
    pieces.forEach(({ at, size, rotation = [0, 0, 0] }, i) => {
      part.position.set(...at);
      part.rotation.set(...rotation);
      part.scale.set(...size);
      part.updateMatrix();
      mesh.setMatrixAt(i, part.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [pieces]);

  return <instancedMesh ref={ref} args={[undefined, undefined, pieces.length]}>
    <boxGeometry /><meshStandardMaterial color={color} roughness={roughness} metalness={.26} />
  </instancedMesh>;
}

function Ballast() {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const next = randomFrom(2468);
    const rock = new Object3D();
    const stone = new Color();
    for (let i = 0; i < mesh.count; i++) {
      const scale = .045 + next() * .1;
      rock.position.set(next() * 43 - 25, -1.385 + next() * .045, next() * 3.2 - 1.6);
      rock.rotation.set(next() * 3, next() * 6, next() * 2);
      rock.scale.set(scale * (1 + next() * .9), scale * .55, scale);
      rock.updateMatrix();
      mesh.setMatrixAt(i, rock.matrix);
      stone.setHSL(.08 + next() * .08, .07 + next() * .19, .14 + next() * .13);
      mesh.setColorAt(i, stone);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, []);
  return <instancedMesh ref={ref} args={[undefined, undefined, 1900]}>
    <icosahedronGeometry args={[1, 0]} /><meshStandardMaterial color="#d8dee5" roughness={.98} />
  </instancedMesh>;
}

function RailYard({ textures }: { textures: RailTextures }) {
  return <group>
    <mesh position={[-4, trackLevel, 0]} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[84, 48]} />
      <meshStandardMaterial color="#343c45" map={textures.concrete} roughness={.91} metalness={.13} />
    </mesh>
    <BodyBlock at={[-4, -1.45, 0]} size={[47, .1, 3.32]} color="#252830" map={textures.concrete} />
    <Ballast />
    <BlockBatch pieces={sleepers} color="#565357" />
    <BlockBatch pieces={fasteners} color="#615749" />
    {[0, -5.2].flatMap((track) => railCenters.map((rail) => {
      const z = rail + track;
      return <group key={z}>
        <BodyBlock at={[-4, -1.215, z]} size={[46, .055, .165]} color="#424950" />
        <BodyBlock at={[-4, -1.15, z]} size={[46, .115, .071]} color="#6b6c69" metalness={.65} />
        <BodyBlock at={[-4, -1.085, z]} size={[46, .047, .12]} color="#969d9f" metalness={.63} roughness={.33} />
      </group>;
    }))}
    {[-3.55, 3.55].map((z) => <group key={z}>
      <BodyBlock at={[-4, -1.29, z]} size={[46, .19, .45]} color="#4c535d" map={textures.concrete} />
      <BodyBlock at={[-4, -1.184, z]} size={[46, .015, .06]} color="#bd9b4d" />
      {[-16, -9, -2, 5, 12].map((x) => <group key={x}>
        <BodyBlock at={[x, .95, z]} size={[.2, 4.4, .24]} color="#35414f" metalness={.58} />
        <BodyBlock at={[x, -1.08, z]} size={[.58, .3, .61]} color="#575550" />
        <BodyBlock at={[x, 2.96, z * .83]} size={[.15, .125, 1.24]} color="#485c65" />
        <BodyBlock at={[x, 2.89, z * .73]} size={[.32, .035, .35]} color="#8fc2d0" emissive="#69a0b5" />
      </group>)}
    </group>)}
    {[-16, -9, -2, 5, 12].map((x) => <group key={x}>
      <BodyBlock at={[x, 3.11, 0]} size={[.12, .18, 7.2]} color="#293744" />
      {sides.map((side) => <BodyBlock key={side} at={[x, 2.55, side * 2.96]} size={[.11, 1.53, .12]} rotation={[side * .75, 0, 0]} color="#3d4852" />)}
    </group>)}
    <mesh position={[0, -1.06, 0]} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[9.6, 4.3]} /><meshBasicMaterial map={textures.shadow} transparent opacity={.64} depthWrite={false} />
    </mesh>
  </group>;
}

function RunningGear({ motion }: { motion: React.RefObject<Group | null> }) {
  return <>
    {sides.flatMap((side) => [-2.22, 2.22].map((x) => (
      <group key={x + ":" + side}>
        <BodyBlock at={[x, -.58, side * .94]} size={[1.68, .24, .18]} color="#303a3e" metalness={.48} />
        <BodyBlock at={[x, -.45, side * .89]} size={[1.42, .15, .23]} color="#464b46" />
        <BodyBlock at={[x, -.75, side * .93]} size={[.62, .15, .18]} color="#3f4644" />
        {[x - .19, x + .19].map((spring) => <group key={spring} position={[spring, -.56, side * 1.06]}>
          {[-.12, -.073, -.026, .021, .068, .115].map((y) => (
            <mesh key={y} position={[0, y, 0]} rotation-x={Math.PI / 2}>
              <torusGeometry args={[.093, .023, 5, 12]} /><meshStandardMaterial color="#6e6860" roughness={.72} metalness={.39} />
            </mesh>
          ))}
        </group>)}
      </group>
    )))}
    <group ref={motion}>
      {axlePositions.flatMap((x) => sides.map((side) => (
        <group key={x + ":" + side} position={[x, -.644, side * .88]}>
          <mesh rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[.411, .411, .153, 36]} /><meshStandardMaterial color="#35383b" metalness={.47} roughness={.52} />
          </mesh>
          <mesh position-z={side * .088}>
            <torusGeometry args={[.369, .049, 8, 36]} /><meshStandardMaterial color="#777770" metalness={.78} roughness={.41} />
          </mesh>
          <mesh position-z={side * .084}>
            <torusGeometry args={[.275, .031, 7, 28]} /><meshStandardMaterial color="#4a4b49" metalness={.65} roughness={.5} />
          </mesh>
          <mesh position-z={side * .11} rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[.137, .147, .11, 18]} /><meshStandardMaterial color="#b38255" metalness={.65} roughness={.63} />
          </mesh>
          {Array.from({ length: 6 }, (_, i) => i * Math.PI / 3).map((theta) => (
            <mesh key={theta} position={[Math.cos(theta) * .187, Math.sin(theta) * .187, side * .107]}>
              <sphereGeometry args={[.031, 6, 5]} /><meshStandardMaterial color="#767674" roughness={.61} metalness={.47} />
            </mesh>
          ))}
        </group>
      )))}
    </group>
    <mesh position={[.65, -.583, 0]} rotation-z={Math.PI / 2}>
      <cylinderGeometry args={[.19, .19, .92, 20]} /><meshStandardMaterial color="#363f45" metalness={.58} roughness={.66} />
    </mesh>
    <BodyBlock at={[.2, -.44, .68]} size={[1.9, .04, .055]} color="#919186" />
  </>;
}

function FreightWagon({ textures, wheels }: { textures: RailTextures; wheels: React.RefObject<Group | null> }) {
  return <>
    <BodyBlock at={[0, -.24, 0]} size={[6.93, .25, 2.25]} color="#494641" metalness={.66} />
    <BodyBlock at={[0, -.04, 0]} size={[6.73, .15, 2.19]} color="#4b3026" map={textures.steel} />
    {sides.map((side) => <group key={side}>
      <BodyBlock at={[0, .19, side * 1.08]} size={[6.75, .63, .105]} color="#78422d" map={textures.steel} />
      <BodyBlock at={[0, .96, side * 1.09]} size={[6.75, 1.25, .12]} color="#a86140" map={textures.steel} />
      <BodyBlock at={[0, 1.61, side * 1.105]} size={[6.9, .119, .202]} color="#a76745" map={textures.steel} metalness={.48} />
      <BodyBlock at={[0, .44, side * 1.15]} size={[6.82, .085, .102]} color="#81503b" map={textures.steel} />
      <BodyBlock at={[0, -.106, side * 1.17]} size={[6.84, .095, .123]} color="#74604b" map={textures.steel} />
      <BodyBlock at={[side * 3.405, .761, 0]} size={[.11, 1.62, 2.19]} color="#99593b" map={textures.steel} />
      <BodyBlock at={[side * 3.453, 1.59, 0]} size={[.17, .127, 2.39]} color="#aa7558" />
      <BodyBlock at={[side * 3.54, -.308, 0]} size={[.29, .24, 1.91]} color="#55544d" metalness={.56} />
      <BodyBlock at={[side * 3.83, -.36, 0]} size={[.62, .14, .21]} color="#414b52" metalness={.66} />
      <BodyBlock at={[side * 4.091, -.351, 0]} size={[.15, .235, .4]} color="#515c63" metalness={.65} />
      {[-.56, .56].map((z) => <BodyBlock key={z} at={[side * 3.52, .76, z]} size={[.17, 1.57, .14]} color="#946143" map={textures.steel} />)}
      {ribPositions.map((x) => <group key={x}>
        <BodyBlock at={[x, .94, side * 1.138]} size={[.11, 1.26, .15]} color="#aa6c47" map={textures.steel} />
        <BodyBlock at={[x, .172, side * 1.152]} size={[.17, .511, .13]} color="#775541" map={textures.steel} />
        <BodyBlock at={[x + .05, .962, side * 1.205]} size={[.055, 1.21, .031]} color="#623d2f" />
      </group>)}
      <mesh position={[1.79, 1.14, side * 1.211]} rotation-y={side > 0 ? 0 : Math.PI}>
        <planeGeometry args={[.75, .36]} /><meshBasicMaterial map={textures.marking} transparent depthWrite={false} />
      </mesh>
      <BodyBlock at={[-2.79, .202, side * 1.207]} size={[.19, .1, .032]} color="#dc7e18" emissive="#57321b" />
      <BodyBlock at={[.23, .202, side * 1.207]} size={[.19, .1, .032]} color="#dec296" />
      <BodyBlock at={[2.78, .202, side * 1.207]} size={[.19, .1, .032]} color="#e29539" emissive="#57321b" />
      {[-1, 1].map((otherSide) => <BodyBlock key={otherSide} at={[side * 3.59, .57, otherSide * .87]} size={[.11, 1.26, .059]} color="#797b6b" metalness={.45} />)}
      {[.04, .28, .52, .76, 1, 1.24].map((y) => <BodyBlock key={y} at={[side * 3.59, y, .855]} size={[.14, .047, .25]} color="#858378" metalness={.57} />)}
    </group>)}
    <BlockBatch pieces={rivets} color="#a68a6b" roughness={.49} />
    <RunningGear motion={wheels} />
  </>;
}

function CameraStation({ step, focused }: { step: number; focused: boolean }) {
  const diode = step > 0 || focused ? scan : standby;
  return <group position={[-2.94, 0, 2.52]}>
    <BodyBlock at={[0, -1.27, 0]} size={[.71, .2, .74]} color="#4a4c48" />
    <BodyBlock at={[0, .18, 0]} size={[.12, 2.79, .16]} color="#556170" metalness={.59} />
    <BodyBlock at={[0, 1.56, -.35]} size={[.13, .12, .8]} color="#5f7281" />
    <BodyBlock at={[0, 1.39, -.69]} size={[.25, .21, .4]} color={focused ? "#669ca9" : "#71808b"} metalness={.57} />
    <BodyBlock at={[0, 1.39, -.902]} size={[.17, .15, .067]} color="#232e36" />
    <mesh position={[0, 1.39, -.949]} rotation-x={Math.PI / 2}>
      <cylinderGeometry args={[.053, .053, .035, 18]} /><meshStandardMaterial color="#093546" emissive={diode} emissiveIntensity={focused ? 2.1 : .7} roughness={.18} />
    </mesh>
    <BodyBlock at={[0, .18, .165]} size={[.4, .5, .13]} color="#495565" />
    <BodyBlock at={[.09, .285, .236]} size={[.12, .09, .012]} color={diode} emissive={diode} />
    {[0, 1, 2].map((index) => <BodyBlock key={index} at={[0, -.14 - index * .21, .085]} size={[.13, .078, .034]} color={index === 1 ? "#262732" : "#af8c3c"} />)}
  </group>;
}

function Brackets({ at, width, height, color }: { at: Vector; width: number; height: number; color: string }) {
  return <group position={at}>
    <mesh>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial color={color} opacity={.12} transparent depthWrite={false} side={DoubleSide} toneMapped={false} />
    </mesh>
    {sides.flatMap((h) => sides.map((v) => <group key={h + ":" + v} position={[h * width / 2, v * height / 2, .005]}>
      <mesh position-x={-h * .095}><boxGeometry args={[.218, .018, .025]} /><meshBasicMaterial color={color} toneMapped={false} /></mesh>
      <mesh position-y={-v * .095}><boxGeometry args={[.018, .218, .025]} /><meshBasicMaterial color={color} toneMapped={false} /></mesh>
    </group>))}
  </group>;
}

function HitSurface({ at, size, id, onHotspot }: {
  at: Vector; size: Vector; id: string; onHotspot?: WagonProps["onHotspot"];
}) {
  function select(event: ThreeEvent<PointerEvent>) {
    event.stopPropagation();
    onHotspot?.(id);
  }
  if (!onHotspot) return null;
  return <mesh
    position={at}
    onPointerOver={select}
    onPointerOut={() => onHotspot(null)}
    onClick={(event) => { event.stopPropagation(); onHotspot(id); }}>
    <boxGeometry args={size} />
    <meshBasicMaterial opacity={0} transparent depthWrite={false} colorWrite={false} />
  </mesh>;
}

export default function WagonScene({ step, angle, animated, hotspot, onHotspot }: WagonProps) {
  const textures = useRailTextures();
  const scanner = useRef<Group>(null);
  const wagon = useRef<Group>(null);
  const wheels = useRef<Group>(null);
  const cameraAngle = useRef(.39);
  const clock = useRef(0);
  const { size } = useThree();
  const scannerMaterial = useRef<MeshStandardMaterial>(null);

  useFrame(({ camera, frameloop, pointer }, delta) => {
    const smooth = animated && frameloop === "always";
    if (smooth) clock.current += Math.min(delta, .042);
    const aim = .39 + angle + (smooth ? pointer.x * .075 : 0);
    cameraAngle.current = smooth ? MathUtils.damp(cameraAngle.current, aim, 4.6, delta) : aim;
    const aspect = size.width / size.height;
    const radius = aspect < 1.4 ? 10.7 + (1.4 - aspect) * 5.8 : 10.7;
    const height = 3.12 + (smooth ? pointer.y * .18 : 0);
    camera.position.set(Math.sin(cameraAngle.current) * radius, height, Math.cos(cameraAngle.current) * radius);
    camera.lookAt(-.05, .32, 0);

    const travel = smooth && step < 2 ? Math.sin(clock.current * .6) * .54 : 0;
    if (wagon.current) wagon.current.position.x = smooth ? MathUtils.damp(wagon.current.position.x, travel, 3, delta) : travel;
    if (wheels.current && wagon.current) {
      const wheelAngle = -wagon.current.position.x / .411;
      wheels.current.children.forEach((wheel) => { wheel.rotation.z = wheelAngle; });
    }
    if (scanner.current) scanner.current.position.x = smooth ? Math.sin(clock.current * 1.25) * 3.22 : .8;
    if (scannerMaterial.current) scannerMaterial.current.emissiveIntensity = smooth ? 1.7 + Math.sin(clock.current * 4) * .2 : 1.7;
  });

  return <>
    <color attach="background" args={["#111923"]} />
    <fogExp2 attach="fog" args={["#111923", .047]} />
    <hemisphereLight args={["#d6ebfb", "#40404a", 1.75]} />
    <directionalLight position={[1.4, 6, 3]} color="#ffdab0" intensity={3.15} />
    <directionalLight position={[-5, 3, -4]} color="#72c9ff" intensity={2.7} />
    <pointLight position={[-3.2, 2.25, 3.3]} color="#ff9b4c" intensity={48} decay={2} distance={8} />
    <pointLight position={[3.4, 2.13, -2.4]} color="#61dbf3" intensity={54} decay={2} distance={10} />
    <RailYard textures={textures} />
    <CameraStation step={step} focused={hotspot === "camera"} />
    {step === 1 && <group ref={scanner}>
      <mesh position={[0, .24, .17]} rotation-y={Math.PI / 2}>
        <planeGeometry args={[4.26, 3.01]} />
        <meshBasicMaterial map={textures.beam} transparent depthWrite={false} opacity={.66} blending={AdditiveBlending} side={DoubleSide} toneMapped={false} />
      </mesh>
      {sides.map((side) => <mesh key={side} position={[0, .76, side * 1.236]}>
        <boxGeometry args={[.018, 1.77, .018]} />
        <meshStandardMaterial ref={side === 1 ? scannerMaterial : undefined} color={scan} emissive={scan} emissiveIntensity={1.7} toneMapped={false} />
      </mesh>)}
      <pointLight position={[0, 1.5, 1.8]} color={scan} intensity={9} distance={4.5} />
    </group>}
    <group ref={wagon}>
      <FreightWagon textures={textures} wheels={wheels} />
      {(step > 0 || hotspot === "panel") && sides.map((side) => (
        <Brackets key={side} at={[.84, 1.03, side * 1.254]} width={1.14} height={.71} color={hotspot === "panel" ? "#fbddb0" : amber} />
      ))}
      {(step > 1 || hotspot === "undercarriage") && sides.map((side) => (
        <Brackets key={side} at={[2.24, -.58, side * 1.18]} width={1.86} height={.67} color={hotspot === "undercarriage" ? "#adfdff" : scan} />
      ))}
      <HitSurface at={[.84, 1.03, 0]} size={[1.52, 1.02, 2.49]} id="panel" onHotspot={onHotspot} />
      <HitSurface at={[2.24, -.6, 0]} size={[1.93, .75, 2.42]} id="undercarriage" onHotspot={onHotspot} />
    </group>
    {hotspot === "camera" && <Brackets at={[-2.94, 1.46, 2.5]} width={.52} height={.44} color={scan} />}
    <HitSurface at={[-2.94, .52, 2.46]} size={[.62, 2.22, .68]} id="camera" onHotspot={onHotspot} />
  </>;
}
