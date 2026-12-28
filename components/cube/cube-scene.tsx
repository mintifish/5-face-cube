"use client";

import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Cube } from "./cube";

// The "film set": camera, lights and mouse control. The cube itself is in cube.tsx.
export function CubeScene() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [5, 4, 6.5], fov: 40 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 6, 5]} intensity={1.5} />

        {/* Glowing panels around the cube. You only see them as reflections. */}
        <Environment resolution={256}>
          <Lightformer position={[0, 6, 0]} scale={[8, 8, 1]} intensity={1} />
          <Lightformer position={[0, -6, 0]} scale={[8, 8, 1]} intensity={1} />
          <Lightformer position={[-4, 2, 6]} scale={[5, 5, 1]} intensity={1} />
          <Lightformer position={[7, 2, 0]} scale={[5, 5, 1]} intensity={1} />
          <Lightformer position={[-7, 2, 0]} scale={[5, 5, 1]} intensity={1} />
          <Lightformer position={[4, 2, -6]} scale={[5, 5, 1]} intensity={1} />
        </Environment>

        <Cube />
        <OrbitControls enablePan={false} enableZoom={false} />
      </Canvas>
    </div>
  );
}
