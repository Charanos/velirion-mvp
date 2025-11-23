"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function ParticleField() {
  const meshRef = useRef<THREE.Points>(null);
  const { mouse, viewport } = useThree();
  
  // Generate particle positions and colors
  const particleData = useMemo(() => {
    const count = 1500; // Increased particle count
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    const color1 = new THREE.Color("#B07AF5"); // Dawn (Purple)
    const color2 = new THREE.Color("#3CD5F0"); // Surge (Cyan)
    const color3 = new THREE.Color("#4ADE80"); // Growth (Green)
    
    for (let i = 0; i < count; i++) {
      // Spread particles across a wider area
      positions[i * 3] = (Math.random() - 0.5) * 80;     // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50; // z
      
      // Varied sizes for depth
      sizes[i] = Math.random() * 2;
      
      // Mix colors
      const mixedColor = color1.clone();
      const r = Math.random();
      if (r > 0.66) mixedColor.lerp(color2, Math.random());
      else if (r > 0.33) mixedColor.lerp(color3, Math.random());
      
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }
    
    return { positions, colors, sizes, count };
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      // Constant slow rotation
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.02;

      // Mouse interaction (Parallax)
      const x = (mouse.x * viewport.width) / 50;
      const y = (mouse.y * viewport.height) / 50;
      meshRef.current.rotation.x += (y - meshRef.current.rotation.x) * 0.05;
      meshRef.current.rotation.y += (x - meshRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particleData.positions, 3]}
          count={particleData.count}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[particleData.colors, 3]}
          count={particleData.count}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[particleData.sizes, 1]}
          count={particleData.count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        sizeAttenuation={true}
        vertexColors={true}
        transparent={true}
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function BackgroundGlow() {
  // Add a subtle ambient glow that moves slowly
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.x = Math.sin(state.clock.elapsedTime * 0.2) * 5;
      ref.current.position.y = Math.cos(state.clock.elapsedTime * 0.1) * 2;
    }
  });

  return (
    <mesh ref={ref} position={[0, 0, -10]} scale={[40, 40, 1]}>
      <planeGeometry />
      <meshBasicMaterial color="#1a0b2e" transparent opacity={0.4} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

export function ThreeJsBackground() {
  return (
    <div className="absolute inset-0 -z-10 h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 30], fov: 60 }}
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        <BackgroundGlow />
        <ParticleField />
      </Canvas>
    </div>
  );
}
