"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Line } from "@react-three/drei";
import * as THREE from "three";
import { useScroll } from "@react-three/drei";

export function ResumeDocument() {
  const groupRef = useRef<THREE.Group>(null);
  const typographyRef = useRef<THREE.Group>(null);
  const scroll = useScroll();

  useFrame((state) => {
    if (groupRef.current && typographyRef.current) {
      // Abstract floating motion
      const time = state.clock.elapsedTime;
      groupRef.current.rotation.y = Math.sin(time * 0.1) * 0.1;
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.1;

      // Shatter Effect based on scroll!
      // The hero section is 0 to ~0.15 of the scroll offset.
      // As scroll goes from 0.05 to 0.2, the document shatters outwards.
      const shatterProgress = Math.max(0, (scroll.offset - 0.02) * 8); 
      // Multiplier (8) makes the shatter happen quickly as they scroll past it.

      // Shatter the typography layer
      typographyRef.current.children.forEach((child, i) => {
        // Pseudo-random vector based on index
        const randX = Math.sin(i * 12.5) * 15;
        const randY = Math.cos(i * 8.1) * 15;
        const randZ = Math.sin(i * 3.3) * 20 + 5; // move forward/backward

        // Original positions are essentially 0 on X and Z (relative to their group)
        // We lerp from their initial local transform to the shattered position
        child.position.x = THREE.MathUtils.lerp(child.userData.origX || 0, randX, shatterProgress);
        child.position.y = THREE.MathUtils.lerp(child.userData.origY || 0, (child.userData.origY || 0) + randY, shatterProgress);
        child.position.z = THREE.MathUtils.lerp(0, randZ, shatterProgress);
        
        // Random spin
        child.rotation.x = shatterProgress * randY * 0.1;
        child.rotation.y = shatterProgress * randX * 0.1;
        child.rotation.z = shatterProgress * randZ * 0.1;
        
        // Fade out as it shatters
        if ((child as any).material) {
           (child as any).material.opacity = Math.max(0, 1 - shatterProgress * 0.8);
           (child as any).material.transparent = true;
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* The geometric boundaries of the document */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[3.5, 5]} />
        <meshBasicMaterial color="#030406" opacity={0.6} transparent depthWrite={false} />
      </mesh>
      
      {/* Grid structure (the "lines" of the sheet) */}
      <gridHelper args={[4, 20, '#1a1f35', '#0f1322']} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.01]} />
      
      {/* Typography layer (we will shatter these individual children) */}
      <group ref={typographyRef} position={[-1.3, 0, 0]}>
        <Text userData={{ origY: 1.8, origX: 0 }} position={[0, 1.8, 0]} fontSize={0.25} color="#ffffff" anchorX="left">
          MACHINE LEARNING ENGINEER
        </Text>
        <Text userData={{ origY: 1.5, origX: 0 }} position={[0, 1.5, 0]} fontSize={0.08} color="#a8b2d1" anchorX="left">
          NATURAL LANGUAGE PROCESSING • EMBEDDINGS • GRAPH NETWORKS
        </Text>
        
        <Text userData={{ origY: 1.0, origX: 0 }} position={[0, 1.0, 0]} fontSize={0.12} color="#8892b0" anchorX="left">
          EXPERIENCE
        </Text>
        
        <Text userData={{ origY: 0.7, origX: 0 }} position={[0, 0.7, 0]} fontSize={0.09} color="#ffffff" anchorX="left">
          Senior Backend Developer
        </Text>
        <Text userData={{ origY: 0.5, origX: 0 }} position={[0, 0.5, 0]} fontSize={0.07} color="#5e667e" anchorX="left">
          Designed and built distributed microservices.
        </Text>

        <Text userData={{ origY: 0.0, origX: 0 }} position={[0, 0.0, 0]} fontSize={0.09} color="#ffffff" anchorX="left">
          Data Scientist
        </Text>
        <Text userData={{ origY: -0.2, origX: 0 }} position={[0, -0.2, 0]} fontSize={0.07} color="#5e667e" anchorX="left">
          Trained sentence-transformers for semantic search.
        </Text>

        <Text userData={{ origY: -0.9, origX: 0 }} position={[0, -0.9, 0]} fontSize={0.12} color="#8892b0" anchorX="left">
          SKILLS
        </Text>

        <Text userData={{ origY: -1.2, origX: 0 }} position={[0, -1.2, 0]} fontSize={0.08} color="#ffffff" anchorX="left">
          Python • Node.js • TypeScript • PyTorch • MongoDB
        </Text>
      </group>

      {/* Floating particles/labels surrounding the document */}
      <FloatingLabels />
    </group>
  );
}

function FloatingLabels() {
  const groupRef = useRef<THREE.Group>(null);
  const scroll = useScroll();
  const labels = ["Python", "Node.js", "React", "MongoDB", "Experience", "Projects", "Education", "AWS", "Docker", "SBERT", "TF-IDF", "NER"];
  
  useFrame((state) => {
      if (groupRef.current) {
          // As user scrolls, these fly rapidly past the camera (Z increases)
          // Creating a "data tunnel" effect
          const tunnelProgress = scroll.offset * 150;
          groupRef.current.position.z = tunnelProgress;
      }
  });

  return (
    <group ref={groupRef}>
      {labels.map((label, i) => {
        const radius = 3 + Math.random() * 4;
        const angle = (i / labels.length) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const y = (Math.random() - 0.5) * 8;
        // Distribute them far back along the Z axis so they fly past continuously
        const z = -Math.random() * 20; 
        
        return (
          <Text key={label} position={[x, y, z]} fontSize={0.12} color="#454c61" opacity={0.8} transparent>
            {label}
          </Text>
        );
      })}
      
      {/* Add duplicate layer further back for continuity */}
      {labels.map((label, i) => {
        const radius = 3 + Math.random() * 4;
        const angle = (i / labels.length) * Math.PI * 2 + Math.PI; // offset angle
        const x = Math.cos(angle) * radius;
        const y = (Math.random() - 0.5) * 8;
        const z = -20 - Math.random() * 30; // Further back
        
        return (
          <Text key={label + "_2"} position={[x, y, z]} fontSize={0.15} color="#30364d" opacity={0.6} transparent>
            {label}
          </Text>
        );
      })}
    </group>
  );
}
