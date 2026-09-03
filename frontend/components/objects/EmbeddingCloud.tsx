"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useScroll, Text } from "@react-three/drei";

export function EmbeddingCloud() {
  const pointsRef = useRef<THREE.Points>(null);
  const scroll = useScroll();
  
  // Generate 5000 random points for the embedding space
  const particlesCount = 2600;
  
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(particlesCount * 3);
    const colors = new Float32Array(particlesCount * 3);
    
    // We'll create a few "clusters"
    const centers = [
      new THREE.Vector3(5, 5, -20),
      new THREE.Vector3(-8, -2, -25),
      new THREE.Vector3(2, -6, -30),
      new THREE.Vector3(-5, 6, -18)
    ];

    const baseColors = [
      new THREE.Color("#4a569d"), // Blueish
      new THREE.Color("#a8b2d1"), // Light blue
      new THREE.Color("#30364d"), // Dark
      new THREE.Color("#5e667e")  // Grey
    ];

    for (let i = 0; i < particlesCount; i++) {
      const seed = (i * 9301 + 49297) % 233280 / 233280;
      const clusterIdx = Math.floor(seed * centers.length);
      const center = centers[clusterIdx];
      
      // Random position around cluster center
      const r = 4 * ((i * 17) % 101) / 100;
      const theta = 2 * Math.PI * (((i * 47) % 997) / 997);
      const phi = Math.acos(2 * (((i * 71) % 991) / 991) - 1);
      
      const x = center.x + r * Math.sin(phi) * Math.cos(theta);
      const y = center.y + r * Math.sin(phi) * Math.sin(theta);
      const z = center.z + r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Assign color based on cluster
      const color = baseColors[clusterIdx];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    return [positions, colors];
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      // Slow drift
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      
      // Depending on scroll, we can expand or collapse the cloud
      // e.g. section 04 is around scroll.offset 0.3
      const scale = THREE.MathUtils.lerp(1, 1.5, scroll.offset);
      pointsRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} count={particlesCount} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} count={particlesCount} array={colors} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial 
          size={0.1} 
          vertexColors 
          transparent 
          opacity={0.6} 
          sizeAttenuation 
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
      
      {/* Cluster Labels */}
      <Text position={[5, 5, -20]} fontSize={0.4} color="#ffffff">Backend / Node.js</Text>
      <Text position={[-8, -2, -25]} fontSize={0.4} color="#ffffff">Data Science / ML</Text>
      <Text position={[2, -6, -30]} fontSize={0.4} color="#ffffff">DevOps / Cloud</Text>
      <Text position={[-5, 6, -18]} fontSize={0.4} color="#ffffff">Frontend / React</Text>
    </group>
  );
}
