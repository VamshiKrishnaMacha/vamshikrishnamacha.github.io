"use client";

import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import {
  BackSide, BufferGeometry, CanvasTexture, Color, DoubleSide, Float32BufferAttribute,
  MathUtils, Object3D, Path, RepeatWrapping, Shape, ShapeGeometry, SRGBColorSpace, Vector2, Vector3,
  type Group, type InstancedMesh, type PerspectiveCamera,
} from "three";

type Point = [number, number, number];
type SurfacePoint = [number, number];
type Target = { id: string; center: SurfacePoint; size: SurfacePoint; damage?: true };

const targets: Target[] = [
  { id: "bus-lane", center: [4.73, 2.8], size: [2.35, 4.05] },
  { id: "dash-line", center: [0, 1.85], size: [.47, 1.75] },
  { id: "junction-box", center: [1.7, -14.3], size: [9.2, 4.55] },
  { id: "left-arrow", center: [-4.67, 4.2], size: [1.7, 2.45] },
  { id: "right-arrow", center: [2.12, 4.5], size: [1.65, 2.45] },
  { id: "straight-arrow", center: [-1.68, -7.5], size: [1.5, 2.4] },
  { id: "straight-left-arrow", center: [-4.45, -8.8], size: [1.86, 2.48] },
  { id: "diamond", center: [4.76, -5.6], size: [1.62, 2.4] },
  { id: "pedestrian-crossing", center: [.02, -25], size: [12.2, 2.45] },
  { id: "d00", center: [1.09, -5.7], size: [.72, 3.52], damage: true },
  { id: "d10", center: [2.21, -9.8], size: [2.64, .86], damage: true },
  { id: "d20", center: [-2.1, -1.3], size: [2.17, 2.2], damage: true },
  { id: "d40", center: [.88, 4.05], size: [1.61, 1.17], damage: true },
];

function rng(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function canvasTexture(size: number, paint: (context: CanvasRenderingContext2D, size: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (context) paint(context, size);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function useRoadTextures() {
  const textures = useMemo(() => {
    const gravel = canvasTexture(512, (context, size) => {
      const random = rng(2042);
      const pixels = context.createImageData(size, size);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const index = (y * size + x) * 4;
          const patch = Math.sin(x * Math.PI / 64) * Math.cos(y * Math.PI / 128) * 3;
          const grit = random();
          const gray = 61 + patch + grit * 22 + (grit > .955 ? 20 : 0);
          pixels.data[index] = gray;
          pixels.data[index + 1] = gray + 3;
          pixels.data[index + 2] = gray + 6;
          pixels.data[index + 3] = 255;
        }
      }
      context.putImageData(pixels, 0, 0);
      for (let index = 0; index < 2200; index++) {
        const bright = random() > .61;
        context.fillStyle = bright ? "rgba(170,163,152,.29)" : "rgba(10,13,20,.22)";
        context.fillRect(random() * size, random() * size, 1 + random() * 2, 1 + random());
      }
    });
    gravel.wrapS = gravel.wrapT = RepeatWrapping;
    gravel.repeat.set(5, 40);

    const busLettering = canvasTexture(256, (context, size) => {
      context.fillStyle = "#f1efe3";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.font = "bold 80px Arial";
      context.fillText("BUS", size / 2, 69);
      context.fillText("LANE", size / 2, 182);
    });
    return { gravel, busLettering };
  }, []);
  useEffect(() => () => {
    textures.gravel.dispose();
    textures.busLettering.dispose();
  }, [textures]);
  return textures;
}

function Slab({ at, size, color, roughness = .82, metalness = 0, emissive, rotation = 0 }: {
  at: Point; size: Point; color: string; roughness?: number; metalness?: number; emissive?: string; rotation?: number;
}) {
  return <mesh position={at} rotation-y={rotation}>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} emissive={emissive} emissiveIntensity={1.4} />
  </mesh>;
}

