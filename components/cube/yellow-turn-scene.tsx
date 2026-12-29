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

// Most numbers in this file come from the renders in public/images, so this cube
// looks like the one in the pictures. The yellow is stronger here.

// three.js needs this once before it can draw glowing panels.
RectAreaLightUniformsLib.init();

// How much of the screen the section covers when the turn starts.
// 0 = it only just appears, 1 = it fills the screen. The turn always ends at 1.
const TURN_START = 0.5;

// How quickly the cube follows the scrolling. Lower is softer.
const FOLLOW_SPEED = 12;

// Deeper colours than on the Solve page.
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

// Glowing panels in a dark room. The camera looks at the cube from the front (+z).
const lights: {
  position: Vector;
  size: [number, number];
  intensity: number;
  color: string;
}[] = [
  // Behind and above: lights up the top edges. Not too bright, because the yellow
  // side reflects it and turns white.
  { position: [-1, 7, -5.5], size: [9, 2.2], intensity: 9, color: "#eef3ff" },
  // Tall panels on the left and right.
  { position: [-13, 3.2, 0.5], size: [2.2, 6.5], intensity: 12, color: "#dce7ff" },
  { position: [13, 3.2, -0.5], size: [2.2, 6.5], intensity: 9, color: "#ffe9d2" },
  // Far behind the camera: a little light on the front.
  { position: [1.5, 2.5, 15], size: [7, 2], intensity: 9, color: "#e6ecff" },
  // The main light, above on the left.
  { position: [-3.5, 7, 4], size: [1.8, 1.8], intensity: 38, color: "#fff4e8" },
];
const quarterTurn =
  turnDirection({ face: "up", reverse: false }) * (Math.PI / 2);

function TurningCube() {
  const top = useRef<Group>(null);
  const canvas = useThree((state) => state.gl.domElement);
  const invalidate = useThree((state) => state.invalidate); // "draw a new picture"

  useEffect(() => {
    const redraw = () => invalidate();

    window.addEventListener("scroll", redraw, { passive: true });
    return () => window.removeEventListener("scroll", redraw);
  }, [invalidate]);

  useFrame((state, delta) => {
    const section = canvas.closest("section");
    if (!top.current || !section) return;

    // How much of the screen does the section cover? From 0 to 1.
    const covered =
      1 - section.getBoundingClientRect().top / window.innerHeight;
    const progress = MathUtils.clamp(
      (covered - TURN_START) / (1 - TURN_START),
      0,
      1,
    );

    // Glide to the new angle, so a mouse wheel doesn't make it jump.
    const goal = quarterTurn * progress;
    const rotation = top.current.rotation;
    const step = Math.min(delta, 1 / 30);
    rotation.y = MathUtils.damp(rotation.y, goal, FOLLOW_SPEED, step);

    // Keep drawing until it's there, then rest.
    if (Math.abs(goal - rotation.y) > 0.001) invalidate();
    else rotation.y = goal;
  });

  return (
    <>
      {otherBoxes.map((box) => (
        <Cubie key={box.position.join(",")} box={box} />
      ))}

      {/* The shadow under the yellow side: a black square you see when it turns. */}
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

export default function YellowTurnScene() {
  return (
    // "demand": only draw when something moves, not 60 times a second.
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

      {/* Turned so that you see the orange and blue sides, with yellow on top.
          The turn then brings blue and red to the top row. */}
      <group rotation-y={MathUtils.degToRad(232)} scale={0.4333}>
        <TurningCube />
      </group>
    </Canvas>
  );
}
