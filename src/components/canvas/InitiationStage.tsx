import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function InitiationStage() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      // Делаем пульсацию плавнее, чтобы на мобиле не дергалось
      const s = 1 + Math.sin(state.clock.elapsedTime) * 0.05;
      meshRef.current.scale.set(s, s, s);
    }
  });

  return (
    <mesh 
      ref={meshRef}
      // Предотвращаем исчезновение при клике
      onPointerDown={(e) => {
        e.stopPropagation(); // Чтобы клик не улетел "сквозь" сферу
      }}
    >
      <sphereGeometry args={[1.5, 32, 32]} />
      <meshStandardMaterial 
        color="#FFD700" 
        wireframe 
        emissive="#FFD700"
        emissiveIntensity={0.5}
      />
    </mesh>
  );
}