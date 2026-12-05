'use client';
import { useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei/core/Float';
import * as THREE from 'three';

const BLUE = '#3B82F6', CYAN = '#22D3EE', VIOLET = '#8B5CF6';
type V3 = [number, number, number];

function Glass({ position, color, size, speed }: { position: V3; color: string; size: number; speed: number }) {
  return (
    <Float speed={speed} rotationIntensity={1.4} floatIntensity={1.2}>
      <mesh position={position}>
        <boxGeometry args={[size, size, size]} />
        <meshPhysicalMaterial color={color} transparent opacity={0.5} roughness={0.1} clearcoat={1} />
      </mesh>
    </Float>
  );
}
function Wire({ position, color, kind, size, speed }: { position: V3; color: string; kind: 'ico' | 'octa'; size: number; speed: number }) {
  return (
    <Float speed={speed} rotationIntensity={1} floatIntensity={0.8}>
      <mesh position={position}>
        {kind === 'ico' ? <icosahedronGeometry args={[size, 1]} /> : <octahedronGeometry args={[size]} />}
        <meshBasicMaterial color={color} wireframe transparent opacity={0.55} />
      </mesh>
    </Float>
  );
}
function Orb({ position, color, size }: { position: V3; color: string; size: number }) {
  return (
    <Float speed={1.5} floatIntensity={1.5}>
      <mesh position={position}>
        <sphereGeometry args={[size, 24, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.3} />
      </mesh>
    </Float>
  );
}
function Orbit() {
  const r = useRef<THREE.Mesh>(null);
  useFrame((_, d) => { if (r.current) r.current.rotation.z += d * 0.12; });
  return (
    <mesh ref={r} rotation={[1.2, 0, 0]}>
      <torusGeometry args={[3.5, 0.012, 8, 128]} />
      <meshBasicMaterial color={CYAN} transparent opacity={0.35} />
    </mesh>
  );
}
function Particles() {
  const g = useRef<THREE.Points>(null);
  const pos = useMemo(() => {
    const a = new Float32Array(90 * 3);
    for (let i = 0; i < 90; i++) {
      const t = Math.random() * 6.28, r = 3.3 + Math.random() * 1.4;
      a[i * 3] = Math.cos(t) * r; a[i * 3 + 1] = Math.sin(t) * r * 0.9; a[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    return a;
  }, []);
  useFrame((_, d) => { if (g.current) g.current.rotation.z += d * 0.04; });
  return (
    <points ref={g}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
      <pointsMaterial color="#7aa8ff" size={0.05} transparent opacity={0.7} />
    </points>
  );
}
function Neural({ position }: { position: V3 }) {
  const { pts, geo } = useMemo(() => {
    const pts = Array.from({ length: 8 }, () => new THREE.Vector3((Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 1.4, Math.random() - 0.5));
    const l: THREE.Vector3[] = [];
    pts.forEach((a, i) => pts.forEach((b, j) => { if (j > i && a.distanceTo(b) < 1.3) l.push(a, b); }));
    return { pts, geo: new THREE.BufferGeometry().setFromPoints(l) };
  }, []);
  return (
    <Float speed={1} floatIntensity={0.8}>
      <group position={position}>
        {pts.map((p, i) => (<mesh key={i} position={p}><sphereGeometry args={[0.05, 10, 10]} /><meshBasicMaterial color={CYAN} /></mesh>))}
        <lineSegments geometry={geo}><lineBasicMaterial color={BLUE} transparent opacity={0.6} /></lineSegments>
      </group>
    </Float>
  );
}
function Code({ text, position, color }: { text: string; position: V3; color: string }) {
  const map = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 64;
    const g = c.getContext('2d')!;
    g.font = '28px monospace'; g.fillStyle = color; g.fillText(text, 8, 40);
    return new THREE.CanvasTexture(c);
  }, [text, color]);
  return (
    <Float speed={1.2} floatIntensity={0.6}>
      <sprite position={position} scale={[2.4, 0.6, 1]}><spriteMaterial map={map} transparent opacity={0.7} /></sprite>
    </Float>
  );
}
/** Camera parallax and a cursor-following light. */
function Rig() {
  const l = useRef<THREE.PointLight>(null);
  useFrame(({ pointer, camera }) => {
    camera.position.x += (pointer.x * 0.5 - camera.position.x) * 0.05;
    camera.position.y += (pointer.y * 0.3 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
    if (l.current) { l.current.position.x = pointer.x * 8; l.current.position.y = pointer.y * 5; }
  });
  return (
    <>
      <ambientLight intensity={0.6} color="#8899cc" />
      <pointLight ref={l} color={CYAN} intensity={2.4} distance={40} position={[5, 3, 6]} />
      <pointLight color={VIOLET} intensity={2} distance={40} position={[-5, -2, 5]} />
    </>
  );
}

interface Props { active: boolean; reduced: boolean; eventSource: RefObject<HTMLElement> }

/** Accents around the portrait only; nothing sits behind the introduction text. */
export default function HeroScene({ active, reduced, eventSource }: Props) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 10], fov: 50 }}
      gl={{ alpha: true, antialias: true }}
      frameloop={active && !reduced ? 'always' : 'demand'}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      eventSource={eventSource as any}
      eventPrefix="client"
    >
      <Rig />
      <Glass position={[3.3, 2.7, -1]} color={BLUE} size={0.9} speed={1.2} />
      <Glass position={[-3.4, -2, 0]} color={VIOLET} size={0.6} speed={1.6} />
      <Wire position={[-3.3, 2.8, -1]} color={CYAN} kind="ico" size={0.9} speed={1} />
      <Wire position={[3.5, -2.4, -1]} color={BLUE} kind="octa" size={0.6} speed={1.3} />
      <Orb position={[3.7, 0.3, 1]} color={CYAN} size={0.22} />
      <Orb position={[-3.7, 0.6, 1]} color={VIOLET} size={0.16} />
      <Neural position={[-3.5, -0.6, -1]} />
      <Orbit />
      <Particles />
      <Code text="model.fit()" position={[-3.6, -3.1, -2]} color={CYAN} />
      <Code text="SELECT *" position={[3.4, 3.6, -2]} color={VIOLET} />
    </Canvas>
  );
}