function RepeatPlates({ spots, size, color, height = .009, glow = false }: {
  spots: { x: number; z: number; angle?: number }[]; size: SurfacePoint; color: string; height?: number; glow?: boolean;
}) {
  const ref = useRef<InstancedMesh>(null);
  useEffect(() => {
    if (!ref.current) return;
    const matrix = new Object3D();
    spots.forEach(({ x, z, angle = 0 }, index) => {
      matrix.position.set(x, height, z);
      matrix.rotation.set(0, angle, 0);
      matrix.updateMatrix();
      ref.current?.setMatrixAt(index, matrix.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [spots, height]);
  return <instancedMesh ref={ref} args={[undefined, undefined, spots.length]} frustumCulled={false}>
    <boxGeometry args={[size[0], .011, size[1]]} />
    <meshStandardMaterial color={color} roughness={.79} emissive={glow ? color : "#000000"} emissiveIntensity={.21} />
  </instancedMesh>;
}

const white = "#d9dbd4";
const ochre = "#d1ab5d";
const dashSpots = Array.from({ length: 15 }, (_, i) => ({ x: 0, z: 14.25 - i * 3.1 }));
const zebraSpots = Array.from({ length: 14 }, (_, i) => ({ x: -5.72 + i * .88, z: -25 }));
const roadStuds = [-6.15, 3.42, 6.15].flatMap((x) => Array.from({ length: 24 }, (_, i) => ({ x, z: 18 - i * 3.2 })));
const curbs = [-6.58, 6.58].flatMap((x) => Array.from({ length: 39 }, (_, i) => ({ x, z: 18 - i * 1.9 })));

function RoadPaint({ busLettering }: { busLettering: CanvasTexture }) {
  const arrow = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(-.085, -.86);
    shape.lineTo(.085, -.86);
    shape.lineTo(.085, .32);
    shape.lineTo(.31, .32);
    shape.lineTo(0, .91);
    shape.lineTo(-.31, .32);
    shape.lineTo(-.085, .32);
    shape.closePath();
    return shape;
  }, []);
  const branches = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(-.08, -.78);
    shape.lineTo(.08, -.78);
    shape.lineTo(.08, -.10);
    shape.quadraticCurveTo(.08, .45, -.45, .45);
    shape.lineTo(-.51, .45);
    shape.lineTo(-.51, .68);
    shape.lineTo(-.98, .36);
    shape.lineTo(-.51, .03);
    shape.lineTo(-.51, .27);
    shape.lineTo(-.43, .27);
    shape.quadraticCurveTo(-.08, .27, -.08, -.12);
    shape.closePath();
    return shape;
  }, []);
  const junction = useMemo(() => {
    const lines: { x: number; z: number; angle: number; length: number }[] = [];
    const left = -2.65;
    const right = 6.02;
    const top = -16.25;
    const bottom = -12.4;
    for (const direction of [-1, 1]) {
      for (let x = left - 4; x <= right; x += 1.14) {
        const startZ = direction > 0 ? top : bottom;
        const lower = Math.max(0, left - x);
        const upper = Math.min(bottom - top, right - x);
        if (upper > lower) lines.push({ x: x + (upper + lower) / 2, z: startZ + direction * (upper + lower) / 2, angle: direction * Math.PI / 4, length: Math.SQRT2 * (upper - lower) });
      }
    }
    return lines;
  }, []);

  return <>
    <RepeatPlates spots={dashSpots} size={[.10, 1.36]} color={white} />
    <RepeatPlates spots={zebraSpots} size={[.53, 1.96]} color={white} />
    <RepeatPlates spots={roadStuds} size={[.07, .06]} color="#aebfc5" height={.021} glow />
    {[-6.13, 6.13, 3.43].map((x) => <Slab key={x} at={[x, .012, -26]} size={[x === 3.43 ? .12 : .086, .013, 90]} color={x === 3.43 ? ochre : white} />)}
    <Slab at={[4.77, .014, 2.85]} size={[2.42, .009, 3.9]} color="#694641" />
    <mesh position={[4.77, .022, 2.7]} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[1.74, 2.76]} />
      <meshBasicMaterial map={busLettering} color="#e3e0d5" transparent depthWrite={false} />
    </mesh>
    {[
      { x: -4.57, z: 4.16, turn: -1 },
      { x: 1.98, z: 4.45, turn: 1 },
      { x: -1.68, z: -7.5, turn: 0 },
      { x: -4.37, z: -8.78, turn: -2 },
    ].map(({ x, z, turn }) => <group position={[x, .024, z]} rotation-x={-Math.PI / 2} key={turn}>
      {(turn === 0 || turn === -2) && <mesh>
        <shapeGeometry args={[arrow]} />
        <meshStandardMaterial color={white} roughness={.86} />
      </mesh>}
      {turn !== 0 && <mesh scale={[turn === 1 ? -1 : 1, 1, 1]}>
        <shapeGeometry args={[branches]} />
        <meshStandardMaterial color={white} roughness={.86} side={DoubleSide} />
      </mesh>}
    </group>)}
    <group position={[4.76, .016, -5.6]}>
      {[-1, 1].flatMap((x) => [-1, 1].map((z) => <Slab key={x + ":" + z} at={[x * .29, 0, z * .52]} size={[.094, .011, 1.17]} color={white} rotation={-x * z * .52} />))}
    </group>
    {[-16.25, -12.4].map((z) => <Slab key={z} at={[1.685, .012, z]} size={[8.67, .01, .087]} color={ochre} />)}
    {[-2.65, 6.02].map((x) => <Slab key={x} at={[x, .012, -14.325]} size={[.087, .01, 3.85]} color={ochre} />)}
    {junction.map(({ x, z, angle, length }, i) => <Slab key={i} at={[x, .012, z]} size={[length, .01, .057]} color="#ac8d4d" rotation={-angle} />)}
  </>;
}

