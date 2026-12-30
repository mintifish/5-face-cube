"use client";

import { OrbitControls } from "@react-three/drei";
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
import { CubeLights } from "./cube-lights";
import type { CubeState } from "./moves";
import { ViewMenu } from "./view-menu";

const views: Record<Face, { around: number; down: number }> = {
  front: { around: 30, down: 65 },
  right: { around: 120, down: 65 },
  back: { around: 210, down: 65 },
  left: { around: 300, down: 65 },
  up: { around: 15, down: 20 },
  down: { around: 15, down: 160 },
};

export function CubeScene({
  cube,
  setCube,
  selected,
}: {
  cube: CubeState;
  setCube: Dispatch<SetStateAction<CubeState>>;
  selected: string;
}) {
  const [painting, setPainting] = useState(false);

  const [view, setView] = useState<Face | "">("front");
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null);

  function showView(face: Face) {
    const { around, down } = views[face];
    controls.current?.setAzimuthalAngle((around * Math.PI) / 180);
    controls.current?.setPolarAngle((down * Math.PI) / 180);
    setView(face);
  }

  return (
    <div className="absolute inset-0">
      {/* 3D cube */}
      <div className="absolute inset-x-0 top-0 bottom-14">
        <Canvas camera={{ position: [4.1, 3.9, 7.2], fov: 40 }}>
          <CubeLights />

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
      {/* View menu */}
      <ViewMenu value={view} onPick={showView} />
    </div>
  );
}
