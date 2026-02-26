import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function CoreHub() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.set(t * 0.2, t * 0.5, 0);
      meshRef.current.position.y = Math.sin(t) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[1, 0.3, 128, 16]} />
      <meshPhysicalMaterial 
        color="#FFD700" 
        metalness={1} 
        roughness={0.1} 
        emissive="#554400"
        emissiveIntensity={1}
      />
    </mesh>
  );
}

export default CoreHub;