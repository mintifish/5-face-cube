"use client";

import { useGLTF, useTexture } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import {
  MathUtils,
  type Group,
  type Mesh,
  type MeshBasicMaterial,
  type MeshStandardMaterial,
  type PerspectiveCamera,
} from "three";

// Settings
const MODEL = "/models/robot-parts.glb";
const DRAWING = "/images/blueprint-lines.webp";
const FOLLOW_SPEED = 10;
const LIFT = 0.9;

// Camera
const topView = { angle: 90, distance: 60, fov: 10.5, x: -0.3, z: -0.6 };
const sideView = { angle: 46, distance: 39, fov: 15.5, x: -0.3, z: -0.3 };
const drawingHeight =
  2 * topView.distance * Math.tan(MathUtils.degToRad(topView.fov / 2));

function moveCamera(camera: PerspectiveCamera, amount: number) {
  const mix = (key: keyof typeof topView) =>
    MathUtils.lerp(topView[key], sideView[key], amount);
  const angle = MathUtils.degToRad(mix("angle"));
  const distance = mix("distance");
  const [x, z] = [mix("x"), mix("z")];

  camera.position.set(
    x,
    distance * Math.sin(angle),
    z + distance * Math.cos(angle),
  );
  camera.up.set(0, Math.cos(angle), -Math.sin(angle));
  camera.lookAt(x, 0, z);
  camera.fov = mix("fov");
  camera.updateProjectionMatrix();
}

// Parts
function Parts({ onReady }: { onReady: () => void }) {
  const { scene } = useGLTF(MODEL, false, false);
  const drawing = useTexture(DRAWING);
  const parts = useRef<Group>(null);
  const lines = useRef<MeshBasicMaterial>(null);
  const mat = useRef<MeshStandardMaterial>(null);
  const progress = useRef<number>(null);
  const canvas = useThree((state) => state.gl.domElement);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const redraw = () => invalidate();

    window.addEventListener("scroll", redraw, { passive: true });
    return () => window.removeEventListener("scroll", redraw);
  }, [invalidate]);

  useEffect(() => {
    invalidate();
    const frame = requestAnimationFrame(onReady);
    return () => cancelAnimationFrame(frame);
  }, [invalidate, onReady]);

  useFrame(({ camera }, delta) => {
    const section = canvas.closest("section");
    if (!section || !parts.current || !lines.current || !mat.current) return;

    const { top, height } = section.getBoundingClientRect();
    const goal = MathUtils.clamp(-top / (height - window.innerHeight), 0, 1);
    const step = Math.min(delta, 1 / 30);
    let now = MathUtils.damp(progress.current ?? goal, goal, FOLLOW_SPEED, step);
    if (Math.abs(goal - now) > 0.0005) invalidate();
    else now = goal;
    progress.current = now;

    for (const part of parts.current.children) {
      const start = MathUtils.mapLinear(part.position.x, -8, 8, 0.1, 0.4);
      const grown = MathUtils.smoothstep(now, start, start + 0.3);
      const opacity = MathUtils.smoothstep(now, start, start + 0.07);

      part.visible = opacity > 0;
      part.scale.y = Math.max(grown, 0.01);
      part.position.y = LIFT * Math.sin(Math.PI * grown);
      for (const child of part.children) {
        const material = (child as Mesh).material as MeshStandardMaterial;
        material.opacity = opacity;
      }
    }

    mat.current.opacity = MathUtils.smoothstep(now, 0.08, 0.4);
    lines.current.opacity = 1 - MathUtils.smoothstep(now, 0.4, 0.65);
    moveCamera(
      camera as PerspectiveCamera,
      MathUtils.smootherstep(now, 0.08, 0.95),
    );
  });

  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.01} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial
          ref={mat}
          color="#0c3486"
          roughness={0.85}
          transparent
          opacity={0}
        />
      </mesh>

      <mesh
        rotation-x={-Math.PI / 2}
        position={[topView.x, 0, topView.z]}
        renderOrder={1}
      >
        <planeGeometry args={[drawingHeight * 1.6, drawingHeight]} />
        <meshBasicMaterial
          ref={lines}
          map={drawing}
          transparent
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <group ref={parts}>
        {scene.children.map((part) => (
          <group key={part.uuid} position={part.position} visible={false}>
            {(part.children.length ? part.children : [part]).map((child) => {
              const { geometry, material, matrix } = child as Mesh;
              const { color, metalness, roughness } =
                material as MeshStandardMaterial;

              return (
                <mesh
                  key={child.uuid}
                  geometry={geometry}
                  matrix={matrix}
                  matrixAutoUpdate={false}
                  renderOrder={2}
                  castShadow
                  receiveShadow
                >
                  <meshStandardMaterial
                    color={color}
                    metalness={metalness}
                    roughness={roughness}
                    side={2}
                    transparent
                  />
                </mesh>
              );
            })}
          </group>
        ))}
      </group>
    </>
  );
}

// Scene
export default function BlueprintScene({ onReady }: { onReady: () => void }) {
  return (
    <Canvas
      frameloop="demand"
      shadows="percentage"
      camera={{ fov: topView.fov, position: [0, topView.distance, 0], far: 200 }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <ambientLight intensity={0.35} />
      <spotLight
        position={[-13, 11.5, -11]}
        angle={0.9}
        penumbra={0.4}
        intensity={1500}
        castShadow
        shadow-mapSize={[4096, 4096]}
        shadow-radius={5}
        shadow-bias={-0.0005}
        shadow-normalBias={0.05}
        shadow-camera-near={4}
        shadow-camera-far={40}
      />
      <directionalLight
        position={[14, 12, 2]}
        intensity={0.5}
        color="#bfd4ff"
      />
      <Suspense fallback={null}>
        <Parts onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(MODEL, false, false);
