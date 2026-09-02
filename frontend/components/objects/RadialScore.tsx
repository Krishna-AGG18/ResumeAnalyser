"use client";

import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Line, useScroll } from "@react-three/drei";
import * as THREE from "three";

export function RadialScore() {
  const groupRef = useRef<THREE.Group>(null);
  const scroll = useScroll();
  const [score, setScore] = useState(0);

  // We map the score (0-82) based on the scroll position around section 08
  useFrame(() => {
    // Let's say score is visible deeply in the scroll (e.g. z = -80)
    // We animate it manually or based on scroll.
    if (scroll.offset > 0.6 && scroll.offset < 0.8) {
       // local progress within this band
       const localProgress = (scroll.offset - 0.6) / 0.2; 
       setScore(Math.min(82, Math.floor(localProgress * 100)));
    }
    
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.005;
    }
  });

  const lines = 60;
  const radius = 3;

  return (
    <group position={[0, 0, 0]}>
      
      {/* Central Score */}
      <Text position={[0, 0, 0]} fontSize={2} color="#ffffff">
        {score}%
      </Text>
      
      {/* Radial lines */}
      <group ref={groupRef}>
        {Array.from({ length: lines }).map((_, i) => {
          const angle = (i / lines) * Math.PI * 2;
          const x1 = Math.cos(angle) * radius;
          const y1 = Math.sin(angle) * radius;
          
          const x2 = Math.cos(angle) * (radius + 0.5 + Math.random() * 1.5);
          const y2 = Math.sin(angle) * (radius + 0.5 + Math.random() * 1.5);
          
          // Make it look like a score visualization (some lines are bright red/blue if score is high)
          const color = i < (score / 100) * lines ? "#4a569d" : "#1a1f35";

          return (
            <Line 
              key={i}
              points={[[x1, y1, 0], [x2, y2, 0]]}
              color={color}
              lineWidth={2}
            />
          );
        })}
      </group>

      {/* Orbiting Metrics */}
      <group>
        <Text position={[4, 2, 0]} fontSize={0.2} color="#a8b2d1">SKILL MATCH 88%</Text>
        <Text position={[-4, 3, 0]} fontSize={0.2} color="#a8b2d1">SEMANTIC SIMILARITY 86%</Text>
        <Text position={[3, -3, 0]} fontSize={0.2} color="#a8b2d1">KEYWORD COVERAGE 81%</Text>
        <Text position={[-3, -2, 0]} fontSize={0.2} color="#a8b2d1">EXPERIENCE 79%</Text>
      </group>
      
    </group>
  );
}
