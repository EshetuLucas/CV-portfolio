"use client";

/**
 * ParticleField — lightweight Three.js particle system for the hero section.
 * Uses @react-three/fiber so it integrates cleanly with React.
 * Reacts to cursor position for an interactive feel.
 * Kept minimal for 60fps on mid-range devices.
 */

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMousePosition } from "@/hooks/useMousePosition";

// ─── Particle mesh ────────────────────────────────────────────────────────────
function Particles({ count = 1200 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null!);
  const mouse = useMousePosition();

  // Generate random particle positions once
  const [positions, randoms] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const rnd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * 20; // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10; // z
      rnd[i] = Math.random(); // random seed per particle
    }
    return [pos, rnd];
  }, [count]);

  // Animate: slow drift + mouse parallax
  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const t = clock.getElapsedTime();
    // Gentle rotation + mouse influence
    mesh.rotation.y = (mouse.x - 0.5) * 0.3 + t * 0.012;
    mesh.rotation.x = (mouse.y - 0.5) * -0.15;

    // Update individual particle y positions for a floating effect
    const positions = mesh.geometry.attributes.position
      .array as Float32Array;
    for (let i = 0; i < count; i++) {
      const seed = randoms[i];
      positions[i * 3 + 1] += Math.sin(t * 0.4 + seed * Math.PI * 2) * 0.001;
    }
    mesh.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#4f8ef7"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─── Floating geometric shapes ─────────────────────────────────────────────
function FloatingSphere({ position, speed = 1, scale = 1 }: {
  position: [number, number, number];
  speed?: number;
  scale?: number;
}) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    ref.current.position.y = position[1] + Math.sin(t) * 0.3;
    ref.current.rotation.x = t * 0.3;
    ref.current.rotation.z = t * 0.2;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color="#4f8ef7"
        wireframe
        transparent
        opacity={0.12}
      />
    </mesh>
  );
}

// ─── Canvas wrapper ───────────────────────────────────────────────────────────
export default function ParticleField() {
  return (
    <Canvas
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
      camera={{ position: [0, 0, 8], fov: 60 }}
      gl={{
        antialias: false,     // Off for performance
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
        depth: false,
      }}
      dpr={[1, 1.5]} // Cap DPR at 1.5 for performance
    >
      {/* Minimal lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.6} color="#4f8ef7" />

      <Particles count={1000} />

      {/* Floating wireframe shapes */}
      <FloatingSphere position={[-4, 1, -3]} speed={0.5} scale={0.8} />
      <FloatingSphere position={[4, -1, -2]} speed={0.7} scale={0.5} />
      <FloatingSphere position={[0, 2.5, -4]} speed={0.4} scale={0.6} />
    </Canvas>
  );
}