const crackPaths: SurfacePoint[][] = [
  [[1.1, -4.12], [.99, -4.43], [1.15, -4.86], [.98, -5.29], [1.12, -5.61], [1.17, -6.04], [1.04, -6.43], [1.12, -7.27]],
  [[1.14, -5.59], [1.21, -5.82], [1.39, -6]],
  [[1.03, -6.4], [.87, -6.67], [.81, -6.97]],
  [[1.04, -9.64], [1.29, -9.74], [1.71, -9.65], [2.26, -9.82], [2.49, -9.75], [2.71, -9.95], [3.05, -9.9], [3.48, -10.03]],
  [[1.71, -9.65], [1.95, -9.52], [2.29, -9.46]],
  [[2.7, -9.94], [2.82, -10.16], [3.07, -10.22]],
];

function alligatorPaths() {
  const random = rng(46);
  const cells: SurfacePoint[][] = [];
  const rows = Array.from({ length: 5 }, (_, row) => Array.from({ length: 5 }, (_, column) => [
    -2.94 + column * .43 + Math.sin(row * 1.46) * .1 + random() * .13,
    -2.18 + row * .41 + random() * .16,
  ] as SurfacePoint));
  for (let row = 0; row < rows.length - 1; row++) {
    for (let column = 0; column < rows[row].length - 1; column++) {
      cells.push([rows[row][column], rows[row][column + 1], rows[row + 1][column + 1], rows[row + 1][column]]);
      if (random() > .45) cells.push([rows[row][column], rows[row + 1][column + 1]]);
    }
  }
  return cells;
}

