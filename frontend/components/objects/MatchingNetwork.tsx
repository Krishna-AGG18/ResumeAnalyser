"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Line } from "@react-three/drei";
import * as THREE from "three";
import { useScroll } from "@react-three/drei";

export function MatchingNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const scroll = useScroll();
  
  // We'll create two columns of nodes: Resume vs Job Description
  const resumeSkills = ["Python", "Node.js", "Express", "MongoDB", "React"];
  const jobSkills = ["Node.js", "Express", "MongoDB", "Docker", "AWS"];
  
  // Mapping of matches
  const matches = [
    { from: 1, to: 0 }, // Node.js -> Node.js
    { from: 2, to: 1 }, // Express -> Express
    { from: 3, to: 2 }, // MongoDB -> MongoDB
  ];

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      const matchProgress = THREE.MathUtils.clamp((scroll.offset - 0.42) * 3.5, 0, 1);
      groupRef.current.position.x = Math.sin(matchProgress * Math.PI) * 0.3;
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(0.82, 1, matchProgress));
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      
      {/* Resume Nodes (Left) */}
      <group position={[-5, 0, 0]}>
        <Text position={[0, 3, 0]} fontSize={0.3} color="#a8b2d1" letterSpacing={0.1}>RESUME</Text>
        {resumeSkills.map((skill, i) => (
          <group key={`r-${skill}`} position={[0, 1 - i * 1.5, 0]}>
            <mesh>
              <sphereGeometry args={[0.1, 8, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <Text position={[-0.3, 0, 0]} fontSize={0.2} color="#ffffff" anchorX="right">
              {skill}
            </Text>
          </group>
        ))}
      </group>

      {/* Job Nodes (Right) */}
      <group position={[5, 0, 0]}>
        <Text position={[0, 3, 0]} fontSize={0.3} color="#a8b2d1" letterSpacing={0.1}>JOB DESCRIPTION</Text>
        {jobSkills.map((skill, i) => (
          <group key={`j-${skill}`} position={[0, 1 - i * 1.5, 0]}>
            <mesh>
              <sphereGeometry args={[0.1, 8, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <Text position={[0.3, 0, 0]} fontSize={0.2} color="#ffffff" anchorX="left">
              {skill}
            </Text>
          </group>
        ))}
      </group>

      {/* Connection Lines for Matches */}
      {matches.map((match, idx) => {
        const startY = 1 - match.from * 1.5;
        const endY = 1 - match.to * 1.5;
        return (
          <Line 
            key={`match-${idx}`}
            points={[[-4.9, startY, 0], [4.9, endY, 0]]}
            color="#4a569d"
            lineWidth={2}
            transparent
            opacity={0.8}
          />
        );
      })}
    </group>
  );
}
