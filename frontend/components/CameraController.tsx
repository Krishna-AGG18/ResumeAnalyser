"use client";

import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";

export function CameraController() {
  const scroll = useScroll();
  const vec = new THREE.Vector3();

  useFrame((state) => {
    // scroll.offset is a value between 0 and 1
    const offset = scroll.offset;

    // We will build a complex timeline for the camera later.
    // For now, let's do a slow forward movement through the space.
    // Z starts at 10 and moves forward to -100 over the whole scroll.
    state.camera.position.z = THREE.MathUtils.lerp(10, -100, offset);
    
    // Z starts at 10 and moves forward to -150 over the whole scroll.
    state.camera.position.z = THREE.MathUtils.lerp(10, -150, offset);
    
    // We can also add a subtle sway
    state.camera.position.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.5;
    state.camera.position.y = Math.cos(state.clock.elapsedTime * 0.2) * 0.5;
    
    state.camera.lookAt(0, 0, state.camera.position.z - 10);
  });

  return null;
}
