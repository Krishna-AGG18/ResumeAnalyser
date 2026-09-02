"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Line } from "@react-three/drei";
import * as THREE from "three";

export function PipelineNodes() {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = [
    "PARSING",
    "PREPROCESSING",
    "SECTION DETECTION",
    "NER",
    "SKILL EXTRACTION",
    "EMBEDDINGS",
    "SEMANTIC MATCHING",
    "SKILL GAP",
    "SCORING",
    "RECOMMENDATIONS"
  ];

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 2;
    }
  });

  return (
    <group ref={groupRef} position={[0, -20, 0]}>
      {nodes.map((node, i) => {
        const x = (i % 2 === 0) ? -15 : 15;
        const y = -i * 8;
        const z = -i * 5;

        // Path definitions for the animated data packets
        const pathPoints = i < nodes.length - 1 ? [
          new THREE.Vector3(0, -1.5, 0),
          new THREE.Vector3(0, -4, 0),
          new THREE.Vector3((i % 2 === 0) ? 30 : -30, -4, -5),
          new THREE.Vector3((i % 2 === 0) ? 30 : -30, -6.5, -5)
        ] : [];

        return (
          <group key={node} position={[x, y, z]}>
            {/* Box Node */}
            <mesh>
              <boxGeometry args={[10, 3, 1]} />
              <meshBasicMaterial color="#030406" opacity={0.8} transparent />
              <lineSegments>
                <edgesGeometry args={[new THREE.BoxGeometry(10, 3, 1)]} />
                <lineBasicMaterial color="#30364d" />
              </lineSegments>
            </mesh>
            <Text position={[0, 0, 0.6]} fontSize={0.8} color="#a8b2d1" letterSpacing={0.1}>
              {node}
            </Text>
            
            {/* Connecting lines to next node */}
            {i < nodes.length - 1 && (
              <>
                <Line 
                  points={pathPoints} 
                  color="#a8b2d1"
                  lineWidth={2}
                  opacity={0.4}
                  transparent
                />
                <DataPacket pathPoints={pathPoints} delay={i * 0.5} />
                <DataPacket pathPoints={pathPoints} delay={i * 0.5 + 1} />
                <DataPacket pathPoints={pathPoints} delay={i * 0.5 + 2} />
              </>
            )}
          </group>
        );
      })}
    </group>
  );
}

// Small glowing cube that travels along a set of Vector3 points
function DataPacket({ pathPoints, delay }: { pathPoints: THREE.Vector3[], delay: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Create a curve from the points
  const curve = useMemo(() => new THREE.CatmullRomCurve3(pathPoints), [pathPoints]);

  useFrame((state) => {
    if (meshRef.current) {
      // Loop from 0 to 1 based on time and delay
      const t = ((state.clock.elapsedTime + delay) * 0.3) % 1;
      
      const point = curve.getPoint(t);
      meshRef.current.position.copy(point);
    }
  });

  return (
    <mesh ref={meshRef}>
      {/* Larger glowing cube */}
      <boxGeometry args={[0.8, 0.8, 0.8]} />
      <meshBasicMaterial color="#ffffff" toneMapped={false} />
      
      {/* Add a subtle glow/halo around the packet */}
      <mesh>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshBasicMaterial color="#4a569d" transparent opacity={0.5} depthWrite={false} />
      </mesh>
    </mesh>
  );
}
