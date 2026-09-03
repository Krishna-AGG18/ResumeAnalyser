"use client";

import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";

export function CameraController() {
  const scroll = useScroll();
  useFrame((state) => {
    // scroll.offset is a value between 0 and 1
    const offset = scroll.offset;

    // We will build a complex timeline for the camera later.
    // For now, let's do a slow forward movement through the space.
    // Z starts at 10 and moves forward to -100 over the whole scroll.
    state.camera.position.z = THREE.MathUtils.lerp(10, -190, offset);
    
    // We can also add a subtle sway
    const chapterShift = Math.sin(offset * Math.PI * 5) * 1.8;
    state.camera.position.x = chapterShift + Math.sin(state.clock.elapsedTime * 0.2) * 0.18;
    state.camera.position.y = Math.cos(state.clock.elapsedTime * 0.2) * 0.18;
    
    state.camera.lookAt(chapterShift * 0.35, 0, state.camera.position.z - 12);
  });

  return null;
}
