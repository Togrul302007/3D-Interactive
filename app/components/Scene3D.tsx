"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, MeshWobbleMaterial, ContactShadows } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { useControls } from "leva";

function InteractiveMesh() {
  const meshRef = useRef<THREE.Mesh>(null!);

  // Leva Paneli - Tapşırığın Configurator Tələbi
  const { color, wireframe, roughness, metalness, speed } = useControls("3D Configurator", {
    color: "#2563eb",
    wireframe: false,
    roughness: { value: 0.2, min: 0, max: 1 },
    metalness: { value: 0.8, min: 0, max: 1 },
    speed: { value: 2, min: 0, max: 10 },
  });

  // Cursor / Mouse Motion Interaction - Sichan ile rotasiya
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(t / 4) * 0.3;
    meshRef.current.rotation.y = Math.cos(t / 2) * 0.3 + state.pointer.x * 0.5;
  });

  return (
    <Float speed={speed} rotationIntensity={1.5} floatIntensity={2}>
      <mesh ref={meshRef} castShadow receiveShadow scale={1.8}>
        {/* Torus Knot Geometry */}
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <MeshWobbleMaterial
          color={color}
          wireframe={wireframe}
          roughness={roughness}
          metalness={metalness}
          factor={0.4}
          speed={speed}
        />
      </mesh>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 2]} // Mobile Performance Lens (Pixel ratio limit 2x)
      gl={{ powerPreference: "high-performance", antialias: true }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#2563eb" />

      <InteractiveMesh />

      <ContactShadows position={[0, -2, 0]} opacity={0.6} scale={10} blur={1.5} far={4} />
      <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} />
    </Canvas>
  );
}