function CrackNet() {
  const strips = useMemo(() => {
    const positions: number[] = [];
    const shades: number[] = [];
    const random = rng(86);
    for (const path of [...crackPaths, ...alligatorPaths()]) {
      for (let index = 0; index < path.length - 1; index++) {
        const [x, z] = path[index];
        const [nextX, nextZ] = path[index + 1];
        const length = Math.hypot(nextX - x, nextZ - z);
        const width = .012 + random() * .019;
        const perpendicularX = (nextZ - z) / length * width;
        const perpendicularZ = (x - nextX) / length * width;
        positions.push(
          x + perpendicularX, .026, z + perpendicularZ,
          x - perpendicularX, .026, z - perpendicularZ,
          nextX - perpendicularX, .026, nextZ - perpendicularZ,
          x + perpendicularX, .026, z + perpendicularZ,
          nextX - perpendicularX, .026, nextZ - perpendicularZ,
          nextX + perpendicularX, .026, nextZ + perpendicularZ,
        );
        for (let vertex = 0; vertex < 6; vertex++) {
          const shade = .014 + random() * .025;
          shades.push(shade, shade * 1.02, shade * 1.08);
        }
      }
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new Float32BufferAttribute(shades, 3));
    geometry.computeVertexNormals();
    return geometry;
  }, []);
  useEffect(() => () => strips.dispose(), [strips]);
  return <mesh geometry={strips}><meshStandardMaterial roughness={1} side={DoubleSide} vertexColors /></mesh>;
}

const potholeCenter: SurfacePoint = [.88, 4.05];
const potholeAngle = .3;
const potholeLip = 1.13;

function createPotholeRing() {
  const random = rng(2026);
  const sampleCount = 26;
  return Array.from({ length: sampleCount }, (_, i) => {
    const angle = i * Math.PI * 2 / sampleCount;
    const variation = .8 + random() * .35;
    return new Vector2(Math.cos(angle) * .67 * variation, Math.sin(angle) * .46 * variation);
  });
}

function Pothole() {
  const { surface, puddle } = useMemo(() => {
    const random = rng(18531);
    const ring = createPotholeRing();
    const sampleCount = ring.length;
    const radius = [potholeLip, .91, .68, .06];
    const heights = [-.001, -.052, -.118, -.133];
    const tones = ["#484951", "#423c3c", "#211f21", "#1a1c23"].map((color) => new Color(color));
    const vertices: number[] = [];
    const colors: number[] = [];
    const indices: number[] = [];
    radius.forEach((scale, row) => ring.forEach((point, i) => {
      vertices.push(point.x * scale, heights[row] + (row === 0 ? 0 : random() * .017), point.y * scale);
      const tone = tones[row].clone().multiplyScalar(.83 + random() * .26);
      colors.push(tone.r, tone.g, tone.b);
      if (row === radius.length - 1) return;
      const a = row * sampleCount + i;
      const b = row * sampleCount + (i + 1) % sampleCount;
      indices.push(a, a + sampleCount, b, b, a + sampleCount, b + sampleCount);
    }));
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
    geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return { surface: geometry, puddle: new Shape(ring.map((point) => point.clone().multiplyScalar(.54))) };
  }, []);
  useEffect(() => () => surface.dispose(), [surface]);
  return <group position={[potholeCenter[0], 0, potholeCenter[1]]} rotation-y={potholeAngle}>
    <mesh geometry={surface}><meshStandardMaterial vertexColors side={DoubleSide} roughness={.91} /></mesh>
    <mesh position={[0, -.103, 0]} rotation-x={-Math.PI / 2}>
      <shapeGeometry args={[puddle]} />
      <meshStandardMaterial color="#262f39" metalness={.6} roughness={.27} />
    </mesh>
  </group>;
}

