"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { MathUtils, type Group } from "three";
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
import { Cubie } from "./cube";
import {
  isOnFace,
  solvedBoxes,
  turnDirection,
  type Colors,
  type Vector,
} from "./moves";

RectAreaLightUniformsLib.init();

// Settings
const TURN_START = 0.5;

const FOLLOW_SPEED = 12;

// Colours
const colors: Colors = {
  up: "#ffdd00",
  down: "#f2f1ec",
  front: "#008a3a",
  back: "#0b46c4",
  right: "#ff5a00",
  left: "#c4081a",
};
const boxes = solvedBoxes.map((box) => ({ ...box, colors }));
const topBoxes = boxes.filter((box) => isOnFace(box, "up"));
const otherBoxes = boxes.filter((box) => !isOnFace(box, "up"));

// Lights
const lights: {
  position: Vector;
  size: [number, number];
  intensity: number;
  color: string;
}[] = [
  { position: [-1, 7, -5.5], size: [9, 2.2], intensity: 9, color: "#eef3ff" },
  { position: [-13, 3.2, 0.5], size: [2.2, 6.5], intensity: 12, color: "#dce7ff" },
  { position: [13, 3.2, -0.5], size: [2.2, 6.5], intensity: 9, color: "#ffe9d2" },
  { position: [1.5, 2.5, 15], size: [7, 2], intensity: 9, color: "#e6ecff" },
  { position: [-3.5, 7, 4], size: [1.8, 1.8], intensity: 38, color: "#fff4e8" },
];
const quarterTurn =
  turnDirection({ face: "up", reverse: false }) * (Math.PI / 2);

// Turning cube
function TurningCube() {
  const top = useRef<Group>(null);
  const canvas = useThree((state) => state.gl.domElement);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const redraw = () => invalidate();

    window.addEventListener("scroll", redraw, { passive: true });
    return () => window.removeEventListener("scroll", redraw);
  }, [invalidate]);

  useFrame((state, delta) => {
    const section = canvas.closest("section");
    if (!top.current || !section) return;

    const covered =
      1 - section.getBoundingClientRect().top / window.innerHeight;
    const progress = MathUtils.clamp(
      (covered - TURN_START) / (1 - TURN_START),
      0,
      1,
    );

    const goal = quarterTurn * progress;
    const rotation = top.current.rotation;
    const step = Math.min(delta, 1 / 30);
    rotation.y = MathUtils.damp(rotation.y, goal, FOLLOW_SPEED, step);

    if (Math.abs(goal - rotation.y) > 0.001) invalidate();
    else rotation.y = goal;
  });

  return (
    <>
      {otherBoxes.map((box) => (
        <Cubie key={box.position.join(",")} box={box} />
      ))}

      <mesh position-y={0.4955} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[2.78, 2.78]} />
        <meshBasicMaterial color="#050506" />
      </mesh>

      <group ref={top}>
        {topBoxes.map((box) => (
          <Cubie key={box.position.join(",")} box={box} />
        ))}
      </group>
    </>
  );
}

// Scene
export default function YellowTurnScene() {
  return (
    <Canvas
      frameloop="demand"
      camera={{ position: [0, 3, 5.65], fov: 22 }}
      style={{ pointerEvents: "none" }}
    >
      {lights.map(({ position, size, intensity, color }) => (
        <rectAreaLight
          key={position.join(",")}
          position={position}
          width={size[0]}
          height={size[1]}
          intensity={intensity}
          color={color}
          onUpdate={(light) => light.lookAt(0, 0, 0)}
        />
      ))}

      <group rotation-y={MathUtils.degToRad(232)} scale={0.4333}>
        <TurningCube />
      </group>
    </Canvas>
  );
}
