"use client";

import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import {
  useRef,
  useState,
  type ComponentRef,
  type Dispatch,
  type SetStateAction,
} from "react";
import type { Face } from "./colors";
import { Cube } from "./cube";
import type { CubeState } from "./moves";
import { ViewMenu } from "./view-menu";

// Where the camera goes for each view, in degrees.
// around: 0 is straight in front of green. down: 0 is straight above the cube.
// The extra 30 degrees keep a second side in view, so the cube still looks 3D.
const views: Record<Face, { around: number; down: number }> = {
  front: { around: 30, down: 65 },
  right: { around: 120, down: 65 },
  back: { around: 210, down: 65 },
  left: { around: 300, down: 65 },
  up: { around: 15, down: 20 },
  down: { around: 15, down: 160 },
};

// The "film set": camera, lights and mouse control. The cube itself is in cube.tsx.
export function CubeScene({
  cube,
  setCube,
  selected,
}: {
  cube: CubeState;
  setCube: Dispatch<SetStateAction<CubeState>>;
  selected: string;
}) {
  // Dragging on the cube paints. Dragging next to it spins the cube.
  const [painting, setPainting] = useState(false);

  const [view, setView] = useState<Face | "">("front");
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null);

  // The controls glide to the new angle by themselves.
  function showView(face: Face) {
    const { around, down } = views[face];
    controls.current?.setAzimuthalAngle((around * Math.PI) / 180);
    controls.current?.setPolarAngle((down * Math.PI) / 180);
    setView(face);
  }

  return (
    <div className="absolute inset-0">
      {/* bottom-14 leaves room for the menu. */}
      <div className="absolute inset-x-0 top-0 bottom-14">
        <Canvas camera={{ position: [4.1, 3.9, 7.2], fov: 40 }}>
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

          <Cube
            cube={cube}
            setCube={setCube}
            selected={selected}
            painting={painting}
            setPainting={setPainting}
          />
          <OrbitControls
            ref={controls}
            enabled={!painting}
            enablePan={false}
            enableZoom={false}
            onStart={() => setView("")}
          />
        </Canvas>
      </div>
      <ViewMenu value={view} onPick={showView} />
    </div>
  );
}