function Roadbed() {
  const textures = useRoadTextures();
  const surface = useMemo(() => {
    const halfWidth = 6.51;
    const halfLength = 57.5;
    const shape = new Shape([
      new Vector2(-halfWidth, -halfLength), new Vector2(halfWidth, -halfLength),
      new Vector2(halfWidth, halfLength), new Vector2(-halfWidth, halfLength),
    ]);
    const sine = Math.sin(potholeAngle);
    const cosine = Math.cos(potholeAngle);
    shape.holes.push(new Path(createPotholeRing().map((point) => new Vector2(
      potholeCenter[0] + potholeLip * (point.x * cosine + point.y * sine),
      -33 - potholeCenter[1] + potholeLip * (point.x * sine - point.y * cosine),
    ))));
    const geometry = new ShapeGeometry(shape);
    const uv = geometry.getAttribute("uv");
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, (uv.getX(i) + halfWidth) / (halfWidth * 2), (uv.getY(i) + halfLength) / (halfLength * 2));
    }
    return geometry;
  }, []);
  useEffect(() => () => surface.dispose(), [surface]);
  return <>
    <mesh position={[0, -0.001, -33]} rotation-x={-Math.PI / 2} geometry={surface}>
      <meshStandardMaterial map={textures.gravel} bumpMap={textures.gravel} bumpScale={.14} color="#b9bec5" roughness={.79} metalness={.1} />
    </mesh>
    <mesh position={[0, -.20, -32.5]} rotation-x={-Math.PI / 2}><planeGeometry args={[120, 140]} /><meshStandardMaterial color="#363940" roughness={.9} /></mesh>
    {[-4.2, -2.9, 1.1, 2.6].map((x) => <mesh key={x} position={[x, .004, -21]} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[.19, 80]} /><meshBasicMaterial color="#161a22" transparent opacity={.15} depthWrite={false} />
    </mesh>)}
    <RoadPaint busLettering={textures.busLettering} />
    <CrackNet />
    <Pothole />
  </>;
}

const lampSpots = [-6.99, 6.99].flatMap((x) => [9, -.4, -11.8, -23.6, -37.5, -53, -69.7].map((z) => ({ x, z })));
const buildings = Array.from({ length: 22 }, (_, index) => {
  const random = rng(731 + index * 6547);
  return {
    x: (index % 2 === 0 ? -1 : 1) * (12 + random() * 8),
    z: 4 - Math.floor(index / 2) * 8.1 - random() * 6,
    width: 3 + random() * 4, height: 2.3 + random() * 7.7, depth: 2.6 + random() * 3.8,
    tint: index % 3 === 0 ? "#35404e" : "#2d3540",
  };
});
const buildingWindows = buildings.flatMap(({ x, z, width, height, depth }, i) => {
  const random = rng(2728 + 501 * i);
  const windows: Point[] = [];
  for (let row = .8; row < height - .5; row += .82) {
    for (let column = -width / 2 + .45; column < width / 2 - .3; column += .62) {
      if (random() > .34) windows.push([x + column, row, z + depth / 2 + .015]);
    }
  }
  return windows;
});

function FacadeLights() {
  const ref = useRef<InstancedMesh>(null);
  useEffect(() => {
    if (!ref.current) return;
    const matrix = new Object3D();
    const warm = new Color("#cb895f");
    const cool = new Color("#82b1c4");
    const random = rng(19128);
    buildingWindows.forEach(([x, y, z], index) => {
      matrix.position.set(x, y, z);
      matrix.updateMatrix();
      ref.current?.setMatrixAt(index, matrix.matrix);
      ref.current?.setColorAt(index, random() < .28 ? warm : cool.clone().multiplyScalar(.30 + random() * .6));
    });
    ref.current.instanceMatrix.needsUpdate = true;
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
  }, []);
  return <instancedMesh ref={ref} args={[undefined, undefined, buildingWindows.length]} frustumCulled={false}>
    <planeGeometry args={[.29, .27]} /><meshBasicMaterial />
  </instancedMesh>;
}

