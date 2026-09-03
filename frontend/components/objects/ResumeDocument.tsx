"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges, RoundedBox, Text, useScroll } from "@react-three/drei";
import * as THREE from "three";

const sections = [
  { label: "EXPERIENCE", y: 0.95, width: 1.9 },
  { label: "PROJECTS", y: 0.08, width: 1.65 },
  { label: "EDUCATION", y: -0.8, width: 1.55 },
  { label: "SKILLS", y: -1.65, width: 1.25 },
];

export function ResumeDocument() {
  const groupRef = useRef<THREE.Group>(null);
  const contentRef = useRef<THREE.Group>(null);
  const scroll = useScroll();

  useFrame((state) => {
    if (!groupRef.current || !contentRef.current) return;
    const time = state.clock.elapsedTime;
    const shatter = THREE.MathUtils.clamp((scroll.offset - 0.08) * 5, 0, 1);
    groupRef.current.rotation.y = Math.sin(time * 0.18) * 0.08;
    groupRef.current.rotation.x = Math.cos(time * 0.14) * 0.025;
    groupRef.current.position.y = Math.sin(time * 0.55) * 0.08;
    contentRef.current.children.forEach((child, index) => {
      const direction = index % 2 === 0 ? 1 : -1;
      child.position.x = THREE.MathUtils.lerp(0, direction * (1.4 + index * 0.18), shatter);
      child.position.z = THREE.MathUtils.lerp(0, Math.sin(index * 2.3) * 2.4, shatter);
      child.rotation.z = shatter * direction * 0.35;
    });
  });

  return (
    <group ref={groupRef}>
      <RoundedBox args={[3.7, 5.2, 0.16]} radius={0.12} smoothness={2} position={[0, 0, -0.12]}>
        <meshBasicMaterial color="#0a0d16" transparent opacity={0.92} />
        <Edges color="#8ea5ff" threshold={15} opacity={0.42} transparent />
      </RoundedBox>
      <DocumentGlow />
      <ScanBeam />
      <SectionRails />
      <group ref={contentRef} position={[-1.35, 0, 0.08]}>
        <Text position={[0, 1.85, 0]} fontSize={0.24} color="#f4f6ff" anchorX="left">MACHINE LEARNING ENGINEER</Text>
        <Text position={[0, 1.54, 0]} fontSize={0.065} color="#91a5f4" anchorX="left">NLP / EMBEDDINGS / GRAPH NETWORKS</Text>
        <Text position={[0, 1.12, 0]} fontSize={0.1} color="#6ee7d8" anchorX="left">01  EXPERIENCE</Text>
        <Text position={[0, 0.8, 0]} fontSize={0.085} color="#e4e8f7" anchorX="left">SENIOR BACKEND DEVELOPER</Text>
        <Text position={[0, 0.6, 0]} fontSize={0.058} color="#65708c" anchorX="left">DISTRIBUTED SYSTEMS / SEMANTIC SEARCH</Text>
        <Text position={[0, 0.2, 0]} fontSize={0.1} color="#6ee7d8" anchorX="left">02  PROJECTS</Text>
        <Text position={[0, -0.12, 0]} fontSize={0.085} color="#e4e8f7" anchorX="left">RESUME INTELLIGENCE ENGINE</Text>
        <Text position={[0, -0.32, 0]} fontSize={0.058} color="#65708c" anchorX="left">PYTHON / NODE / SENTENCE TRANSFORMERS</Text>
        <Text position={[0, -0.75, 0]} fontSize={0.1} color="#6ee7d8" anchorX="left">03  EDUCATION</Text>
        <Text position={[0, -1.08, 0]} fontSize={0.085} color="#e4e8f7" anchorX="left">COMPUTER SCIENCE / NLP RESEARCH</Text>
        <Text position={[0, -1.58, 0]} fontSize={0.1} color="#6ee7d8" anchorX="left">04  SKILLS</Text>
        <Text position={[0, -1.9, 0]} fontSize={0.07} color="#e4e8f7" anchorX="left">PYTHON  NODE.JS  REACT  MONGODB</Text>
      </group>
      <DataGlyphs />
    </group>
  );
}

function DocumentGlow() {
  return (
    <mesh position={[0, 0, -0.24]} scale={[1.08, 1.06, 1]}>
      <planeGeometry args={[3.7, 5.2]} />
      <meshBasicMaterial color="#263b83" transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );
}

function ScanBeam() {
  const beamRef = useRef<THREE.Mesh>(null);
  const scroll = useScroll();

  useFrame((state) => {
    if (!beamRef.current) return;
    const progress = THREE.MathUtils.clamp((scroll.offset - 0.015) * 4.2, 0, 1);
    beamRef.current.position.y = THREE.MathUtils.lerp(2.3, -2.3, progress);
    const material = beamRef.current.material as THREE.MeshBasicMaterial;
    material.opacity = scroll.offset < 0.3 ? 0.52 + Math.sin(state.clock.elapsedTime * 7) * 0.12 : 0;
  });

  return (
    <mesh ref={beamRef} position={[0, 2.3, 0.17]}>
      <planeGeometry args={[3.45, 0.035]} />
      <meshBasicMaterial color="#6ee7d8" transparent opacity={0.6} toneMapped={false} />
    </mesh>
  );
}

function SectionRails() {
  return (
    <group position={[0, 0, 0.02]}>
      {sections.map((section, index) => (
        <group key={section.label} position={[0, section.y, 0]}>
          <mesh position={[-0.68, 0, 0]}>
            <boxGeometry args={[section.width, 0.012, 0.012]} />
            <meshBasicMaterial color={index === 0 ? "#6ee7d8" : "#425078"} transparent opacity={0.75} />
          </mesh>
          <Text position={[1.3, 0, 0]} fontSize={0.055} color="#596784" anchorX="right">{section.label}</Text>
        </group>
      ))}
    </group>
  );
}

function DataGlyphs() {
  const groupRef = useRef<THREE.Group>(null);
  const glyphs = useMemo(() => [
    { text: "PY", position: [-2.65, 1.6, 0.2] as [number, number, number], color: "#91a5f4" },
    { text: "NER", position: [2.55, 0.72, -0.2] as [number, number, number], color: "#6ee7d8" },
    { text: "SBERT", position: [-2.7, -0.75, -0.5] as [number, number, number], color: "#91a5f4" },
    { text: "→", position: [2.45, -1.5, 0.3] as [number, number, number], color: "#e4e8f7" },
  ], []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.05;
    groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.25) * 0.015;
  });

  return (
    <group ref={groupRef}>
      {glyphs.map((glyph) => (
        <group key={glyph.text} position={glyph.position}>
          <mesh>
            <icosahedronGeometry args={[0.11, 0]} />
            <meshBasicMaterial color={glyph.color} wireframe transparent opacity={0.8} />
          </mesh>
          <Text position={[0.17, 0, 0]} fontSize={0.075} color={glyph.color} anchorX="left">{glyph.text}</Text>
        </group>
      ))}
    </group>
  );
}
