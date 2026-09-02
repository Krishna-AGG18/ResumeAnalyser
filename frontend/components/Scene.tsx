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

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 45 }}
      dpr={[1, 2]}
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
        <ScrollControls pages={17} damping={0.2} distance={1.2}>
          
          <CameraController />
          
          {/* HTML overlays that are bound to scroll */}
          <HtmlOverlay />
          
          {/* 3D Content spatially distributed along the Z-axis (camera path) */}
          
          <group position={[0, 0, 0]}>
            <ResumeDocument />
          </group>
          
          <group position={[0, 0, -45]}>
            <EmbeddingCloud />
          </group>
          
          <group position={[0, 0, -80]}>
            <MatchingNetwork />
          </group>
          
          <group position={[0, 0, -110]}>
            <RadialScore />
          </group>
          
          <group position={[0, 0, -145]}>
            <PipelineNodes />
          </group>
          
        </ScrollControls>
      </Suspense>
    </Canvas>
  );
}