function Streetscape() {
  return <>
    {[-7.75, 7.75].map((x) => <Slab key={x} at={[x, -.06, -27]} size={[2.16, .22, 94]} color="#68707a" />)}
    <RepeatPlates spots={curbs} size={[.21, 1.84]} color="#8e959a" height={.075} />
    {buildings.map(({ x, z, width, height, depth, tint }) => <Slab key={z} at={[x, height / 2 - .2, z]} size={[width, height, depth]} color={tint} />)}
    <FacadeLights />
    {lampSpots.map(({ x, z }) => {
      const inward = Math.sign(x);
      return <group key={x + ":" + z} position={[x, 0, z]}>
        <mesh position={[0, 1.56, 0]}><cylinderGeometry args={[.046, .092, 3.13, 8]} /><meshStandardMaterial color="#7a8a97" metalness={.45} roughness={.54} /></mesh>
        <Slab at={[-inward * .42, 3.05, 0]} size={[.94, .095, .096]} color="#717e87" />
        <Slab at={[-inward * .82, 3.02, 0]} size={[.35, .08, .17]} color="#abc5cd" emissive="#9cd5f0" />
      </group>;
    })}
    <pointLight position={[6, 2.9, 9]} color="#a5d9fb" intensity={35} distance={15} decay={2} />
    <pointLight position={[-6, 2.8, -1]} color="#ffd0a2" intensity={43} distance={15} decay={2} />
    <pointLight position={[6, 2.8, -13]} color="#b0dbff" intensity={29} distance={14} decay={2} />
    {[-6.69, 6.65].flatMap((x) => [-4, -18.4, -30.8].map((z) => <group key={x + ":" + z} position={[x, 0, z]}>
      <Slab at={[0, .67, 0]} size={[.085, 1.31, .085]} color="#4f5b6b" />
      <Slab at={[0, 1.39, 0]} size={[.48, .56, .09]} color={x > 0 ? "#25445d" : "#3d4554"} />
      <Slab at={[0, 1.39, .055]} size={[.37, .04, .012]} color="#a3bcc7" />
    </group>))}
  </>;
}

type VehicleSection = { z: number; width: number; sill: number; roof: number };

