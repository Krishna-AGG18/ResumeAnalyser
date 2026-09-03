"use client";

import { Canvas } from "@react-three/fiber";
import { ScrollControls } from "@react-three/drei";
import { HtmlOverlay } from "./HtmlOverlay";
import { CameraController } from "./CameraController";
import { Suspense } from "react";

// 3D Objects
import { ResumeDocument } from "./objects/ResumeDocument";
import { EmbeddingCloud } from "./objects/EmbeddingCloud";
import { MatchingNetwork } from "./objects/MatchingNetwork";
import { RadialScore } from "./objects/RadialScore";
import { PipelineNodes } from "./objects/PipelineNodes";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function SignalOrbit() {
  const orbitRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!orbitRef.current) return;
    orbitRef.current.rotation.z = state.clock.elapsedTime * 0.12;
    orbitRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.12;
  });

  return (
    <group ref={orbitRef} position={[4.2, 0.5, -1.5]} rotation={[0.4, 0.2, 0]}>
      <mesh>
        <torusGeometry args={[1.45, 0.012, 8, 64]} />
        <meshBasicMaterial color="#b8c7ff" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.05, 0.008, 8, 64]} />
        <meshBasicMaterial color="#6ee7d8" transparent opacity={0.42} />
      </mesh>
      <mesh position={[0, 0, 0.15]}>
        <icosahedronGeometry args={[0.12, 1]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 45 }}
      dpr={[1, 1.5]}
      performance={{ min: 0.5 }}
      gl={{ antialias: true, alpha: false }}
    >
      <color attach="background" args={["#030406"]} />
      
      {/* Ambient lighting */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 10, 5]} intensity={1.5} color="#8892b0" />
      <pointLight position={[-10, 0, -20]} intensity={2} color="#a8b2d1" />
      
      {/* Fog to give depth to the cinematic space */}
      <fog attach="fog" args={["#030406", 10, 80]} />
      
      <Suspense fallback={null}>
        <ScrollControls pages={18} damping={0.16} distance={1.2}>
          
          <CameraController />
          
          {/* HTML overlays that are bound to scroll */}
          <HtmlOverlay />
          
          {/* 3D Content spatially distributed along the Z-axis (camera path) */}
          
          <group position={[0, 0, 0]}>
            <ResumeDocument />
            <SignalOrbit />
          </group>
          
          <group position={[0, 0, -48]}>
            <EmbeddingCloud />
          </group>
          
          <group position={[0, 0, -92]}>
            <MatchingNetwork />
          </group>
          
          <group position={[0, 0, -132]}>
            <RadialScore />
          </group>
          
          <group position={[0, 0, -168]}>
            <PipelineNodes />
          </group>
          
        </ScrollControls>
      </Suspense>
    </Canvas>
  );
}
