"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Cube } from "./cube";

// The "film set": camera, lights and mouse control. The cube itself is in cube.tsx.
export function CubeScene() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [5, 4, 6.5], fov: 40 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[4, 6, 5]} intensity={3} />
        <directionalLight position={[-6, 3, -4]} intensity={1.5} />
        <Cube />
        <OrbitControls enablePan={false} enableZoom={false} />
      </Canvas>
    </div>
  );
}