function vehicleShell(sections: VehicleSection[]) {
  const positions: number[] = [];
  const indices: number[] = [];
  const corners = 8;
  sections.forEach(({ z, width, sill, roof }, index) => {
    const shoulder = sill + (roof - sill) * .60;
    const contour = [
      [-width * .82, sill], [width * .82, sill], [width, sill + .045], [width, shoulder],
      [width * .83, roof], [-width * .83, roof], [-width, shoulder], [-width, sill + .045],
    ];
    contour.forEach(([x, y], corner) => {
      positions.push(x, y, z);
      if (index === sections.length - 1) return;
      const a = index * corners + corner;
      const b = index * corners + (corner + 1) % corners;
      indices.push(a, b, a + corners, b, b + corners, a + corners);
    });
  });
  for (let i = 1; i < corners - 1; i++) {
    const last = (sections.length - 1) * corners;
    indices.push(0, i + 1, i, last, last + i, last + i + 1);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const vehicleShadow = `
  varying vec2 roadUv;
  void main() {
    vec2 p = (roadUv - 0.5) * 2.0;
    float shadow = 1.0 - smoothstep(0.40, 1.0, length(p));
    gl_FragColor = vec4(0.014, 0.022, 0.034, shadow * 0.65);
    #include <colorspace_fragment>
  }
`;
const vehicleShadowVertex = `
  varying vec2 roadUv;
  void main() {
    roadUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

function Car({ color }: { color: string }) {
  const model = useMemo(() => ({
    body: vehicleShell([
      { z: -1.8, width: .69, sill: .26, roof: .51 },
      { z: -1.49, width: .84, sill: .23, roof: .58 },
      { z: -.72, width: .88, sill: .23, roof: .65 },
      { z: .73, width: .88, sill: .23, roof: .65 },
      { z: 1.51, width: .84, sill: .24, roof: .60 },
      { z: 1.81, width: .73, sill: .27, roof: .54 },
    ]),
    glass: vehicleShell([
      { z: -1.13, width: .67, sill: .59, roof: .64 },
      { z: -.54, width: .72, sill: .59, roof: 1.03 },
      { z: .29, width: .72, sill: .59, roof: 1.02 },
      { z: .91, width: .67, sill: .59, roof: .66 },
    ]),
  }), []);
  useEffect(() => () => {
    model.body.dispose();
    model.glass.dispose();
  }, [model]);
  return <>
    <mesh position={[0, .026, .03]} rotation-x={-Math.PI / 2}><planeGeometry args={[2.76, 4.95]} /><shaderMaterial vertexShader={vehicleShadowVertex} fragmentShader={vehicleShadow} transparent depthWrite={false} /></mesh>
    <mesh geometry={model.body}><meshStandardMaterial color={color} roughness={.28} metalness={.4} /></mesh>
    <mesh geometry={model.glass}><meshStandardMaterial color="#263c4e" roughness={.21} metalness={.53} /></mesh>
    <Slab at={[0, 1.031, -.12]} size={[1.15, .042, .79]} color={color} roughness={.29} metalness={.45} />
    <Slab at={[0, .23, 1.77]} size={[1.57, .15, .13]} color="#1c2431" />
    <Slab at={[0, .35, 1.857]} size={[.39, .11, .02]} color="#bfc5c2" />
    {[-1, 1].map((sign) => <group key={sign}>
      <Slab at={[sign * .58, .47, 1.84]} size={[.49, .085, .03]} color="#fe685c" emissive="#e7332b" />
      <Slab at={[sign * .55, .49, -1.79]} size={[.42, .08, .03]} color="#dae7ea" emissive="#c4e2ff" />
      <Slab at={[sign * .86, .71, -.62]} size={[.21, .09, .15]} color={color} />
    </group>)}
    {[-.78, .78].flatMap((x) => [-1.11, 1.12].map((z) => <group key={x + ":" + z} position={[x, .23, z]} rotation-z={Math.PI / 2}>
      <mesh><cylinderGeometry args={[.23, .23, .19, 12]} /><meshStandardMaterial color="#111620" roughness={.91} /></mesh>
      <mesh position-y={x < 0 ? .105 : -.105}><cylinderGeometry args={[.12, .12, .023, 9]} /><meshStandardMaterial color="#78818c" metalness={.67} roughness={.4} /></mesh>
    </group>))}
  </>;
}

function Traffic({ animated }: { animated: boolean }) {
  const away = useRef<Group>(null);
  const inbound = useRef<Group>(null);
  const elapsed = useRef(0);
  useFrame((_, delta) => {
    if (!animated) return;
    elapsed.current += Math.min(delta, .05);
    if (away.current) away.current.position.z = -5 - elapsed.current * 3.2 % 54;
    if (inbound.current) inbound.current.position.z = -49 + elapsed.current * 4.05 % 61;
  });
  return <>
    <group ref={away} position={[2.43, 0, -25]}><Car color="#607d89" /></group>
    <group ref={inbound} position={[-4.7, 0, -35]} rotation-y={Math.PI}><Car color="#77808e" /></group>
    <group position={[4.98, 0, -51]}><Car color="#7c5b4a" /></group>
  </>;
}

function createBracket(width: number, length: number) {
  const halfWidth = width / 2;
  const halfLength = length / 2;
  const reach = Math.min(.25, width * .36);
  const stroke = .026;
  return [-1, 1].flatMap((side) => [-1, 1].map((along) => new Shape([
    new Vector2(side * halfWidth, along * halfLength),
    new Vector2(side * (halfWidth - reach), along * halfLength),
    new Vector2(side * (halfWidth - reach), along * (halfLength - stroke)),
    new Vector2(side * (halfWidth - stroke), along * (halfLength - stroke)),
    new Vector2(side * (halfWidth - stroke), along * (halfLength - reach)),
    new Vector2(side * halfWidth, along * (halfLength - reach)),
  ])));
}

function DetectionRegions({ step, hotspot, onHotspot }: { step: number; hotspot: string | null; onHotspot?: (id: string | null) => void }) {
  const regions = useMemo(() => targets.map((target) => ({ ...target, bracket: createBracket(...target.size) })), []);
  const activeLayer = (target: Target) => step === 3 || step === (target.damage ? 2 : 1);
  function handlePointer(event: ThreeEvent<PointerEvent>, id: string | null) {
    event.stopPropagation();
    onHotspot?.(id);
  }

  return <>{regions.map((target) => {
    const { id, center: [x, z], size: [width, length], damage, bracket } = target;
    const active = hotspot === id;
    const highlight = activeLayer(target) || active;
    const tint = active ? "#f4faff" : damage ? "#ffab77" : "#80e8d6";
    return <group key={id} position={[x, .074, z]}>
      {onHotspot && <mesh rotation-x={-Math.PI / 2} onPointerOver={(event) => handlePointer(event, id)} onPointerOut={(event) => handlePointer(event, null)}>
        <planeGeometry args={[Math.max(1, width), length]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>}
      {highlight && <>
        <mesh position-y={.007} rotation-x={-Math.PI / 2}>
          <shapeGeometry args={[bracket]} />
          <meshBasicMaterial color={tint} />
        </mesh>
        <mesh rotation-x={-Math.PI / 2}><planeGeometry args={[width, length]} /><meshBasicMaterial color={tint} transparent opacity={active ? .16 : .055} depthWrite={false} /></mesh>
      </>}
    </group>;
  })}</>;
}

const skyVertex = `
  varying vec3 vWorld;
  void main() {
    vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const skyFragment = `
  varying vec3 vWorld;
  void main() {
    vec3 ray = normalize(vWorld);
    float above = max(ray.y, 0.);
    vec3 zenith = vec3(.018, .030, .067);
    vec3 haze = vec3(.215, .269, .358);
    vec3 sunset = vec3(.51, .27, .16);
    float focus = pow(max(dot(ray, normalize(vec3(-.51, .025, -.83))), 0.), 15.);
    vec3 horizon = mix(haze, sunset, focus * .65);
    vec3 color = mix(horizon, zenith, smoothstep(0., .58, above));
    color += focus * exp(-above * 12.) * vec3(.065, .041, .025);
    gl_FragColor = vec4(color, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function RoadCamera({ animated, step }: { animated: boolean; step: number }) {
  const { size } = useThree();
  const portrait = size.width / Math.max(1, size.height) < 1.3;
  const target = useRef(new Vector3());
  useFrame(({ camera, pointer }, delta) => {
    const position = camera.position;
    const designX = step === 2 ? 4.5 : 6.4;
    const designY = step === 0 ? 6.15 : 8.05;
    const x = (portrait ? designX * .67 : designX) + (animated ? pointer.x * .32 : 0);
    const y = designY + (portrait ? 1.05 : 0) + (animated ? pointer.y * .17 : 0);
    const z = portrait ? 16.35 : 14.0;
    if (animated) {
      position.x = MathUtils.damp(position.x, x, 5, delta);
      position.y = MathUtils.damp(position.y, y, 5, delta);
      position.z = MathUtils.damp(position.z, z, 5, delta);
    } else position.set(x, y, z);
    const perspective = camera as PerspectiveCamera;
    const nextFov = portrait ? 52 : 46;
    if (perspective.fov !== nextFov) {
      perspective.fov = nextFov;
      perspective.updateProjectionMatrix();
    }
    target.current.set(0, .25, step === 2 ? -4.8 : -9.2);
    camera.lookAt(target.current);
  });
  return null;
}

export default function RoadScene({ step, animated, hotspot, onHotspot }: {
  step: number;
  animated: boolean;
  hotspot: string | null;
  onHotspot?: (id: string | null) => void;
}) {
  return <>
    <fog attach="fog" args={["#6e7c97", 28, 94]} />
    <ambientLight intensity={.68} />
    <hemisphereLight args={["#b8d7fb", "#443b41", 2.1]} />
    <directionalLight color="#ffe4c3" intensity={1.55} position={[-11, 15, -19]} />
    <mesh frustumCulled={false} renderOrder={-1}>
      <sphereGeometry args={[124, 32, 16]} />
      <shaderMaterial vertexShader={skyVertex} fragmentShader={skyFragment} side={BackSide} depthWrite={false} />
    </mesh>
    <RoadCamera animated={animated} step={step} />
    <Roadbed />
    <Streetscape />
    <Traffic animated={animated} />
    <DetectionRegions step={step} hotspot={hotspot} onHotspot={onHotspot} />
  </>;
}

